// Entry checks. Plain functions with no page code, so the same file can run on the server at launch.
const deacc = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const TITLES = /^(gral|cap|cor|tte|lic|ing|mtro|mtra|dr|dra|arq|tec|pa|ops|ret|en|de|del|la|las|los|y|c|o|p|a|ta|tma|cta|cpa|der|mtt|fa|facv|met|ma)$/;
const nameWords = s => deacc(s).toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w && !TITLES.test(w));
function dist(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const q = [i];
    for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = q;
  }
  return p[b.length];
}
// '' = consistent, 'near' = one letter off, 'far' = no resemblance
function nameVsEmail(name, email) {
  const local = email.split('@')[0], parts = deacc(local).split(/[._-]/).filter(Boolean), w = nameWords(name);
  const all = deacc(name).toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
  const forms = [...new Set([...w, ...all.filter(x => x.length > 2), ...all.map((_, i) => all.slice(i, i + 2).join('')), ...all.map((_, i) => all.slice(i, i + 3).join(''))])];
  if (/\bma\b/.test(all.join(' '))) forms.push('maria');
  if (/\bgpe\b/.test(all.join(' '))) forms.push('guadalupe');
  const one = p => {
    if (forms.some(f => f.length > 2 && p.startsWith(f) && p.length - f.length <= 3)) return { s: '' };
    for (const f of w) for (let cut = 0; cut <= 2 && p.length - cut > 3; cut++) {
      const q = p.slice(0, p.length - cut);
      if (f.length > 3 && dist(q, f) <= 1) return { s: 'near', a: f, b: q };
    }
    return { s: 'far' };
  };
  const res = parts.map(one);
  return res.find(r => r.s === 'far') || res.find(r => r.s === 'near') || { s: '' };
}
const BAD = /\b(put[ao]s?|pendej[ao]s?|cabron(es)?|ching\w*|culer[ao]s?|mierda|verga|fuck\w*|shit\w*|asshole|bitch|test|asdf\w*|qwer\w*)\b/i;
function checkName(raw) {
  const v = String(raw || '').trim().replace(/\s+/g, ' '), out = { v, bad: [], flag: [] };
  if (!v) return out;
  if (/[^\p{L}\s.'’\-/°]/u.test(v.replace(/\b\d\/[o°]/g, ''))) out.bad.push(['nameChars']);
  else if (v.length < 5 || v.length > 80 || nameWords(v).length < 2) out.bad.push(['nameShort']);
  else if (BAD.test(deacc(v)) || /(\p{L})\1\1/iu.test(v) || nameWords(v).some(w => w.length > 3 && !/[aeiouy]/.test(w))) out.bad.push(['nameOdd']);
  if (!out.bad.length && (v === v.toUpperCase() || v === v.toLowerCase())) out.v = v.toLowerCase().replace(/(^|[\s.\-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
  return out;
}
function checkEmail(raw, name) {
  let v = String(raw || '').trim().replace(/^mailto:/i, '').toLowerCase(); const out = { v, bad: [], flag: [] };
  if (!v) return out;
  const plain = deacc(v);
  if (plain !== v) { out.flag.push(['accent', v, plain]); v = plain; }
  out.v = v;
  const m = v.match(/^([^@\s]+)@([^@\s]+)$/);
  if (!m) { out.bad.push(['emailForm']); return out; }
  if (m[2] !== 'afac.gob.mx') { out.bad.push([dist(m[2], 'afac.gob.mx') <= 3 ? 'emailLook' : 'emailDomain', m[2]]); return out; }
  if (!/^[a-z0-9]+([._-][a-z0-9]+)*$/.test(m[1]) || m[1].length > 40) { out.bad.push(['emailForm']); return out; }
  if (name) { const r = nameVsEmail(name, v); if (r.s === 'near') out.flag.push(['near', r.a, r.b]); if (r.s === 'far') out.flag.push(['far']); }
  return out;
}
const fmtPhone = d => '+52 ' + (/^(55|56|33|81)/.test(d) ? d.replace(/(..)(....)(....)/, '$1 $2 $3') : d.replace(/(...)(...)(....)/, '$1 $2 $3'));
const areaOf = d => /^(55|56|33|81)/.test(d) ? d.slice(0, 2) : d.slice(0, 3);
function checkPhone(raw, officePhones) {
  const s = String(raw || '').trim(), out = { v: s, bad: [], flag: [] };
  if (!s) return out;
  if (/[^\d\s()+.\-–]/.test(s)) { out.bad.push(['phoneChars']); return out; }
  let d = s.replace(/\D/g, '');
  if (d.length === 13 && d.startsWith('521')) d = d.slice(3); else if (d.length === 12 && d.startsWith('52')) d = d.slice(2);
  if (d.length !== 10) { out.bad.push(['phoneLen', d.length]); return out; }
  if (/^[01]/.test(d) || /(\d)\1{6}/.test(d) || '01234567890123456789'.includes(d) || '98765432109876543210'.includes(d)) { out.bad.push(['phoneOdd']); return out; }
  out.v = fmtPhone(d);
  const known = (officePhones || []).map(p => areaOf(p.replace(/\D/g, '').slice(2)));
  if (known.length && !known.includes(areaOf(d))) out.flag.push(['area', areaOf(d), known[0]]);
  return out;
}
// AFAC's position-based address, comandancia.<IATA>@afac.gob.mx (a pilot in La Paz, 31-Dec-2026). '' where the IATA code is not certain
const posOf = a => a.i ? 'comandancia.' + a.i + '@afac.gob.mx' : '';
// One whole entry against its airport `a` and the notes already there. err: '' | 'bad' | 'need' | 'dup' | 'dupn'
function checkNote(n, a, there) {
  const k = n.kind, w = a.w.find(x => x[0] === n.who), str = s => typeof s === 'string' ? s.slice(0, 120) : '';
  const nm = checkName(k === 'new' || k === 'edit' ? str(n.name) : '');
  const em = checkEmail(k === 'new' || k === 'edit' ? str(n.email) : '', nm.v || (k === 'edit' && w ? w[0] : ''));
  const ph = checkPhone(k === 'gone' ? '' : str(n.phone), a.t);
  const parts = { name: nm, email: em, phone: ph }, same = (x, y) => deacc(x || '').toLowerCase() === deacc(y || '').toLowerCase();
  const note = { kind: k, a: a.id, role: k === 'new' ? n.role : '', who: k === 'edit' || k === 'gone' ? (w ? w[0] : '') : '', name: nm.v, email: em.v, phone: ph.v, flags: [...nm.flag, ...em.flag, ...ph.flag] };
  let err = '';
  if (!['new', 'edit', 'gone', 'office'].includes(k) || nm.bad.length || em.bad.length || ph.bad.length || (k === 'new' && !['c', 'a', 'i'].includes(n.role)) || ((k === 'edit' || k === 'gone') && !w)) err = 'bad';
  else if (k === 'new' ? !nm.v : k === 'office' ? !ph.v : k === 'edit' ? !(nm.v || em.v || ph.v) : false) err = 'need';
  else if ((k === 'edit' && (!nm.v || nm.v === w[0]) && (!em.v || em.v === w[2]) && (!ph.v || a.t.includes(ph.v))) || (k === 'office' && a.t.includes(ph.v))
    || (k === 'new' && !ph.v && a.w.some(x => same(x[0], nm.v) && (!em.v || x[2] === em.v) && x[1] === n.role))) err = 'dup';
  else if ((there || []).some(o => o.kind === k && (o.role || '') === note.role && (o.who || '') === note.who && same(o.name, nm.v) && same(o.email, em.v) && (o.phone || '') === ph.v)) err = 'dupn';
  return { parts, note, err };
}
export { checkNote, posOf };
