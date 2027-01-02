{
const DATA=/*DATA*/;
const S={en:{
title:'AFAC Airport Contacts',why:"<b>Purpose:</b> Reach the right AFAC office at any Mexican airport. AFAC's own listing stays as published; pilots' corrections go on top as sticky notes. Unofficial: not run by or connected with AFAC.",
find:'Find an airport',search:'Airport, code or person',clr:'Clear airport',none:'No match.',fix:'Post a correction',kind:'What are you reporting?',
k:{new:'Someone else is comandante',insp:'Add an inspector',edit:'Fix the name or email of someone listed',gone:'Someone listed has left',office:'Fix or add office phone numbers'},
person:'Who?',role:'Post',name:'Name',nameFix:'Correct name (only if it changes)',email:'Email (@afac.gob.mx)',phone:'Office phone (10 digits)',clear:'Clear',recent:'Recent notes',post:'Post it',posting:'Posting…',
fine:'Notes appear right away after automatic checks. No person, and not AFAC, has verified them, so confirm anything important before you rely on it. Please post office contacts only, no personal cell numbers. To limit abuse we keep a scrambled code for the device and connection that posted, voted or translated, never your name. To have an entry removed, use the Feedback button.',
src:'Official data: AFAC, Directorio de Autoridades Aeronáuticas, 02-May-2025. ICAO and IATA codes: OurAirports.',share:'Share this app',reload:'Reload',copied:'Link copied',
roles:{c:'Comandante',a:'Acting comandante (encargado)',g:'Comandante General',t:'Comandante T-I',i:'Inspector',n:'Post not stated'},
official:'AFAC listing',asof:'page dated',nodate:'page date not legible',office:'Office phone',noph:'No phone listed',noem:'No email listed',region:'AFAC region',insp:'Inspectors',com:'Comandancia',pos:'Position-based address',posC:'May not be monitored regularly. A pilot reported this address format; it is not in the AFAC listing.',
noteFor:{new:'New {r}',edit:'Correction',gone:'No longer here',office:'Office phone'},instead:'AFAC lists {n}',was:'AFAC lists: ',as:'AFAC lists this person as {r}',asq:'AFAC already lists this person as {r}. You can still post it.',by:'Pilot-reported {d}, unconfirmed',conf:'Pilot-reported {d}',
yes:'Worked',no:"Didn't work",rep0:'No reports yet',w1:'Worked for 1 pilot',wn:'Worked for {n} pilots',x1:"Didn't work for 1 pilot",xn:"Didn't work for {n} pilots",saving:'Saving…',saved:'Saved',hid:"Didn't work for several pilots: {t}",undo:'Remove',undoQ:'Remove this note?',see:'See note',noted:'See sticky note above',
ok:{name:'Name looks reasonable',email:'Email is a valid AFAC address',phone:'Phone is a valid Mexican number'},need:'Fill in {x}.',needs:{new:'a name',insp:'a name',edit:'at least one correction',gone:'who has left',office:'a phone number'},
accent:'Accent removed: {0} becomes {1}',near:'Name says "{0}" but the email says "{1}": one may be misspelled',far:'Email does not resemble the name',area:'Area code {0}, but the office line is {1}',
nameChars:'Name has numbers or symbols in it.',nameShort:'Give a first and last name.',nameOdd:'That does not look like a real name.',
emailForm:'That is not a complete email address.',emailLook:'{0} is a look-alike, not afac.gob.mx.',emailDomain:'Only @afac.gob.mx addresses are accepted, not {0}.',
phoneChars:'Phone has letters or symbols in it.',phoneLen:'A Mexican number has 10 digits; this has {0}.',phoneOdd:'That is not a possible Mexican number.',
dup:'AFAC already lists exactly that.',dupn:'That is already on a sticky note. Tap "Worked" on it instead.',rate:'Too many notes from this connection. Please try again in a few minutes.',busy:'A lot is being posted right now. Please try again later.',paused:'Posting is paused for now. You can still look up contacts.',fail:'That did not go through. Please try again.',nonotes:'Pilot notes could not be loaded. The AFAC listing below still works.',posted:'Posted as a sticky note',removed:'Note removed',nolog:'No notes yet.',
adm:'Admin',pause:'Pause posting',resume:'Resume posting',restore:'Restore',out:'Leave admin'
},es:{
title:'Contactos AFAC por aeropuerto',why:'<b>Propósito:</b> contacta a la oficina correcta de la AFAC en cualquier aeropuerto de México. El directorio de la AFAC se conserva como fue publicado; las correcciones de los pilotos van encima como notas adhesivas. No oficial: sin relación con la AFAC.',
find:'Busca un aeropuerto',search:'Aeropuerto, código o persona',clr:'Borrar aeropuerto',none:'Sin resultados.',fix:'Publica una corrección',kind:'¿Qué quieres reportar?',
k:{new:'Otra persona es comandante',insp:'Agregar un inspector',edit:'Corregir nombre o correo de alguien en la lista',gone:'Alguien en la lista ya no está',office:'Corregir o agregar teléfonos de la oficina'},
person:'¿Quién?',role:'Puesto',name:'Nombre',nameFix:'Nombre correcto (solo si cambia)',email:'Correo (@afac.gob.mx)',phone:'Teléfono de oficina (10 dígitos)',clear:'Borrar',recent:'Notas recientes',post:'Publicar',posting:'Publicando…',
fine:'Las notas aparecen de inmediato tras una revisión automática. No las ha verificado ninguna persona ni la AFAC, así que confirma lo importante antes de usarlo. Publica solo contactos de oficina, no celulares personales. Para evitar abusos guardamos un código cifrado del dispositivo y la conexión que publica, vota o traduce, nunca tu nombre. Para pedir que se quite un dato, usa el botón Comentarios.',
src:'Datos oficiales: AFAC, Directorio de Autoridades Aeronáuticas, 02-may-2025. Códigos OACI e IATA: OurAirports.',share:'Compartir esta app',reload:'Recargar',copied:'Enlace copiado',
roles:{c:'Comandante',a:'Encargado de la comandancia',g:'Comandante General',t:'Comandante T-I',i:'Inspector',n:'Puesto no indicado'},
official:'Directorio AFAC',asof:'página con fecha',nodate:'fecha de página ilegible',office:'Teléfono de oficina',noph:'Sin teléfono en la lista',noem:'Sin correo en la lista',region:'Región AFAC',insp:'Inspectores',com:'Comandancia',pos:'Correo del puesto',posC:'Quizá no lo revisen con regularidad. Un piloto reportó este formato de correo; no está en el directorio de la AFAC.',
noteFor:{new:'Nuevo {r}',edit:'Corrección',gone:'Ya no está aquí',office:'Teléfono de oficina'},instead:'La AFAC indica a {n}',was:'La AFAC indica: ',as:'La AFAC indica a esta persona como {r}',asq:'La AFAC ya indica a esta persona como {r}. Aun así puedes publicarlo.',by:'Reportado por un piloto el {d}, sin confirmar',conf:'Reportado por un piloto el {d}',
yes:'Funcionó',no:'No funcionó',rep0:'Sin reportes aún',w1:'Funcionó para 1 piloto',wn:'Funcionó para {n} pilotos',x1:'No funcionó para 1 piloto',xn:'No funcionó para {n} pilotos',saving:'Guardando…',saved:'Guardado',hid:'No funcionó para varios pilotos: {t}',undo:'Quitar',undoQ:'¿Quitar esta nota?',see:'Ver nota',noted:'Ve la nota adhesiva arriba',
ok:{name:'El nombre parece razonable',email:'El correo es una dirección válida de la AFAC',phone:'El teléfono es un número mexicano válido'},need:'Falta {x}.',needs:{new:'el nombre',insp:'el nombre',edit:'al menos una corrección',gone:'quién ya no está',office:'el teléfono'},
accent:'Se quitó el acento: {0} queda como {1}',near:'El nombre dice "{0}" pero el correo dice "{1}": uno puede estar mal escrito',far:'El correo no se parece al nombre',area:'Clave lada {0}, pero la oficina usa {1}',
nameChars:'El nombre contiene números o símbolos.',nameShort:'Escribe nombre y apellido.',nameOdd:'No parece un nombre real.',
emailForm:'No es una dirección de correo completa.',emailLook:'{0} es una imitación, no es afac.gob.mx.',emailDomain:'Solo se aceptan correos @afac.gob.mx, no {0}.',
phoneChars:'El teléfono contiene letras o símbolos.',phoneLen:'Un número mexicano tiene 10 dígitos; este tiene {0}.',phoneOdd:'No es un número mexicano posible.',
dup:'La AFAC ya indica exactamente eso.',dupn:'Ya está en una nota adhesiva. Toca "Funcionó" en ella.',rate:'Demasiadas notas desde esta conexión. Intenta de nuevo en unos minutos.',busy:'Se está publicando mucho en este momento. Intenta más tarde.',paused:'Las publicaciones están en pausa. Aún puedes consultar los contactos.',fail:'No se pudo enviar. Intenta de nuevo.',nonotes:'No se pudieron cargar las notas de los pilotos. El directorio AFAC sigue disponible.',posted:'Publicado como nota adhesiva',removed:'Nota quitada',nolog:'Aún no hay notas.',
adm:'Admin',pause:'Pausar publicaciones',resume:'Reanudar publicaciones',restore:'Restaurar',out:'Salir de admin'}};
const G=window.ggpLang||{es:false},es=!!G.es,L=es?S.es:S.en;
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fill=(s,a)=>s.replace(/\{(\w+)\}/g,(m,k)=>a[k]??m);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('afacc.'+k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem('afacc.'+k,JSON.stringify(v))}catch{}};
const MON=es?['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const date=s=>{const[y,m,d]=s.split('-');return d+'-'+MON[m-1]+'-'+y};
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let me=get('me','');if(!me){me=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');put('me',me)}
// any code in use: ICAO, AFAC's 3-letter designator, IATA, or an older one; X + designator too
const codesOf=a=>[a.o,a.id.startsWith('R-')?'':a.k,...a.f.split(' ')].filter(Boolean);
const codeAt=h=>{let i=DATA.findIndex(a=>a.id===h||a.o===h);if(i<0)i=DATA.findIndex(a=>codesOf(a).includes(h));return i<0&&/^X[A-Z]{3}$/.test(h)?codeAt(h.slice(1)):i};
const byHash=()=>{const h=decodeURIComponent(location.hash.slice(1)).toUpperCase();return h?codeAt(h):-1};
if(/^#admin=/.test(location.hash)){put('adm',location.hash.slice(7));history.replaceState(null,'',location.pathname+location.search)}
let admin=get('adm',''),votes=get('votes',{}),mine=get('mine',{}),notes=[],tally={},paused=false,gone=[],loaded=0;
// opened from another GeezerGeek app (the Checklist for Flying Outside the USA) at the email pop-up: #mail=aiu&ap=MMPE&tail=N123AB&date=2027-02-11...
// The details are in the part of the address that browsers don't send to any server, and are taken out of it at once. po = that app's address: the page is in its pop-up (html.emb), shows only the email, and reports back to it
const IN=/^#mail=(aiu|fp)\b/.test(location.hash)?Object.fromEntries(new URLSearchParams(location.hash.slice(1))):null;
if(IN){history.replaceState(null,'',location.pathname+location.search);if(window===window.parent||!/^https:\/\/(checklist-outside-usa|geezer-geek-pilot-control-panel)\.netlify\.app$|^http:\/\/localhost:\d+$/.test(IN.po||''))delete IN.po;else document.documentElement.classList.add('emb')}
const tell=(t,o)=>{if(IN?.po)parent.postMessage({afac:t,...o},IN.po)};
let cur=IN?codeAt(String(IN.ap||'').toUpperCase()):byHash();if(cur<0&&!IN){const l=get('last','GDL');cur=l===''?-1:Math.max(0,DATA.findIndex(a=>a.id===l))}   // -1 = no airport (cleared with the ×)
const A=()=>DATA[cur],of=id=>DATA.find(a=>a.id===id);
// ---- shared notes
async function api(op,body){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{const r=await fetch('.netlify/functions/notes',{signal:c.signal,cache:'no-store',headers:{'content-type':'application/json',...(admin?{'x-admin':admin}:{})},...(op?{method:'POST',body:JSON.stringify({op,client:me,...body})}:{})});
    const j=await r.json().catch(()=>({}));return r.ok?j:{err:j.err||'fail'}}catch{return{err:'fail'}}finally{clearTimeout(t)}
}
async function load(){const j=await api();if(!j.err){notes=j.notes;tally=j.votes;paused=j.paused;gone=j.gone||[];if(admin&&!j.admin){admin='';put('adm','')}loaded=1}else if(!loaded)loaded=-1;
  $('hold').hidden=!(paused||loaded<0);$('hold').textContent=paused?L.paused:L.nonotes;card();log();check()}
const vote=id=>votes[id]||0,cnt=id=>tally[id]||[0,0];
const state={};   // this visit's taps: 'saving' | 'saved'
const rep=id=>{const[y,x]=cnt(id),t=[y&&`<span class="y">${fill(y===1?L.w1:L.wn,{n:y})}</span>`,x&&`<span class="x">${fill(x===1?L.x1:L.xn,{n:x})}</span>`].filter(Boolean).join('<br>')||L.rep0;return `<div class="rep" role="status">${state[id]==='saving'?L.saving:(state[id]==='saved'?'<b>✓ '+L.saved+'.</b> ':'')+t}</div>`};
const vb=id=>`<div class="vote"><div class="acts"><button type="button" data-v="${E(id)}" data-n="1" aria-pressed="${vote(id)===1}">${L.yes}</button><button type="button" data-v="${E(id)}" data-n="-1" aria-pressed="${vote(id)===-1}">${L.no}</button></div>${rep(id)}</div>`;
const mail=e=>`<a class="em" href="mailto:${E(e)}">${E(e)}</a>`,tel=p=>`<a class="ph" href="tel:${E(p.replace(/ /g,''))}">${E(p)}</a>`;
const flagText=f=>fill(L[f[0]]||'',f.slice(1));
const headOf=n=>{const r=L.roles[n.role]||'';return n.kind==='new'?fill(L.noteFor.new,{r:r.charAt(0).toLowerCase()+r.slice(1)}):L.noteFor[n.kind]};
// a "new" contact AFAC already lists at this airport: same email, or same name without titles
const key=s=>nameWords(s).join(' '),listed=(a,n)=>n.kind==='new'?a.w.find(w=>w[1]!=='n'&&(n.email&&w[2]===n.email||n.name&&key(w[0])===key(n.name))):null;
function noteHTML(n){
  const a=of(n.a),w=n.who?a.w.find(x=>x[0]===n.who):null,cs=a.w.filter(x=>x[1]!=='i'&&x[1]!=='n');let b='';
  if(n.name)b+=`<div class="who">${E(n.name)}</div>`;else if(n.who)b+=`<div class="who">${n.kind==='gone'?'<s>'+E(n.who)+'</s>':E(n.who)}</div>`;
  if(n.email)b+=`<div>${mail(n.email)}</div>`;if(n.phone)b+=`<div>${tel(n.phone)}</div>`;
  if(n.kind==='new'&&'ca'.includes(n.role)&&cs.length)b+=`<div class="meta">${E(fill(L.instead,{n:cs.map(x=>x[0]+(x[1]==='a'?' (encargado)':'')).join(', ')}))}</div>`;
  const la=listed(a,n);if(la)b+=`<div class="meta">${E(fill(L.as,{r:L.roles[la[1]]}))}</div>`;
  if(n.kind==='edit'&&w)b+=`<div class="meta">${L.was}${E([n.name?w[0]:'',n.email?w[2]||L.noem:'',n.phone?a.t[0]||L.noph:''].filter(Boolean).join(', '))}</div>`;
  if(n.flags.length)b+='<ul>'+n.flags.map(f=>`<li>${E(flagText(f))}</li>`).join('')+'</ul>';
  const[y,x]=cnt(n.id);
  b+=`<div class="meta">${fill(y?L.conf:L.by,{d:date(day(n.at))})}</div>`;
  const h=`<article class="note${x>y?' off':''}" id="n-${E(n.id)}"><b class="t">PIREP: ${E(headOf(n))}</b>${b}${vb(n.id)}</article>`;
  return x>=3&&x>y?`<details class="many"><summary>${E(fill(L.hid,{t:headOf(n)}))}</summary>${h}</details>`:h;
}
function rowHTML(w){
  const a=A(),has=notes.some(n=>n.a===a.id&&(n.who===w[0]||listed(a,n)===w||(n.kind==='new'&&'ca'.includes(n.role)&&'ac'.includes(w[1]))));
  return `<div class="row"><div class="l"><b>${E(w[0])}</b> ${w[1]!=='i'?`<span class="role">${L.roles[w[1]]}</span>`:''}<br>${w[2]?mail(w[2]):`<span class="role">${L.noem}</span>`}${has?`<div class="tag">${L.noted}</div>`:''}</div>${w[2]?vb('o:'+a.id+':'+w[2]):''}</div>`;
}
function card(){
  $('card').hidden=$('fix').hidden=cur<0;$('lognum').textContent=cur<0?2:3;if(cur<0){card.c=cur;return}
  const a=A(),ns=notes.filter(n=>n.a===a.id).sort((x,y)=>y.at-x.at),lead=[],ins=[];
  a.w.forEach(w=>(w[1]==='i'?ins:lead).push(rowHTML(w)));
  const open=$('ins')?.open&&card.c===cur,com=card.c!==cur||($('com')?.open??true),pe=posOf(a);card.c=cur;
  $('card').innerHTML=`<div class="head"><h2>${E(a.n)}</h2><span class="mono sub">${E([a.o,a.k].filter(Boolean).join(' / ')+(a.f?' ('+a.f.split(' ').join(', ')+')':''))}</span></div>
${canMail(a)?`<div class="acts"><button type="button" class="ml" data-mail aria-haspopup="dialog">✉ ${M.btn}</button></div>`:''}
<div class="notes">${ns.map(noteHTML).join('')}</div>
<h3>${L.official} <span class="sub">(${a.d?L.asof+' '+date(a.d):L.nodate}${/^[IVX]+$/.test(a.r)?', '+L.region+' '+a.r:''})</span></h3>
<details id="com"${com?' open':''}><summary>${L.com}</summary>${lead.join('')}<div class="row"><div><span class="role">${L.office}</span><br>${a.t.length?a.t.map(tel).join('<br>'):`<span class="role">${L.noph}</span>`}</div></div>${pe?`
<div class="row"><div class="l"><span class="role">${L.pos}</span><br>${mail(pe)}<div class="caut">${L.posC}</div></div>${vb('o:'+a.id+':'+pe)}</div>`:''}</details>
${ins.length?`<details id="ins"${open?' open':''}><summary>${L.insp} (${ins.length})</summary>${ins.join('')}</details>`:''}`;
}
function log(){
  const a=notes.slice().sort((x,y)=>y.at-x.at),top=$('lg')?.scrollTop||0;
  const rm=n=>admin||mine[n.id]?`<button type="button" data-u="${E(n.id)}">${L.undo}</button>`:'';
  $('log').innerHTML=(admin?`<div class="acts" style="margin-bottom:8px"><b style="color:var(--amber);align-self:center">${L.adm}</b><button type="button" data-ad="${paused?'resume':'pause'}">${paused?L.resume:L.pause}</button><button type="button" data-ad="out">${L.out}</button></div>`:'')+
  '<div id="lg">'+(a.map(n=>`<div class="log"><span><b>${E(of(n.a).n)}</b><br><span class="sub">${date(day(n.at))}, ${E(headOf(n))}${n.name||n.who?': '+E(n.name||n.who):''}</span></span><span class="acts"><button type="button" data-go="${E(n.id)}">${L.see}</button>${rm(n)}</span></div>`).join('')||(loaded>0?`<p class="sub">${L.nolog}</p>`:''))+'</div>'+
  gone.map(n=>`<div class="log"><span class="sub"><s>${E(of(n.a)?.n||n.a)}: ${E([n.name||n.who,n.email,n.phone].filter(Boolean).join(', '))}</s></span><button type="button" data-re="${E(n.id)}">${L.restore}</button></div>`).join('');
  fit();$('lg').scrollTop=top;
}
// at most 10 notes show, fewer if they would fill more than 70% of the screen; older ones scroll. Part of the next note always shows, as a hint
function fit(){const g=$('lg'),c=[...g.children],more=c.length>10,h=k=>c[k].offsetTop-c[0].offsetTop+26;let k=10;
  if(more)while(k>3&&h(k)>innerHeight*.7)k--;g.classList.toggle('sc',more);g.style.maxHeight=more?h(k)+'px':''}
addEventListener('resize',()=>{if($('lg'))fit()});
// ---- pop-up airport list: closed until the field is entered
const label=a=>[a.o||a.k,a.n].join(' ');let items=[],on=0,open=false,typed=false;
const PK={q:$('q'),box:$('list')};
function find(v){
  const q=deacc(v).toLowerCase().trim().split(/\s+/).filter(Boolean);
  const all=DATA.map((a,i)=>({a,i}));if(!q.length)return all;
  let T=q.join(' ');const out=[];if(/^x[a-z]{3}$/.test(T)&&!DATA.some(a=>a.o.toLowerCase()===T)&&codeAt(T.toUpperCase())>=0){T=T.slice(1);q[0]=T}
  for(const x of all){const a=x.a,codes=codesOf(a).map(s=>s.toLowerCase()),nm=deacc(a.n).toLowerCase(),base=nm+' '+codes.join(' ')+' '+a.k.toLowerCase();
    if(q.every(w=>base.includes(w))){out.push({...x,s:codes.includes(T)?0:codes.some(c=>c.startsWith(T))?1:nm.startsWith(T)?2:3});continue}
    const ppl=[...a.w.map(w=>[w[0],w[2]]),...notes.filter(n=>n.a===a.id).map(n=>[n.name||'',n.email||''])].find(p=>q.every(w=>deacc(p.join(' ')).toLowerCase().includes(w)));
    if(ppl)out.push({...x,s:4,p:ppl[0]||ppl[1]})}
  return out.sort((x,y)=>x.s-y.s);
}
function show(){
  open=true;const v=typed?PK.q.value:'';items=find(v);on=v?0:items.findIndex(x=>x.i===cur);
  PK.box.innerHTML=items.map((x,j)=>{const c=notes.filter(n=>n.a===x.a.id).length;return `<li role="option" id="o${j}" data-j="${j}"><span class="mono">${E(x.a.o||x.a.k)}</span><span>${E(x.a.n)}<small>${E([x.a.o?x.a.k:'',x.a.f.split(' ').join(', '),x.p].filter(Boolean).join(' · '))}</small></span>${c?`<span class="pin">${c}</span>`:''}</li>`}).join('')||`<li class="nil">${L.none}</li>`;
  PK.box.hidden=false;PK.q.setAttribute('aria-expanded','true');hi();
}
function hi(){[...PK.box.children].forEach((e,j)=>{e.classList.toggle('on',j===on);e.setAttribute('aria-selected',j===on)});const e=PK.box.children[on];if(e){PK.box.scrollTop=Math.max(0,e.offsetTop-PK.box.clientHeight/2+20);PK.q.setAttribute('aria-activedescendant','o'+on)}}
function shut(){open=false;typed=false;PK.box.hidden=true;PK.q.setAttribute('aria-expanded','false');PK.q.removeAttribute('aria-activedescendant');PK.q.value=cur<0?'':label(A());xb()}
const xb=()=>{$('x').hidden=!PK.q.value};
// the ×, or leaving the field empty: no airport, and nothing left from the last one (App Conventions §3j)
function wipe(){cur=-1;put('last','');history.replaceState(null,'',location.pathname+location.search);clear();shut();card()}
const leave=()=>{if(typed&&!PK.q.value.trim())wipe();else shut()};
const pick=i=>{cur=i;put('last',A().id);history.replaceState(null,'','#'+(A().o&&DATA.filter(a=>a.o===A().o).length===1?A().o:A().id));shut();card();formShape()};
PK.q.onfocus=()=>{if(!open){show();PK.q.select();setTimeout(()=>{if(!typed)PK.q.select()},0)}};PK.q.onclick=()=>{if(!open)show()};
PK.q.oninput=()=>{typed=true;xb();show()};
PK.q.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];
  if(d){e.preventDefault();if(!open)return show();if(items.length){on=(on+d+items.length)%items.length;hi()}}
  else if(e.key==='Enter'){e.preventDefault();if(open&&items[on]){pick(items[on].i);PK.q.blur()}}
  else if(e.key==='Escape'){shut();PK.q.blur()}else if(e.key==='Tab'&&open){if(typed&&PK.q.value.trim()&&items[on])pick(items[on].i);else leave()}};
$('x').onclick=()=>{wipe();PK.q.focus();show()};
PK.box.onclick=e=>{const li=e.target.closest('[data-j]');if(li){pick(items[+li.dataset.j].i);PK.q.blur()}};
document.addEventListener('pointerdown',e=>{if(open&&!e.target.closest('.pick'))leave()});
// ---- form
function formShape(keep){if(cur<0)return;$('at').textContent=A().n;
  const k=$('kind').value||'new',a=A(),p=$('person').value,r=$('role').value;
  $('kind').innerHTML=Object.entries(L.k).filter(([x])=>a.w.length||x==='new'||x==='insp'||x==='office').map(([v,t])=>`<option value="${v}">${t}</option>`).join('');$('kind').value=k;if(!$('kind').value)$('kind').value='new';
  $('role').innerHTML=['c','a'].map(v=>`<option value="${v}">${L.roles[v]}</option>`).join('');$('role').value=r||'c';
  $('person').innerHTML=a.w.map((w,i)=>`<option value="${i}">${E(w[0])}</option>`).join('');if(keep&&p)$('person').value=p;
  const K=$('kind').value;$('lp').hidden=!(K==='edit'||K==='gone');$('lr').hidden=K!=='new';$('ln').hidden=K==='gone'||K==='office';$('le').hidden=$('ln').hidden;$('lh').hidden=K==='gone'||K==='edit';
  $('nl').textContent=K==='edit'?L.nameFix:L.name;check();
}
let ready=null,busy=false;
function check(){
  if(cur<0){ready=null;return}
  const k=$('kind').value,a=A(),w=a.w[+$('person').value],vis=(l,i)=>$(l).hidden?'':$(i).value;
  const r=checkNote({kind:k==='insp'?'new':k,role:k==='insp'?'i':$('role').value,   // 'insp' is saved as kind new, post inspector
    who:k==='edit'||k==='gone'?w&&w[0]:'',name:vis('ln','name'),email:vis('le','email'),phone:vis('lh','phone')},a,notes.filter(n=>n.a===a.id)),out=[];
  const add=(c,t)=>out.push(`<li class="${c}">${E(t)}</li>`);
  for(const key of['name','email','phone']){const x=r.parts[key];if(!x.v)continue;x.bad.forEach(b=>add('no',fill(L[b[0]],b.slice(1))));if(!x.bad.length){if(!x.flag.length||x.flag[0][0]!=='far')add('ok',L.ok[key]+(key==='phone'?': '+x.v:''));x.flag.forEach(f=>add('fl',flagText(f)))}}
  if(r.err==='need'&&(r.parts.name.v||r.parts.email.v||r.parts.phone.v))add('no',fill(L.need,{x:L.needs[k]}));
  const la=!r.err&&listed(a,r.note);if(la)add('fl',fill(L.asq,{r:L.roles[la[1]]}));
  if(r.err==='dup'||r.err==='dupn')add('no',L[r.err]);
  $('res').innerHTML=out.join('');ready=r.err?null:r.note;$('post').disabled=!ready||paused||busy;
}
let tm;const say=t=>{$('say').textContent=t;$('say').hidden=false;clearTimeout(tm);tm=setTimeout(()=>$('say').hidden=true,2600)};
const clear=()=>{['name','email','phone'].forEach(i=>$(i).value='');check()};
$('kind').onchange=()=>formShape(true);['person','role'].forEach(i=>$(i).onchange=check);['name','email','phone'].forEach(i=>$(i).oninput=check);$('clear').onclick=clear;
const born=Date.now();
$('f').onsubmit=async ev=>{ev.preventDefault();check();if(!ready||busy||paused)return;busy=true;$('post').disabled=true;$('post').textContent=L.posting;
  const j=await api('post',{note:{...ready,a:A().id,phone:$('lh').hidden?'':$('phone').value,email:$('le').hidden?'':$('email').value,name:$('ln').hidden?'':$('name').value},site2:$('site2').value,ms:Date.now()-born});
  busy=false;$('post').textContent=L.post;
  if(j.err){check();$('res').innerHTML+=`<li class="no">${E(L[j.err]||L.fail)}</li>`;return}
  mine[j.note.id]=j.token;put('mine',mine);if(!notes.some(n=>n.id===j.note.id))notes.push(j.note);clear();card();log();say(L.posted);$('n-'+j.note.id)?.scrollIntoView({block:'center'})};
document.addEventListener('click',async ev=>{
  const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.v){const old=vote(d.v),n=+d.n===old?0:+d.n,c=cnt(d.v).slice(),id=d.v;if(old)c[old===1?0:1]=Math.max(0,c[old===1?0:1]-1);if(n)c[n===1?0:1]++;
    const back=cnt(id);votes[id]=n;tally[id]=c;state[id]='saving';put('votes',votes);card();document.querySelector(`[data-v="${CSS.escape(id)}"][data-n="${d.n}"]`)?.focus({preventScroll:true});
    const j=await api('vote',{target:id,v:n});if(!j.err){state[id]='saved';card();document.querySelector(`[data-v="${CSS.escape(id)}"][data-n="${d.n}"]`)?.focus({preventScroll:true})}else{delete state[id];votes[id]=old;tally[id]=back;put('votes',votes);card();say(L[j.err]||L.fail)}}
  if(d.go){const n=notes.find(x=>x.id===d.go);pick(DATA.findIndex(a=>a.id===n.a));const e=$('n-'+n.id);if(e){const p=e.closest('details');if(p)p.open=true;e.scrollIntoView({block:'center'})}}
  if(d.u){if(!d.sure){d.sure=1;b.textContent=L.undoQ;setTimeout(()=>{if(b.isConnected){delete d.sure;b.textContent=L.undo}},4000);return}
    const j=await api('remove',{id:d.u,token:mine[d.u]});if(j.err)return say(L.fail);delete mine[d.u];put('mine',mine);say(L.removed);load()}
  if(d.re){const j=await api('restore',{id:d.re});if(j.err)say(L.fail);load()}
  if(d.ad==='out'){admin='';put('adm','');gone=[];log()}else if(d.ad){const j=await api(d.ad,{});if(j.err)say(L.fail);load()}
});
// Reload on the All Apps pill, same icon and class as ggp-nav.js v1.4. That one shows only in full screen on the Control Panel's address; here it always shows
{const nav=$('ggpNav'),add=()=>{if(!nav.querySelector('.ggp-nav-all')||nav.querySelector('.ggp-nav-reload'))return;
  nav.insertAdjacentHTML('beforeend',`<a class="ggp-nav-reload" href="#" title="${L.reload}" aria-label="${L.reload}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/></svg></a>`);
  nav.querySelector('.ggp-nav-reload').onclick=e=>{e.preventDefault();location.reload()}};
new MutationObserver(add).observe(nav,{childList:true});add()}
$('share').onclick=async()=>{const u=location.origin+'/';if(navigator.share&&/iPhone|iPad|Android|Mac/.test(navigator.userAgent)){try{await navigator.share({title:L.title,url:u})}catch{}return}try{await navigator.clipboard.writeText(u);say(L.copied)}catch{say(u)}};
addEventListener('hashchange',()=>{const i=byHash();if(i>=0&&i!==cur)pick(i)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-load.t>60000){load.t=Date.now();load()}});load.t=Date.now();
document.title=L.title;document.querySelectorAll('[data-s]').forEach(e=>{const v=L[e.dataset.s];if(e.dataset.s==='why')e.innerHTML=v;else e.textContent=v});
PK.q.placeholder=L.search;$('email').placeholder=(es?'p. ej. ':'e.g. ')+'nombre.apellido@afac.gob.mx';PK.q.setAttribute('aria-label',L.find);$('x').setAttribute('aria-label',L.clr);$('post').textContent=L.post;$('share').textContent=L.share;
/*MAIL*/
shut();card();log();formShape();load().finally(()=>{if(IN&&D.open){people();preview()}});if(IN)mailIn();
fetch('https://tally.yuki.sh/counters/wamware/afac-airport-contacts',{method:'POST'}).catch(()=>{});
}
