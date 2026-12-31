// Shared sticky notes and votes for AFAC Airport Contacts.
// GET                    -> { notes, votes: { target: [worked, didn't] }, paused }  (+ admin, gone with a valid x-admin key)
// POST { op, client, … } -> post | vote | remove | restore | pause | resume
// Storage: Netlify Blobs. Nothing is ever read, changed and written back: each note, vote, removal is its own key, so two
// pilots acting at once can't overwrite each other, and the full history stays.
//   n/<id>                         the note (JSON). Never rewritten.
//   x/<id>                         removed (by whoever posted it, or the admin). Deleting this key restores the note.
//   v/<target>/<client>.<conn>.<1|0>   one vote; all fields are in the key, so counts need only a list
//   r/<conn>/<time>                a post, for the rate limit
//   cfg/paused                     posting is off
// <client> and <conn> are HMACs of the browser's random id and of the IP address; neither original is stored.
import { getStore } from '@netlify/blobs';
import { createHmac, timingSafeEqual, randomBytes } from 'node:crypto';
import DATA from '../lib/data.mjs';
import { checkNote, posOf } from '../lib/checks.mjs';

const seen = new Map();   // notes don't change, so a warm function keeps them
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const fail = (err, status = 400) => json({ err }, status);

export default async (req, context) => {
  const KEY = Netlify.env.get('ADMIN_KEY');
  if (!KEY) return fail('fail', 500);
  const live = context.deploy?.context === 'production';
  const st = getStore({ name: live ? 'afac-notes' : 'afac-notes-test', consistency: 'strong' });
  const mac = (kind, s) => createHmac('sha256', KEY).update(kind + ':' + s).digest('hex').slice(0, 16);
  const eq = (a, b) => { const x = Buffer.from(mac('eq', a || '')), y = Buffer.from(mac('eq', b)); return timingSafeEqual(x, y); };
  const admin = eq(req.headers.get('x-admin'), KEY);
  const keys = async prefix => (await st.list({ prefix })).blobs.map(b => b.key.slice(prefix.length));

  if (req.method === 'GET') {
    const [ids, off, vs, cfg] = await Promise.all([keys('n/'), keys('x/'), keys('v/'), keys('cfg/')]);
    const all = (await Promise.all(ids.map(async id => {
      if (!seen.has(id)) { const n = await st.get('n/' + id, { type: 'json' }); if (n) seen.set(id, n); }
      return seen.get(id);
    }))).filter(Boolean).map(({ tok, conn, ...n }) => n);
    const gone = new Set(off), by = {}, votes = {};
    for (const k of vs) {
      const i = k.lastIndexOf('/'), t = decodeURIComponent(k.slice(0, i)), [cl, cn, v] = k.slice(i + 1).split('.');
      const T = by[t] ||= { cl: new Set(), cn: {} };
      if (T.cl.has(cl) || (T.cn[cn] = (T.cn[cn] || 0) + 1) > 3) continue;   // one per browser, three per connection
      T.cl.add(cl); (votes[t] ||= [0, 0])[v === '1' ? 0 : 1]++;
    }
    return json({ notes: all.filter(n => !gone.has(n.id)), votes, paused: cfg.includes('paused'), ...(admin ? { admin: true, gone: all.filter(n => gone.has(n.id)) } : {}) });
  }

  if (req.method !== 'POST') return fail('fail', 405);
  const from = req.headers.get('origin');
  if (from && new URL(from).host !== new URL(req.url).host) return fail('fail', 403);
  const raw = await req.text(); if (raw.length > 4000) return fail('bad');
  let b; try { b = JSON.parse(raw); } catch { return fail('bad'); }
  if (!b || typeof b !== 'object' || !/^[0-9a-f]{24}$/.test(b.client || '')) return fail('bad');
  const cl = mac('client', b.client), conn = mac('ip', context.ip || '');

  if (b.op === 'post') {
    if (b.site2 || !(b.ms > 2500)) return fail('fail');   // hidden field filled in, or posted faster than a person can
    const n = b.note || {}, a = DATA.find(x => x.id === n.a); if (!a) return fail('bad');
    const [cfg, mine, ids, off] = await Promise.all([keys('cfg/'), keys('r/' + conn + '/'), keys('n/'), keys('x/')]);
    if (cfg.includes('paused')) return fail('paused', 503);
    const now = Date.now();
    if (!admin && (mine.filter(t => now - +t.split('.')[0] < 6e5).length >= 5 || mine.filter(t => now - +t.split('.')[0] < 864e5).length >= 25)) return fail('rate', 429);
    if (ids.filter(i => now - parseInt(i.split('-')[0], 36) < 36e5).length >= 60) return fail('busy', 429);
    const gone = new Set(off), there = (await Promise.all(ids.filter(i => !gone.has(i)).map(i => seen.get(i) || st.get('n/' + i, { type: 'json' })))).filter(x => x && x.a === a.id);
    const r = checkNote(n, a, there); if (r.err) return fail(r.err);
    const id = now.toString(36) + '-' + randomBytes(4).toString('hex'), token = randomBytes(12).toString('hex');
    const note = { id, at: now, ...r.note };
    await Promise.all([st.setJSON('n/' + id, { ...note, tok: mac('tok', token), conn }), st.set('r/' + conn + '/' + now + '.' + id.slice(-4), '1')]);
    return json({ note, token });
  }
  if (b.op === 'vote') {
    const t = String(b.target || ''), o = /^o:([^:]+):(.+)$/.exec(t);
    const at = o && DATA.find(a => a.id === o[1]);
    const ok = o ? !!at && (at.w.some(w => w[2] && w[2] === o[2]) || posOf(at) === o[2]) : /^[a-z0-9]+-[0-9a-f]{8}$/.test(t) && !!(seen.get(t) || await st.get('n/' + t));
    if (!ok || ![1, 0, -1].includes(b.v)) return fail('bad');
    const p = 'v/' + encodeURIComponent(t) + '/', want = b.v ? `${cl}.${conn}.${b.v === 1 ? 1 : 0}` : '';
    const had = (await keys(p)).filter(k => k.startsWith(cl + '.'));
    if (want && !had.includes(want)) await st.set(p + want, '1');
    await Promise.all(had.filter(k => k !== want).map(k => st.delete(p + k)));
    return json({ ok: true });
  }
  if (b.op === 'remove') {
    if (!/^[a-z0-9]+-[0-9a-f]{8}$/.test(b.id || '')) return fail('bad');
    const n = await st.get('n/' + b.id, { type: 'json' }); if (!n) return fail('bad', 404);
    if (!admin && !eq(mac('tok', String(b.token || '')), n.tok)) return fail('fail', 403);
    await st.set('x/' + b.id, admin ? 'admin' : 'poster'); return json({ ok: true });
  }
  if (!admin) return fail('fail', 403);
  if (b.op === 'restore' && /^[a-z0-9]+-[0-9a-f]{8}$/.test(b.id || '')) { await st.delete('x/' + b.id); return json({ ok: true }); }
  if (b.op === 'pause') { await st.set('cfg/paused', '1'); return json({ ok: true }); }
  if (b.op === 'resume') { await st.delete('cfg/paused'); return json({ ok: true }); }
  return fail('bad');
};

export const config = { rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 90 } };
