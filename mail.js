// ---- "Compose Email to AFAC" pop-up. Builds the email in the page and hands it to the pilot's own email app (mailto); nothing is sent to our server.
// The emails are always Spanish and English, whatever language the page is in. Remembered on this device only: MK fields below.
const M=es?{btn:'Redactar correo a la AFAC',which:'¿Qué correo?',aiu:'Solicitud de AIU',fp:'Plan de Vuelo (Enhanced)',gen:'General',detG:'Tu mensaje',doc:'Cómo presentarlo (en inglés)',subjL:'Asunto',es:'Mensaje en español',en:'Mensaje en inglés',either:'basta con uno de los dos',tr:'Traducir al español',tring:'Traduciendo…',trn:'Lo traduce un servicio de IA. No guardamos el mensaje.',trq:'¿Reemplazar tu texto en español?',trok:'<b>Traducción automática:</b> revísala antes de enviar.',trold:'<b>El mensaje en inglés cambió</b> después de traducirlo. Tradúcelo de nuevo o corrige el español.',trE:{mine:'Ya usaste tus 10 traducciones de hoy. Puedes escribir el español tú mismo o enviar solo el inglés.',day:'Se alcanzó el límite de traducciones de hoy en la app. Puedes enviar solo el inglés.',fail:'No se pudo traducir. Intenta de nuevo o envía solo el inglés.'},det:'Datos del vuelo',tail:'Matrícula',pilot:'Nombre del piloto',org:'Organización',opt:'opcional',orgH:'Organización',owner:'Propietario registrado',route:'Ruta: salida y luego cada aterrizaje',date:'Fecha de llegada',dateF:'Fecha de vuelo',time:'Hora est. llegada (local)',next:'Vuelo a {0}',pax:'Pasajeros (con comas)',sig:'Tu teléfono',mail:'Tu correo electrónico',ltr:'El avión no está a mi nombre: va la carta del propietario',hum:'Son vuelos humanitarios',nw:'Obtendré una AIU nueva al llegar (AOE)',
who:'¿A quién?',sticky:'Notas adhesivas',formal:'Directorio AFAC',insp:'Inspectores',posC:'Quizá no lo revisen con regularidad',hq:'Oficinas centrales de la AFAC',left:'Un piloto reporta que ya no está',changed:'Un piloto reporta otro correo',none:'Sin correos para este aeropuerto.',noap:'{0}: no está en este directorio.',notin:'<b>La ruta no incluye {0}.</b> Agrégalo a la ruta para completar la salida.',moved:'<b>Este correo va a {0}</b>, tu primer aterrizaje en la ruta, no a {1}.',
prev:'Tu correo',more:'Hay más abajo ↓',to:'Para',subj:'Asunto',blanks:'<b>Falta completar:</b> {0}. Hazlo en el formulario o en tu correo.',att:'<b>Adjunta tú mismo un PDF</b> con estos documentos (la app no puede adjuntarlo):',attF:'<b>Adjunta los PDF combinados</b> (escaneados, no fotos; la app no puede adjuntarlos), con:',fn:'Nombre del archivo:',open:'Abrir en mi app de correo',cp:'Copiar:',cTo:'Direcciones',cS:'Asunto',cB:'Mensaje',cN:'Copiar nombre',done:'Copiado',pick:'Elige al menos una dirección.',long:'Este correo es largo y algunas apps de Windows lo cortan. Si falta texto, usa Copiar.',after:'¿No se abre nada? Usa Copiar. Si un correo rebota, toca "No funcionó" en ese contacto.',mem:'solo en este dispositivo',atts:'<b>Un solo PDF</b> con estos documentos. “{0}” lo lleva; con el otro botón, adjúntalo tú:',sh:'Enviar con el PDF adjunto',gm:'Crear borrador en Gmail',memc:'guardados con su Checklist, menos los pasajeros',close:'Cerrar',cal:'Calendario',badD:'Escribe una fecha como 15-mar-2027.',past:'Esa fecha ya pasó.',dp:'dd-mmm-aaaa',ex:'15-mar-2027',eg:'p. ej. ',
b:{subj:'ASUNTO',msg:'MENSAJE',tail:'MATRÍCULA',pilot:'NOMBRE DEL PILOTO',org:'ORGANIZACIÓN',owner:'PROPIETARIO',route:'RUTA',date:'FECHA',next:'FECHA DEL SIGUIENTE VUELO',time:'HORA',from:'AEROPUERTO DE SALIDA',sig:'TELÉFONO',email:'CORREO DEL PILOTO'}}
:{btn:'Compose Email to AFAC',which:'Which email?',aiu:'AIU application',fp:'Enhanced AFAC Flight Plan',gen:'General',detG:'Your message',doc:'How to file',subjL:'Subject',es:'Message in Spanish',en:'Message in English',either:'either one is enough',tr:'Translate to Spanish',tring:'Translating…',trn:'An AI service translates it. We don’t keep the message.',trq:'Replace your Spanish text?',trok:'<b>Machine translation:</b> please check it before you send.',trold:'<b>The English changed</b> after it was translated. Translate again, or correct the Spanish.',trE:{mine:'You’ve used your 10 translations for today. You can write the Spanish yourself or send just the English.',day:'The app has reached its translation limit for today. You can send just the English.',fail:'The translation didn’t go through. Try again, or send just the English.'},det:'Flight details',tail:'Tail number',pilot:'Pilot name',org:'Organization',opt:'optional',orgH:'Organization',owner:'Registered owner',route:'Route: departure, then each landing',date:'Arrival date',dateF:'Flight date',time:'Est arrival time (local)',next:'On to {0}',pax:'Passengers (use commas)',sig:'Your phone',mail:'Your email address',ltr:'The airplane isn’t in my own name: the owner’s letter is included',hum:'These are humanitarian flights',nw:'Getting a new AIU on arrival (AOE)',
who:'Who gets it?',sticky:'Sticky notes',formal:'AFAC listing',insp:'Inspectors',posC:'May not be monitored regularly',hq:'AFAC headquarters',left:'A pilot reports this person has left',changed:'A pilot reports a different email',none:'No email addresses for this airport.',noap:'{0}: not in this directory.',notin:'<b>The route does not include {0}.</b> Add it to the route so the departure can be filled in.',moved:'<b>This email goes to {0}</b>, the first landing on your route, not {1}.',
prev:'Your email',more:'More below ↓',to:'To',subj:'Subject',blanks:'<b>Still to fill in:</b> {0}. Do it in the form, or in your email.',att:'<b>Attach one PDF yourself</b> (the app cannot) with these documents:',attF:'<b>Attach merged PDF files</b> (scans, not photos; the app cannot attach them), including:',fn:'File name:',open:'Open in my email app',cp:'Copy:',cTo:'Addresses',cS:'Subject',cB:'Message',cN:'Copy name',done:'Copied',pick:'Tick at least one address.',long:'This is a long email, and some Windows email apps cut it off. If text is missing, use Copy.',after:'Nothing opens? Use Copy. If an address bounces, tap "Didn\'t work" on that contact.',mem:'saved on this device only',atts:'<b>One PDF</b> with these documents. “{0}” brings it along; with the other button, attach it yourself:',sh:'Email with PDF attached',gm:'Create Gmail draft',memc:'kept with your Checklist, except passengers',close:'Close',cal:'Calendar',badD:'Type a date like 15-Mar-2027.',past:'That date has passed.',dp:'dd-mmm-yyyy',ex:'15-Mar-2027',eg:'e.g. ',
b:{subj:'SUBJECT',msg:'MESSAGE',tail:'TAIL NUMBER',pilot:'PILOT NAME',org:'ORGANIZATION',owner:'REGISTERED OWNER',route:'ROUTE',date:'DATE',next:'ONWARD FLIGHT DATE',time:'TIME',from:'DEPARTURE AIRPORT',sig:'PHONE',email:'PILOT EMAIL'}};
const HQ={fp:['coordinacion.safety@afac.gob.mx']},MK=['tail','pilot','org','owner','sig','email','time'];
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],mon3={es:MES.map(m=>m.slice(0,3)),en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
const wd={es:['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
const dmy=(s,l)=>{const[y,m,d]=s.split('-');return d+'-'+mon3[l][m-1]+'-'+y},dow=(s,l)=>wd[l][new Date(s+'T12:00').getDay()];
const D=$('mail'),mv=k=>$('m-'+k).value.trim().replace(/[\u0001\u0002]/g,'');
// dates are typed dd-mmm-yyyy (App Conventions; Calibrating's parseDay), and more loosely: a weekday in front, the month first (Feb 11, 2027),
// English or Spanish months, a 2-digit year or none (then the next time that day comes), yyyy-mm-dd. '' = empty, null = not a date
function parseDay(s){
  s=deacc(String(s||'')).toLowerCase().trim();if(!s)return'';let y,mo,d,m;
  if(m=/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s)){y=+m[1];mo=m[2]-1;d=+m[3]}
  else{
    s=s.replace(/^(sun|mon|tue|wed|thu|fri|sat|dom|lun|mar(?=tes|\W*\d+\W*[a-z])|mie|jue|vie|sab)[a-z]*[\s,.]*/,'').replace(/\b(de|del|of|the)\b/g,' ').replace(/(\d)(st|nd|rd|th)\b/g,'$1');
    if(m=/^(\d{1,2})[^a-z0-9]*([a-z]{3,})[^a-z0-9]*(\d{4}|\d{2})?$/.exec(s))m=[0,m[1],m[2],m[3]];
    else if(m=/^([a-z]{3,})[^a-z0-9]*(\d{1,2})(?:[^a-z0-9]+(\d{4}|\d{2}))?$/.exec(s))m=[0,m[2],m[1],m[3]];else return null;
    const full=['january','february','march','april','may','june','july','august','september','october','november','december'];
    mo=full.findIndex(x=>x.startsWith(m[2])||(m[2]==='sept'&&x==='september'));if(mo<0)mo=MES.findIndex(x=>x.startsWith(m[2])||(m[2]==='set'&&x==='septiembre'));if(mo<0)return null;
    d=+m[1];const n=new Date();n.setHours(0,0,0,0);y=m[3]?+m[3]+(m[3].length===2?2000:0):n.getFullYear()+(new Date(n.getFullYear(),mo,d)<n?1:0)}
  const t=new Date(y,mo,d,12);return t.getMonth()===mo&&t.getDate()===d?y+'-'+String(mo+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'):null;
}
const dv=k=>parseDay($('m-'+k).value)||'';
// a typed code to an airport: ICAO, or any 3-character code, with or without X. The airport on screen wins where two entries share a code (Mexico City)
const at3=c=>{const u=/^X[A-Z]{3}$/.test(c)?c.slice(1):c,a=A(),o=[a.id,...codesOf(a)];return a&&(o.includes(c)||o.includes(u))?cur:codeAt(c)};
const codeName=a=>a.o||a.k,canMail=a=>!a.id.startsWith('R-')&&(a.w.some(w=>w[2])||notes.some(n=>n.a===a.id&&n.email));
let mk='aiu',ticks={},mOut=null;
const legs=()=>mv('route').toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean);
// the AIU's airport: the one on screen, unless the route skips it; then the first landing that is in the directory
const isR=a=>a.id.startsWith('R-');
function target(){
  if(mk==='gen')return A();
  const r=legs(),l=(r.length>1?r.slice(1):r).map(at3);if(!l.length||l.includes(cur))return A();
  const i=l.find(i=>i>=0&&!isR(DATA[i]));return i===undefined?A():DATA[i];
}
// where to write: the AIU goes to target(); the flight plan to every Mexican airport landed at on the route
function stops(){
  if(mk!=='fp')return{list:[target()],miss:[]};
  const r=legs(),land=r.length>1?r.slice(IN?.po&&!/^MM/.test(r.at(-1))&&/^MM/.test(r[0])?0:1):r,list=[],miss=[];   // from the Checklist, the way home goes to the airport it leaves from too
  land.forEach(c=>{const i=at3(c);if(i>=0&&!DATA[i].id.startsWith('R-')){if(!list.includes(DATA[i]))list.push(DATA[i])}else if(/^(MM|X)|^[A-Z]{3}$/.test(c)&&!miss.includes(c))miss.push(c)});
  return{list:r.length?list:[A()],miss};
}
const bad=id=>{const[y,x]=cnt(id);return x>y};
function contacts(a){
  const ns=notes.filter(n=>n.a===a.id).sort((x,y)=>y.at-x.at),seen=new Set(),st=[],li=[],ins=[];
  for(const n of ns){if(!n.email||seen.has(n.email))continue;seen.add(n.email);const w=a.w.find(x=>x[0]===n.who);
    st.push({e:n.email,n:n.name||n.who,r:n.kind==='new'?n.role:w?w[1]:'n',on:!bad(n.id),t:rep0(n.id)})}
  for(const w of a.w){if(!w[2]||seen.has(w[2]))continue;seen.add(w[2]);
    const g=ns.some(n=>n.kind==='gone'&&n.who===w[0]&&!bad(n.id)),c=ns.some(n=>n.kind==='edit'&&n.who===w[0]&&n.email&&!bad(n.id)),id='o:'+a.id+':'+w[2];
    (w[1]==='i'?ins:li).push({e:w[2],n:w[0],r:w[1],on:w[1]!=='i'&&!g&&!c&&!bad(id),t:g?M.left:c?M.changed:rep0(id)})}
  // the position-based address starts unticked: it may not be read
  const pe=posOf(a),pos=pe&&!seen.has(pe.toLowerCase())?[{e:pe,n:'',on:false,t:[M.posC,rep0('o:'+a.id+':'+pe)].filter(Boolean).join('. ')}]:[];
  return{st,li,ins,pos};
}
const rep0=id=>{const[y,x]=cnt(id);return[y&&fill(y===1?L.w1:L.wn,{n:y}),x&&fill(x===1?L.x1:L.xn,{n:x})].filter(Boolean).join(', ')};
const isOn=c=>ticks[c.e]??c.on;
const cks=l=>`<div class="cks">${l.map(box).join('')}</div>`,box=c=>`<label class="ck"><input type="checkbox" data-e="${E(c.e)}"${isOn(c)?' checked':''}><span>${c.n?`<b>${E(c.n)}</b> <small>${E(c.r==='n'?'':L.roles[c.r])}</small><br>`:''}<span class="em">${E(c.e)}</span>${c.t?`<br><small>${E(c.t)}</small>`:''}</span></label>`;
let all=[];
function people(){
  const{list,miss}=stops();$('m-ap').textContent=list.length===1?codeName(list[0])+' '+list[0].n:list.map(codeName).join(', ')||codeName(A())+' '+A().n;
  const op=new Set([...D.querySelectorAll('details[open]')].map(d=>d.dataset.a));all=(HQ[mk]||[]).map(e=>({e,n:'',on:true}));
  $('m-who').innerHTML=(all.length?`<h4>${M.hq}</h4>${cks(all)}`:'')+list.map(a=>{const c=contacts(a);all.push(...c.st,...c.li,...c.pos,...c.ins);
    return (list.length>1||mk==='fp'||a!==A()?`<h3>${E(codeName(a)+' '+a.n)}</h3>`:'')+(c.st.length?`<h4>${M.sticky}</h4>${cks(c.st)}`:'')+(c.li.length?`<h4>${M.formal}</h4>${cks(c.li)}`:'')+(c.pos.length?`<h4>${L.pos}</h4>${cks(c.pos)}`:'')+
      (c.ins.length?`<details data-a="${E(a.id)}"${op.has(a.id)?' open':''}><summary>${M.insp} (${c.ins.length})</summary>${cks(c.ins)}</details>`:'')+(c.st.length+c.li.length+c.ins.length+c.pos.length?'':`<p class="sub">${M.none}</p>`)}).join('')+
    miss.map(c=>`<p class="sub">${E(fill(M.noap,[c]))}</p>`).join('');
}
// \u0001…\u0002 marks a blank: [LABEL] in the email, highlighted in the preview
const or=(v,k)=>v||'\u0001'+M.b[k]+'\u0002',plain=s=>s.replace(/\u0001/g,'[').replace(/\u0002/g,']'),show1=s=>E(s).replace(/&#1;|\u0001/g,'<mark>[').replace(/&#2;|\u0002/g,']</mark>');
const here=()=>{const r=legs(),T=target(),i=r.findIndex((c,j)=>(j>0||r.length===1)&&DATA[at3(c)]===T);return{r,i,from:i>0?r[i-1]:'',next:i>=0?r[i+1]||'':''}};
// all Spanish first, then the same message in English under a divider. Plain text: a mailto link cannot carry italics or indents
const DIV='-------------------- English --------------------';
const DOCS={es:['Licencia de piloto','Certificado médico del piloto','Certificado de matrícula','Certificado de aeronavegabilidad','Registro del ELT 406','Comprobante de seguro con cobertura en México','LOPA y datos de la aeronave'],
en:['Pilot license','Pilot medical','Registration','Airworthiness certificate','406 ELT registration','Insurance (binder) showing coverage in Mexico','LOPA and aircraft details']};
// with the AIU application, when the airplane is registered to a company, a club or another person
const OWN={es:'Carta de autorización del propietario (notariada)',en:'Owner’s permission letter (notarized)'};
// it goes before the LOPA, whose line ends with the number of pilots
const dl=l=>{const d=[...DOCS[l]];if($('m-ltr').checked)d.splice(-1,0,OWN[l]);return d};
// what goes with the Enhanced AFAC Flight Plan, in the filing order; the details are in Wayne's Google Doc behind "How to file"
const FDOCS=es?['Carta de solicitud a la AFAC','AIU','Recibo de la AIU','Matrícula','Aeronavegabilidad','Seguro','Licencia de piloto','Certificado médico del piloto','LOPA / plano de cabina','Manifiesto de pasajeros y tripulación','Plan de vuelo de cada tramo']
:['Request letter to AFAC','AIU','AIU receipt','Registration','Airworthiness','Insurance','Pilot license','Pilot medical','LOPA / cabin layout','Passenger and crew manifest','Flight plan for each leg'];
const HOW='https://docs.google.com/document/d/1kSFcgkQgupOKxaXpfuuMgzvEPCf_RJ19T1q_2541drI/edit?tab=t.0#heading=h.8ex5ezglopgs';
// the owner in the subject and in the PDF's file name: plain letters, digits and single hyphens, so "A/C Holdings, Ltd." becomes A-C-Holdings-Ltd.
const fn=s=>deacc(s).replace(/['’.]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
function draft(){
  const tail=or(mv('tail').toUpperCase().replace(/\s+/g,''),'tail'),pilot=or(mv('pilot'),'pilot'),org=mv('org'),d=dv('date'),sig=or(mv('sig'),'sig')+'\n'+or(mv('email'),'email'),a=target(),hum=$('m-hum').checked;
  if(mk==='aiu'){
    const px=mv('pax').split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean),h=here(),at=codeName(a)+' ('+a.n+')',from=or(h.from,'from'),t=or(mv('time'),'time'),nd=dv('next'),o=org?` (${org})`:'';
    const when=(v,l,k)=>v?dow(v,l)+' '+dmy(v,l):or('',k||'date'),docs=(l,p,q)=>dl(l).map(x=>'- '+x).join('\n')+`; 1 ${p} (${pilot})`+(px.length?`, ${px.length} ${q}${px.length===1?'':'s'} (${px.join(', ')})`:'');
    return{s:`Solicitud de AIU / AIU Application: ${tail}, llegada ${d?dmy(d,'es'):or('','date')}`,docs:dl(es?'es':'en'),f:IN?.mail==='aiu'&&IN.file||'',b:`Hola,

Soy ${pilot}${o} y me gustaría solicitar su ayuda para procesar la Autorización de Internación Única (AIU) para ${tail}, válida para salida/reentrada dentro de 180 días.

Se adjunta un PDF con los documentos de ${tail}:
${docs('es','piloto','pasajero')}

Detalles de nuestra llegada:
- ${when(d,'es')}: llegada a ${at} desde ${from}, aprox. ${t} hora local${h.next?`
- Próximo destino: ${h.next}, ${when(nd,'es','next')}`:''}
${hum?`
Nota: Nuestros vuelos de ${or(org,'org')} son con fines humanitarios, y por lo tanto la lista de pasajeros puede variar de vuelo a vuelo y puede diferir de la lista de pasajeros de esta solicitud.
`:''}
¿Puede confirmar que ha recibido este correo electrónico? Por supuesto, avíseme si necesita alguna información adicional. También nos gustaría recibir confirmación una vez que la AIU haya sido aprobada con éxito.

Como siempre, ¡agradezco mucho su ayuda!

Gracias,

${pilot}
${sig}

${DIV}

I am ${pilot}${o}, and I would like to request your help in processing the Single Entry Authorization (AIU) for ${tail}, valid for exit/re-entry within 180 days.

Attached is a PDF with the documents for ${tail}:
${docs('en','pilot','passenger')}

Details of our planned arrival:
- ${when(d,'en')}: arriving ${at} from ${from}, about ${t} local time${h.next?`
- Next destination: ${h.next}, ${when(nd,'en','next')}`:''}
${hum?`
Note: Our ${or(org,'org')} flights are for humanitarian purposes, and therefore the list of passengers can vary from flight to flight and may differ from the passenger list in this application.
`:''}
Can you confirm that you have received this email? Of course, let me know if you need any additional information. We would also like confirmation once the AIU has been successfully approved.

As always, I'm very grateful for your assistance!`};
  }
  // the pilot's own words, in either language or both. English alone gets a line of Spanish in front
  if(mk==='gen'){
    const m1=mv('es'),m2=mv('en'),end=`Gracias,\n\n${pilot}${mv('tail')?'\n'+tail:''}\n${sig}`;
    return{s:or(mv('subj'),'subj'),b:m1||!m2?`Hola,\n\n${or(m1,'msg')}\n\n${end}`+(m2?`\n\n${DIV}\n\n${m2}`:''):`Hola,\n\nDisculpe que le escriba en inglés. Este es mi mensaje:\n\n${m2}\n\n${end}`};
  }
  // a new AIU is issued at the airport of entry: the first landing on the route that is in Mexico
  const nw=$('m-new').checked,lg=legs(),ae=(lg.length>1?lg.slice(1):lg).find(c=>/^MM/.test(c)||at3(c)>=0)||'',aoe=ae?` (${ae})`:'';
  const o=or(org,'org'),own=or(fn(mv('owner')),'owner'),r=or(legs().join('-'),'route'),[y,m,dd]=d.split('-'),ds=d?dd+MES[m-1]+y:or('','date');
  return{s:`${ds} / ${tail} / ${own} / ${r}`,docs:FDOCS,f:IN?.po&&IN.mail==='fp'&&IN.file||`${or(fn(mv('tail').toUpperCase().replace(/\s+/g,'')),'tail')}_${own}_${r}_${ds}`,b:`Hola,

Por medio del presente, enviamos para revisión documental los planes de vuelo adjuntos, correspondientes a vuelos privados${hum?' con fines humanitarios':''} bajo la Parte 91 de la FAA.
${hum?`
Nota: Nuestros vuelos de ${o} son con fines humanitarios, y por lo tanto la lista de pasajeros puede variar de vuelo a vuelo y puede diferir de la lista de pasajeros de la solicitud AIU.
`:''}${nw?`
Nota: Obtendremos una nueva AIU al ingresar a México, en el aeropuerto internacional de entrada${aoe}. Por ello, el folio de la AIU aparece como "Pendiente" en el manifiesto de pasajeros.
`:''}
Las fechas de vuelo se encuentran en el Campo 18 DOF (YYMMDD) de los Planes de Vuelo.

En espera de su amable respuesta.

Gracias,

${pilot}, Piloto
${sig}

${DIV}

We hereby submit the attached flight plans for document review, for private Part 91${hum?' humanitarian':''} flights.
${hum?`
Note: Our ${o} flights are for humanitarian purposes, and therefore the list of passengers can vary from flight to flight and may differ from the AIU application list of passengers.
`:''}${nw?`
Note: We will be getting a new AIU upon entry into Mexico, at the airport of entry${aoe}. The AIU Folio number is therefore shown as "Pending" on the passenger manifest.
`:''}
Dates of Flight are in Field 18 DOF (YYMMDD) of the Flight Plans.

Looking forward to your kind response.`};
}
function preview(){
  const to=[...new Set(all.filter(isOn).map(c=>c.e))],o=draft(),raw=o.s+o.b+(o.f||'');
  mOut={to:to.join(', '),s:plain(o.s),b:plain(o.b),f:plain(o.f||'')};
  const u=`mailto:${to.join(',')}?subject=${encodeURIComponent(mOut.s)}&body=${encodeURIComponent(mOut.b.replace(/\n/g,'\r\n'))}`;
  $('m-pv').innerHTML=`<p><small>${M.to}</small><br><span class="em">${to.length?E(mOut.to):`<mark>${M.pick}</mark>`}</span></p><p><small>${M.subj}</small><br>${show1(o.s)}</p><div class="bd">${show1(o.b)}</div>`;
  $('m-open').href=to.length?u:'';$('m-open').classList.toggle('dis',!to.length);$('m-open').setAttribute('aria-disabled',!to.length);
  const h=here(),w=[];if(mk==='gen'&&T0.es&&mv('es')){if(mv('en')!==T0.en)w.push(M.trold);else if(mv('es')===T0.es)w.push(M.trok)}if(!T0.busy)$('m-tr').disabled=!mv('en');const T=target(),full=a=>E(codeName(a)+' '+a.n);if(mk==='aiu'&&T!==A())w.push(fill(M.moved,[full(T),full(A())]));else if(mk==='aiu'&&h.r.length&&h.i<0)w.push(fill(M.notin,[full(T)]));const bl=[...new Set([...raw.matchAll(/\u0001([^\u0002]*)\u0002/g)].map(m=>'['+m[1]+']'))];if(bl.length)w.push(fill(M.blanks,[bl.join(', ')]));if(/Windows/.test(navigator.userAgent)&&u.length>2000)w.push(M.long);
  $('m-warn').innerHTML=w.map(t=>`<li>${t}</li>`).join('');
  $('m-att').hidden=mk==='gen';$('m-att').innerHTML=mk==='gen'?'':mk==='aiu'||IN?.po&&IN.mail==='fp'&&IN.file?`${IN?.po&&(IN.gm==='1'||IN.sh==='1')?M.atts.replace('{0}',IN.gm==='1'?M.gm:M.sh):M.att} ${E(o.docs.join(' · '))}${o.f?`<br>${M.fn} <span class="em">${E(plain(o.f))}</span> <button type="button" data-c="f">${M.cN}</button>`:''}`:`${M.attF} ${E(FDOCS.join(', '))}. <a href="${HOW}" target="_blank" rel="noopener">${M.doc}</a><br>${M.fn} <span class="em">${E(plain(o.f))}</span> <button type="button" data-c="f">${M.cN}</button>`;
  const nx=mk==='aiu'?h.next:'';$('m-lnext').hidden=!nx;$('m-g').classList.toggle('nx',!!nx);$('m-lnext').querySelector('span').textContent=fill(M.next,[nx]);
}
// ---- English to Spanish (netlify/functions/translate.mjs). T0 = the last translation: the English it came from, what came back, the pilot's own subject
const T0={en:'',es:'',subj:'',both:'',busy:false};
async function translate(){
  const b=$('m-tr'),n=$('m-trn'),en=mv('en');if(!en||T0.busy)return;
  if(mv('es')&&mv('es')!==T0.es&&!b.dataset.sure){b.dataset.sure=1;b.textContent=M.trq;setTimeout(()=>{if(b.dataset.sure){delete b.dataset.sure;b.textContent=M.tr}},5000);return}
  delete b.dataset.sure;T0.busy=true;b.disabled=true;b.textContent=M.tring;n.textContent=M.trn;n.classList.remove('no');
  const subj=T0.both&&mv('subj')===T0.both?T0.subj:mv('subj');let j;
  const c=new AbortController(),t=setTimeout(()=>c.abort(),35000);
  try{const r=await fetch('.netlify/functions/translate',{method:'POST',signal:c.signal,headers:{'content-type':'application/json'},body:JSON.stringify({client:me,subject:subj,text:en})});j=await r.json()}catch{j={err:'fail'}}finally{clearTimeout(t)}
  T0.busy=false;b.textContent=M.tr;
  if(j.err||!j.text){n.textContent=(M.trE[j.err]||M.trE.fail)+(M.trE[j.err]&&j.err!=='fail'?'':` (${j.code||j.err||'N'})`);n.classList.add('no');return preview()}
  $('m-es').value=j.text;T0.en=en;T0.es=mv('es');
  if(j.subject&&subj&&j.subject.toLowerCase()!==subj.toLowerCase()){T0.subj=subj;T0.both=(j.subject+' / '+subj).slice(0,250).trim();$('m-subj').value=T0.both}
  preview();
}
function shape(){
  const f=mk==='fp',gen=mk==='gen',H=$('m-hum').checked;D.querySelectorAll('[name=mk]').forEach(r=>r.checked=r.value===mk);
  for(const i of['ltime','lpax'])$('m-'+i).hidden=f||gen;$('m-lroute').hidden=$('m-ldate').hidden=gen;for(const i of['lsubj','les','len'])$('m-'+i).hidden=!gen;$('m-dt').textContent=gen?M.detG:M.det;$('m-dn').hidden=gen;$('m-lowner').hidden=$('m-lnew').hidden=!f;$('m-lltr').hidden=f||gen;$('m-lhum').hidden=gen;$('m-org').placeholder=H?'':M.opt;$('m-lorg').hidden=gen||f&&!H;$('m-g').classList.toggle('fp',f);$('m-g').classList.toggle('hu',f&&H);
  $('m-lorg').firstElementChild.textContent=f?M.orgH:M.org;$('m-ldate').querySelector('span').textContent=f?M.dateF:M.date;
  people();preview();
}
// each date's weekday goes in its label; what is wrong with it goes underneath (while typing, only once it reads as a date)
const dates=typing=>['date','next'].forEach(k=>{const x=$('m-'+k),v=parseDay(x.value),old=v&&v<day(Date.now()),bad=v===null&&typing!==x;
  $('m-h'+k).textContent=bad?M.badD:old?M.past:'';$('m-w'+k).textContent=v?', '+dow(v,es?'es':'en').slice(0,3):'';x.classList.toggle('bad',bad)});
function mailOpen(){
  const a=A();ticks={};$('m-route').placeholder=M.eg+(a.o==='MMLT'?'KSDM-MMSF-MMLT':`KSDM-${codeName(a)}-MMLT`);
  dates();shape();D.showModal();hint();
}
const dateF=(k,c)=>`<div class="${c}" id="m-l${k}"><label for="m-${k}"><span></span><span id="m-w${k}"></span></label><span class="datef"><input id="m-${k}" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${M.dp}" aria-describedby="m-h${k}"><span class="cal"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><input type="date" tabindex="-1" data-for="${k}" aria-label="${M.cal}"></span></span><small class="dh" id="m-h${k}" aria-live="polite"></small></div>`;
D.innerHTML=`<div class="mh"><h2>${M.btn}: <span id="m-ap"></span></h2><button type="button" id="m-x" aria-label="${M.close}">×</button></div>
<div class="cols"><div><fieldset><legend>${M.which}</legend><div class="two">${['aiu','fp','gen'].map(k=>`<label class="ck"><input type="radio" name="mk" value="${k}"><span><b>${M[k]}</b></span></label>`).join('')}</div></fieldset>
<fieldset><legend><span id="m-dt"></span> <small id="m-dn">(${IN?.po?M.memc:M.mem})</small></legend><div class="mg" id="m-g">
<label class="c6"><span>${M.pilot}</span><input id="m-pilot" maxlength="60" autocomplete="name"></label>
<label class="c6"><span>${M.sig}</span><input id="m-sig" type="tel" maxlength="60" autocomplete="tel" placeholder="${M.eg}+1 805 555 0100"></label>
<label class="c4"><span>${M.tail}</span><input id="m-tail" maxlength="10" autocapitalize="characters" spellcheck="false" placeholder="${M.eg}N123AB"></label>
<label class="c8"><span>${M.mail}</span><input id="m-email" type="email" maxlength="80" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="${M.eg}name@example.com"></label>
<label id="m-lsubj"><span>${M.subjL}</span><input id="m-subj" maxlength="250"></label>
${(es?['es','en']:['en','es']).map(k=>`<div id="m-l${k}"><label><span>${M[k]}</span> <small>(${M.either})</small><textarea id="m-${k}" rows="3" maxlength="${k==='en'?1500:3000}" lang="${k}"></textarea></label>${k==='en'?`<div class="trl"><button type="button" id="m-tr">${M.tr}</button><small id="m-trn" role="status">${M.trn}</small></div>`:''}</div>`).join('')}
<label id="m-lroute"><span>${M.route}</span><input id="m-route" maxlength="60" autocapitalize="characters" autocorrect="off" spellcheck="false"></label>
<label id="m-lowner"><span>${M.owner}</span><input id="m-owner" maxlength="60"></label>
${dateF('date','')}
<label id="m-ltime"><span>${M.time}</span><input id="m-time" maxlength="12"></label>
${dateF('next','')}
<label class="ck" id="m-lhum"><input type="checkbox" id="m-hum"><span>${M.hum}</span></label>
<label class="ck" id="m-lltr"><input type="checkbox" id="m-ltr"><span>${M.ltr}</span></label>
<label id="m-lorg"><span></span><input id="m-org" maxlength="60" placeholder="${M.opt}"></label>
<label class="ck" id="m-lnew"><input type="checkbox" id="m-new"><span>${M.nw}</span></label>
<label id="m-lpax"><span>${M.pax}</span><input id="m-pax" maxlength="200" placeholder="${M.opt}"></label>
</div></fieldset>
<fieldset><legend>${M.who}</legend><div id="m-who"></div></fieldset></div>
<div><fieldset><legend>${M.prev}</legend><div id="m-pv"></div><ul id="m-warn" aria-live="polite"></ul><div id="m-att"></div>
<div class="acts">${IN?.po&&(IN.gm==='1'||IN.sh==='1')?`<button type="button" id="m-sh" class="go">${IN.gm==='1'?M.gm:M.sh}</button><a id="m-open" class="alt">${M.open}</a>`:`<a id="m-open" class="go">${M.open}</a>`}<span class="cpy"><small>${M.cp}</small><button type="button" data-c="to">${M.cTo}</button><button type="button" data-c="s">${M.cS}</button><button type="button" data-c="b">${M.cB}</button></span></div><p class="sub">${M.after}</p></fieldset></div></div>`;
D.querySelectorAll('input:not([type]),textarea').forEach(e=>{for(const[k,v]of[['data-1p-ignore',''],['data-bwignore',''],['data-lpignore','true'],['data-form-type','other']])e.setAttribute(k,v)});
MK.forEach(k=>$('m-'+k).value=get('m.'+k,''));{const o=String(get('m.sig','')),m=/\S+@\S+\.\S+/.exec(o);if(m||/\n/.test(o)){const v=o.replace(m?m[0]:'','').trim().replace(/\s*\n\s*/g,', ');$('m-sig').value=v;put('m.sig',v);if(m&&!mv('email')){$('m-email').value=m[0];put('m.email',m[0])}}}   // until v1.10 phone and email shared one box
$('m-ltr').checked=!!get('m.ltr',0);
if(!mv('time'))$('m-time').value='11:00';   // a real default, then the last time used
// more to see below: a fade at the bottom edge while there is more, and a button until about half a screen has been scrolled (App Conventions 3w)
let seen=0;const MB=document.createElement('div');MB.className='dmore';MB.innerHTML=`<button type="button" class="mb">${M.more}</button>`;D.append(MB);
const more=()=>{if(!D.open)return;const left=D.scrollHeight-D.scrollTop-D.clientHeight>12;if(D.scrollTop>D.clientHeight*.4)seen=1;MB.classList.toggle('hasmore',left);MB.firstChild.hidden=!left||!!seen};
const hint=()=>{D.scrollTop=0;seen=0;more();requestAnimationFrame(()=>{if(D.scrollTop<=16)seen=0;more()})};
D.addEventListener('scroll',more,{passive:true});{const o=new ResizeObserver(more);o.observe(D);o.observe(D.querySelector('.cols'))}
MB.firstChild.onclick=()=>D.scrollBy({top:D.clientHeight*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
D.addEventListener('input',e=>{const t=e.target,k=t.id.slice(2);
  if(t.name==='mk'){mk=t.value;return shape()}if(t.dataset.e){ticks[t.dataset.e]=t.checked;D.querySelectorAll('[data-e]').forEach(x=>{if(x.dataset.e===t.dataset.e)x.checked=t.checked})}
  if(MK.includes(k))put('m.'+k,t.value);if(k==='ltr')put('m.ltr',t.checked?1:0);if(IN?.po&&BACK.includes(k))tell('set',{k,v:t.type==='checkbox'?t.checked?'1':'':k==='next'?dv(k):t.value});if(k==='hum')return shape();if(k==='route')people();if(t.type==='date'){const x=$('m-'+t.dataset.for);x.value=t.value?dmy(t.value,es?'es':'en'):''}dates(t);preview()});
D.addEventListener('change',e=>{const k=e.target.id;if(k==='m-date'||k==='m-next'){const v=parseDay(e.target.value);if(v)e.target.value=dmy(v,es?'es':'en');dates()}});
D.querySelectorAll('.cal input').forEach(d=>{d.addEventListener('pointerdown',()=>{const k=d.dataset.for,v=dv(k),lo=k==='next'?dv('date'):'';if(lo)d.min=lo;else d.removeAttribute('min');d.value=lo&&v<lo?'':v;d.seed='';if(/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))if(!d.value&&lo>day(Date.now()))d.value=d.seed=lo});d.addEventListener('input',()=>{d.seed=''},true);d.addEventListener('blur',()=>{const s=d.seed;d.seed='';if(s&&d.value===s)d.dispatchEvent(new Event('input',{bubbles:true}))});d.addEventListener('click',()=>{try{d.showPicker()}catch{}})});
D.addEventListener('click',async e=>{const b=e.target.closest('button,a');
  if(e.target===D||b?.id==='m-x')return D.close();if(b?.id==='m-tr')return translate();if(b?.id==='m-sh')return mOut.to?tell('share',{to:mOut.to,s:mOut.s,b:mOut.b}):0;if(b?.id==='m-open'&&b.getAttribute('aria-disabled')==='true')return e.preventDefault();if(b?.id==='m-open'&&IN?.po){e.preventDefault();return tell('open',{u:b.href})}
  if(b?.dataset.c){let ok=1;try{await navigator.clipboard.writeText(mOut[b.dataset.c])}catch{ok=0}if(ok){const t=b.dataset.t||(b.dataset.t=b.textContent);b.textContent='✓ '+M.done;setTimeout(()=>b.textContent=t,1600)}}});
document.addEventListener('click',e=>{if(e.target.closest('[data-mail]'))mailOpen()});
// arriving from another app (IN, in app.js): its details go in; a blank one leaves what this device remembers. BACK = what that app keeps for next time
const BACK=['pilot','sig','email','route','time','next','org','hum'];
function mailIn(){
  if(cur<0)return tell('noap');
  if(IN.po)document.body.append(D);   // out of the page that html.emb hides
  mk=IN.mail;for(const k of['tail','owner','pilot','sig','email','route','time','pax','org'])if(IN[k])$('m-'+k).value=IN[k];
  for(const k of['date','next'])if(/^\d{4}-\d\d-\d\d$/.test(IN[k]||''))$('m-'+k).value=dmy(IN[k],es?'es':'en');
  if('ltr'in IN)$('m-ltr').checked=IN.ltr==='1';$('m-hum').checked=IN.hum==='1';$('m-new').checked=IN.nw==='1';
  mailOpen();tell('ready');D.addEventListener('close',()=>tell('close'));
}
