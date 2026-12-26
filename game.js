// Draaimolen: the Carousel System (1 new + 4 recent + 5 rotating) played on the 342 gemeenten.
{
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='draaimolen-v1', MAXC=25, byCode=Object.fromEntries(GEM.map(g=>[g[0],g]));
const nm=g=>g[1]==="'s-Gravenhage"?'Den Haag':g[1]==="'s-Hertogenbosch"?'Den Bosch':g[1].replace(/ \([A-Z]+\.\)$/,'');
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const plus=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return day(d)};
const pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`, uid=()=>Math.random().toString(36).slice(2,9);
const fresh=()=>({v:1,t:0,courses:[],order:[],sess:0,sets:{},days:{},run:null,last:null,fixed:0,badges:{},target:'',over:'',sound:true,mode:'full',demo:false});
let S=fresh(), view='today', undo=[], prevAngle=45, openProv=-1, cloud=null, tEnd=0;
try{const j=JSON.parse(localStorage.getItem(KEY)); if(j?.v) S={...fresh(),...j}}catch(e){}

/* ---------- rules ---------- */
const C=id=>S.courses.find(c=>c.id===id), U=r=>C(r[0]).units[r[1]];
const learnedIn=c=>c.units.filter(u=>u.n).length, complete=c=>c.units.length>0&&learnedIn(c)===c.units.length;
const dry=()=>S.order.map(r=>U(r).g).filter(Boolean);
const nDone=()=>S.courses.filter(complete).length;
const nextIn=c=>c.units.findIndex(u=>!u.n);
const open_=()=>S.courses.filter(c=>nextIn(c)>=0).sort((a,b)=>(a.adv??-1)-(b.adv??-1));
const fullSets=()=>Math.floor(S.order.length/5);
// Longest unseen finished set first; on a tie, the newest.
const setQueue=()=>[...Array(fullSets()).keys()].sort((a,b)=>(S.sets[a]??0)-(S.sets[b]??0)||b-a);
function plan(mode=S.mode){
  const fix=S.order.filter(r=>U(r).leak), ok=r=>!U(r).leak, sets=setQueue().slice(0,mode==='final'?2:mode==='light'?0:1);
  const rec=S.order.slice(fullSets()*5).filter(ok), rot=sets.flatMap(k=>S.order.slice(k*5,k*5+5)).filter(ok), o=open_();
  const steps=[...fix.map(r=>({p:0,r})),...rec.map(r=>({p:1,r})),...rot.map(r=>({p:2,r}))];
  if(mode==='full'&&o.length&&!S.over) steps.push({p:3,r:[o[0].id,nextIn(o[0])]});
  return {steps,sets,n:[0,1,2,3].map(p=>steps.filter(s=>s.p===p).length)};
}
const streak=()=>{let k=day(),n=0; if(!S.days[k]) k=plus(k,-1); while(S.days[k]){n++;k=plus(k,-1)} return n};
const bestStreak=()=>{let b=0;for(const k in S.days){if(S.days[plus(k,-1)])continue;let n=0,q=k;while(S.days[q]){n++;q=plus(q,1)}b=Math.max(b,n)}return b};
const RANK=[[0,'Leerling','apprentice miller'],[5,'Molenaar','miller'],[25,'Waterbouwer','hydraulic engineer'],[60,'Dijkgraaf','chair of the water board'],[120,'Burgemeester','mayor'],[200,'Commissaris van de Koning','head of a province'],[300,'Minister van Waterstaat','minister for water']];
const rank=()=>RANK.filter(r=>r[0]<=dry().length).pop();
const has=(...n)=>{const d=new Set(dry());return n.every(x=>d.has(GEM.find(g=>g[1]===x)[0]))};
const BADGE=[
  ['first','First land','Pump one gemeente dry',()=>dry().length>0],
  ['eleven','Elfstedentocht','Study 11 days in a row',()=>bestStreak()>=11],
  ['finger','Finger in the dike','Fix 11 leaks',()=>S.fixed>=11],
  ['round','Full turn','Finish a session with all four sails',()=>S.last?.n?.every(x=>x>0)],
  ['randstad','Randstad','Dry Amsterdam, Rotterdam, Den Haag and Utrecht',()=>has('Amsterdam','Rotterdam',"'s-Gravenhage",'Utrecht')],
  ['wadden','Island hopper','Dry all five Wadden islands',()=>has('Texel','Vlieland','Terschelling','Ameland','Schiermonnikoog')],
  ['prov','Provincial','Dry every gemeente in one province',()=>PROV.some((p,i)=>{const d=new Set(dry());return GEM.every(g=>g[2]!==i||d.has(g[0]))})],
  ['clean','Dry feet','Finish a session of 5 or more with no leaks',()=>S.last&&S.last.ok>=5&&!S.last.miss],
  ['cent','One hundred','100 gemeenten dry',()=>dry().length>=100],
  ['delta','Delta Works','All 342 gemeenten dry',()=>dry().length>=342]];
function newBadges(){return BADGE.filter(b=>!S.badges[b[0]]&&b[3]()).map(b=>(S.badges[b[0]]=day(),b))}
function candidates(){
  const d=new Set(dry()), rest=GEM.filter(g=>!d.has(g[0])); if(!rest.length) return [];
  if(!d.size) return ['0599','0363','0344'];
  const land=GEM.filter(g=>d.has(g[0])), near=rest.map(g=>[Math.min(...land.map(a=>(a[4]-g[4])**2+(a[5]-g[5])**2)),g[0]]).sort((a,b)=>a[0]-b[0]).slice(0,9).map(x=>x[1]);
  const out=[];while(near.length&&out.length<3) out.push(near.splice(Math.floor(Math.random()*near.length),1)[0]); return out;
}
function learn(r,code,q){ // returns what this unit unlocked
  const c=C(r[0]),u=c.units[r[1]],out={}; S.order.push([r[0],r[1]]);
  Object.assign(u,{n:S.order.length,rv:0,leak:false}); if(q)u.q=q; if(code){u.g=code;out.g=code}
  c.adv=S.run?S.run.s:S.sess+1; if(S.order.length%5===0) S.sets[S.order.length/5-1]=c.adv;
  if(complete(c)){const used=new Set(S.courses.map(x=>x.co)); let i=24; while(used.has(i))i--; c.co=i;c.fin=day();out.co=i;out.c=c.id; if(nDone()>=MAXC){S.over=day();out.over=true}}
  return out;
}

/* ---------- saving ---------- */
let pushT;
function save(){S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} if(cloud&&!S.demo){clearTimeout(pushT);pushT=setTimeout(push,900)}}
let busy=false,again=false;
async function push(){if(busy){again=true;return}busy=true;try{await cloud.set({j:JSON.stringify(S),t:S.t})}catch(e){}busy=false;if(again){again=false;push()}}
async function link(){
  if(!window.claude?.use) return;
  try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]); if(!db||!user) return;
    const id=await user.id(); if(!id) return; const ref=db.doc(`data/users/${id}/save`), sn=await ref.get();
    if(sn.metadata?.fromCache&&!sn.exists) return;
    if(sn.exists){const d=sn.data(); if(d.t>S.t||S.demo){S={...fresh(),...JSON.parse(d.j)};undo=[];try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} if(!$('#dlg').open) draw()}}
    cloud=ref; if(!S.demo&&S.courses.length&&(!sn.exists||S.t>sn.data().t)) push();
  }catch(e){}
}
const mark=()=>{undo.push(JSON.stringify(S));if(undo.length>30)undo.shift()};
let toT;function toast(m,u){const t=$('#toast');t.innerHTML=`<span>${esc(m)}</span>${u?'<button data-a="undo">Undo</button>':''}`;t.hidden=false;clearTimeout(toT);toT=setTimeout(()=>t.hidden=true,7000)}
let AC;function bells(n){if(!S.sound)return;try{AC??=new AudioContext();[0,4,7,12,16,19].slice(0,n).forEach((s,i)=>{for(const [m,v] of [[1,.16],[2.4,.05]]){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.13;o.frequency.value=523*2**(s/12)*m;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+1.3);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+1.3)}})}catch(e){}}

/* ---------- map ---------- */
const NS='http://www.w3.org/2000/svg', T={k:1,x:0,y:0}; let svg,world,sel=null;
function buildMap(){
  const defs=TULIP.map((t,i)=>`<pattern id="t${i}" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(${[20,-35,60,10,-15,40,75,-50,25,-20,50,-65][i]})"><path fill="#3f9142" d="M0 0h60v60H0z"/><path fill="${t[0]}" d="M0 0h17v60H0zM36 0h10v60H36z"/><path fill="${t[1]}" d="M20 0h13v60H20z"/></pattern>`).join('')
    +'<pattern id="lk" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><path fill="#1b62c9" fill-opacity=".88" d="M0 0h26v26H0z"/><path d="M0 13q6.500-10 13 0t13 0" stroke="#fff" stroke-width="3" fill="none"/></pattern><pattern id="wv" width="240" height="150" patternUnits="userSpaceOnUse"><path d="M20 40q10-14 20 0t20 0M140 112q10-14 20 0t20 0" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="4"/></pattern>';
  const ship='<g transform="translate(330 1010) scale(1.500)" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".85"><path d="M-130 60q10 60 50 62h170q50-10 60-82l-46 18H-90z"/><path d="M-60 58V-130M20 58V-170M95 58V-110M-60-130l34-10M20-170l40-10M95-110l30-8"/><path d="M-96-110q40 24 72 0 10 50-4 90-36-20-72 0 12-44 4-90zM-22-140q44 26 84 0 12 60-4 108-42-24-84 0 14-54 4-108zM64-90q32 20 60 0 8 40-4 76-30-16-58 0 10-36 2-76z"/><path d="M-160 140q20-22 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
  const h=`<svg class="nl" viewBox="0 -40 2640 3200" role="img" aria-label="342 gemeenten; striped fields are dry"><defs>${defs}</defs><g id="world"><rect x="-4000" y="-4000" width="11000" height="12000" fill="url(#wv)"/>${ship}<g id="gs">${GEM.map(g=>`<path class="g" data-g="${g[0]}" d="${g[7]}"/>`).join('')}</g><g id="lk_" pointer-events="none"></g>${PROV.map(p=>`<path class="pv" d="${p[1]}"/>`).join('')}<g id="hq" pointer-events="none"></g><g id="lbs"></g></g></svg>`;
  $('#map').insertAdjacentHTML('afterbegin',h); svg=$('svg.nl');world=$('#world');
  const P=new Map(); let moved=0,d0=0;
  const pt=e=>{const m=svg.getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m)};
  svg.addEventListener('pointerdown',e=>{P.set(e.pointerId,pt(e));moved=0;d0=0;world.classList.add('drag')});
  svg.addEventListener('pointermove',e=>{
    const g=e.target.dataset?.g,tip=$('#tip'); if(g&&e.pointerType==='mouse'&&!P.size){const r=$('#map').getBoundingClientRect();tip.hidden=false;tip.textContent=nm(byCode[g]);tip.style.left=Math.min(r.width-70,Math.max(70,e.clientX-r.left))+'px';tip.style.top=Math.max(50,e.clientY-r.top)+'px'}else tip.hidden=true;
    if(!P.has(e.pointerId))return; const a=P.get(e.pointerId),b=pt(e);
    if(P.size===1){moved+=Math.hypot(b.x-a.x,b.y-a.y);if(moved>12){try{svg.setPointerCapture(e.pointerId)}catch(_){}}T.x+=b.x-a.x;T.y+=b.y-a.y}
    P.set(e.pointerId,b); if(P.size===2){moved=99;const [p,q]=[...P.values()],d=Math.hypot(p.x-q.x,p.y-q.y);if(d0)zoom(d/d0,(p.x+q.x)/2,(p.y+q.y)/2);d0=d} put()});
  const up=e=>{if(P.has(e.pointerId)&&moved<12&&e.type==='pointerup'&&e.target.dataset?.g)tap(e.target.dataset.g);P.delete(e.pointerId);d0=0;if(!P.size)world.classList.remove('drag')};
  for(const n of ['pointerup','pointercancel','pointerleave'])svg.addEventListener(n,up);
  svg.addEventListener('wheel',e=>{if(innerWidth<900&&!e.ctrlKey)return;e.preventDefault();const p=pt(e);world.classList.add('drag');zoom(Math.exp(-e.deltaY*.0016),p.x,p.y);put();clearTimeout(svg._w);svg._w=setTimeout(()=>world.classList.remove('drag'),120)},{passive:false});
}
function zoom(f,x=1320,y=1560){const k=Math.min(14,Math.max(1,T.k*f));f=k/T.k;T.x=x-(x-T.x)*f;T.y=y-(y-T.y)*f;T.k=k}
function put(){const m=2640*(T.k-1)+900,n=3200*(T.k-1)+900;T.x=Math.min(900,Math.max(-m,T.x));T.y=Math.min(900,Math.max(-n,T.y));world.style.transform=`translate(${T.x}px,${T.y}px) scale(${T.k})`;const z=T.k>2.4?Math.round(T.k*2):0;if(z!==put.z){put.z=z;labels();$('.hud').classList.toggle('away',!!z)}}
function flyTo(g){const [a,b,c,d]=g[6],k=Math.min(7,Math.max(2.5,900/Math.max(c-a,d-b)));T.k=k;T.x=1320-(a+c)/2*k;T.y=1500-(b+d)/2*k;put()}
function whole(){T.k=1;T.x=T.y=0;put()}
function labels(){$('#lbs').innerHTML=T.k>2.4?dry().map(c=>byCode[c]).sort((a,b)=>b[3]-a[3]).filter((()=>{const B=[];return g=>{const w=nm(g).length*20/T.k,h=42/T.k;if(B.some(b=>Math.abs(b[0]-g[4])<b[2]+w&&Math.abs(b[1]-g[5])<h*2))return false;B.push([g[4],g[5],w]);return true}})()).map(g=>{return `<text class="lb" x="${g[4]}" y="${g[5]}" font-size="${74/T.k}" stroke-width="${16/T.k}">${esc(nm(g))}</text>`}).join(''):''}
function paint(rise){
  const m={};for(const r of S.order){const u=U(r);if(u.g)m[u.g]=u}
  for(const e of $$('#gs .g')){const u=m[e.dataset.g],g=byCode[e.dataset.g];e.classList.toggle('on',!!u);e.style.fill=u?`url(#t${g[2]})`:'';e.classList.toggle('rise',rise===g[0]);e.classList.toggle('sel',sel===g[0])}
  $('#lk_').innerHTML=Object.entries(m).filter(([,u])=>u.leak).map(([c])=>`<path d="${byCode[c][7]}" fill="url(#lk)"/>`).join('');
  $('#hq').innerHTML=[...new Set(S.courses.filter(c=>c.co!=null).map(c=>CO[c.co][4]))].map(c=>{const g=byCode[c];return `<path transform="translate(${g[4]} ${g[5]})" d="M0 0V-92h62l-14 18 14 18H8V0z" fill="#ff7f1f" stroke="#0b1e4a" stroke-width="5" stroke-linejoin="round"/>`}).join('');
  labels(); const n=Object.keys(m).length;
  $('#hud1').textContent=n?`${n} of 342 gemeenten dry`:'342 gemeenten under water'; $('#hud2').textContent=n?`${nDone()} of 25 companies, ${rank()[1]}`:'Every unit you learn pumps one dry.';
}
function tap(c){const r=S.order.find(r=>U(r).g===c); if(r) show(cardHTML(c,r)); else toast(`${nm(byCode[c])}, ${PROV[byCode[c][2]][0]}: still under water`)}

/* ---------- dialogs ---------- */
let queue=[], hold=false;
function show(h,after){const d=$('#dlg');d.innerHTML=h;d._after=after;if(!d.open)d.showModal();d.scrollTop=0;const c=d.querySelector('.card[data-g]');if(c)Photo.show(byCode[c.dataset.g],c,d.querySelector('.cr'));}
function next(){const q=queue.shift();if(q){q()}else{const d=$('#dlg');if(d.open)d.close()}}
$('#dlg').addEventListener('close',()=>{if(hold)return;queue=[];sel=null;whole();draw()}); $('#dlg').addEventListener('cancel',e=>{if(S.run?.pick||queue.length){e.preventDefault();if(!S.run?.pick)next()}});
function cardHTML(code,r,isNew){
  const g=byCode[code],u=U(r),k=GEM.filter(x=>x[2]===g[2]).length,d=dry().filter(c=>byCode[c][2]===g[2]).length;
  return `<div class="card" data-g="${code}">${sceneSVG(g)}<div class="st">${shapeSVG(g)}</div><div class="gr">${isNew?'Drooggelegd! Groeten uit':'Groeten uit'}<b>${esc(nm(g))}</b></div></div>
  <div class="in"><p><b>${esc(PROV[g[2]][0])}</b>, ${g[3].toLocaleString('en')} km² of land. ${d===k?`That completes all ${k} gemeenten in the province.`:`${d} of ${k} in the province are dry.`}</p>
  <p>You pumped it dry with <b>${esc(u.name)}</b> from ${esc(C(r[0]).name)}${u.rv?`, recalled ${pl(u.rv,'time')} since`:''}.${u.leak?' It has sprung a leak: fix it in your next session.':''}</p>${u.q?`<p class="leak">Your question: ${esc(u.q)}</p>`:''}
  <p class="cr mut sm"></p><div class="row"><button class="b p" data-a="next">${isNew?'Continue':'Close'}</button><a href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(nm(g)+' municipality Netherlands')}" target="_blank" rel="noopener">Read about ${esc(nm(g))}</a></div></div>`;
}
const certHTML=(i,c,isNew)=>`<div class="cert">${guilloche(i)}<p>Share certificate no. ${i+1} of 25</p>${icon(CO[i][2])}<h2>${esc(CO[i][0])}</h2><p>${esc(CO[i][1])}</p><p>Issued for completing<br><b>${esc(c.name)}</b>, ${pl(c.units.length,'unit')}, ${esc(c.fin||'')}</p></div><div class="in" style="padding-top:0"><p>${esc(CO[i][3])}</p><div class="row"><button class="b p" data-a="next">${isNew?'Add to portfolio':'Close'}</button></div></div>`;
const overHTML=()=>`<div>${millSVG(0,[1,1,1,1],true)}</div><div class="in"><h2>Game over. The mill has done its work.</h2><p>You finished 25 courses, reclaimed ${dry().length} of 342 gemeenten and hold a share in all 25 companies.</p><div class="nums"><div><b>${S.order.length}</b>units learned</div><div><b>${S.sess}</b>sessions</div><div><b>${S.fixed}</b>leaks fixed</div><div><b>${bestStreak()}</b>best streak</div></div><p>No new courses can be added. You can still run review sessions to keep the land dry.</p><div class="row"><button class="b p" data-a="next">Admire the map</button></div></div>`;
function pickHTML(){return `<div class="in"><h2>Which polder do we pump dry?</h2><div class="pick">${S.run.pick.map(c=>{const g=byCode[c];return `<button data-a="gem" data-c="${c}">${shapeSVG(g)}<b>${esc(nm(g))}</b><span class="sm">${esc(PROV[g[2]][0])}, ${g[3]} km²</span></button>`}).join('')}</div></div>`}
function reveal(out,r){
  queue=[]; if(out.g){sel=out.g;paint(out.g);flyTo(byCode[out.g]);bells(4)}
  if(out.co!=null) queue.push(()=>{bells(6);paint();show(certHTML(out.co,C(out.c),true))});
  if(out.over) queue.push(()=>show(overHTML()));
  if(!out.g) return next();
  if(innerWidth<900) scrollTo({top:0});
  hold=true; $('#dlg').close(); // let the map show the land rising before the postcard arrives
  setTimeout(()=>{hold=false;show(cardHTML(out.g,r,true))},1500);
}
function ask(t,p,a,l){show(`<div class="in"><h2>${esc(t)}</h2><p>${esc(p)}</p><div class="row"><button class="b d" data-a="${a}">${esc(l)}</button><button class="b" data-a="next">Cancel</button></div></div>`)}

/* ---------- views ---------- */
const MODES=[['full','Full session'],['light','Light day'],['final','Final week']];
function today(){
  if(!S.courses.length) return `${millSVG(45,[0,0,0,0])}<div class="in"><h2>The mill is waiting for its first course</h2><p>Add a course and its number of units. Each day the mill turns through four sails: Fix, Recent, Rotating and New. Each new unit lifts one gemeente out of the sea.</p>${addForm()}<p class="mut">Want to see it in motion first? <button class="b" data-a="demo">Open a sample game</button></p></div>`;
  if(S.run) return running();
  const p=plan(),tot=p.steps.length,done=S.days[day()],L=S.last&&done?S.last:null;
  return `${millSVG(45,L?L.n.map(x=>x>0):[0,0,0,0],!!L)}<div class="in">${S.demo?'<p class="leak row">This is a sample game with made-up progress. <button class="b p" data-a="wipe">Start my own</button></p>':''}
  ${S.over?`<div class="leak"><h3>Game over. You won.</h3><p>All 25 courses are complete and ${dry().length} gemeenten are dry. Review sessions stay open for as long as you like.</p><button class="b p" data-a="ending">See the ending again</button></div>`:''}
  ${L?`<div><h2>The mill has turned today</h2><p>${L.ok} recalled, ${pl(L.miss,'leak')} to fix next time. ${pl(streak(),'day')} in a row, and one stroopwafel earned.</p></div>`:`<div><h2>Session ${S.sess+1}</h2><p>${tot?`${pl(tot,'unit')}, about ${tot*5} minutes.`:S.mode==='full'?'Nothing to do: add a course to keep going.':'Nothing to review yet in this mode.'}</p></div>`}
  <div class="seg" role="group" aria-label="Session type">${MODES.map(m=>`<button data-a="mode" data-m="${m[0]}" aria-pressed="${S.mode===m[0]}">${m[1]}</button>`).join('')}</div>
  <p class="mut sm">${{full:'All four sails.',light:'Low on energy? Only fixes and recent units. This still counts for your streak.',final:'Exam close? Nothing new, and two finished sets instead of one.'}[S.mode]}</p>
  <div class="sails">${PHASE.map((f,i)=>`<div><i style="background:${f.c}"></i><span><b>${f.n}</b><span class="mut sm">${f.d}</span></span><strong>${p.n[i]}</strong></div>`).join('')}</div>
  <button class="b p" data-a="start" ${tot?'':'disabled'}>${L?'Run another session':'Release the brake'}</button></div>`;
}
function running(){
  const R=S.run,st=R.steps[R.i],p=st.p,c=C(st.r[0]),u=U(st.r),f=PHASE[p],g=u.g&&byCode[u.g],inP=R.steps.filter(x=>x.p===p),k=inP.indexOf(st)+1,doneP=[0,1,2,3].map(q=>R.steps.some(x=>x.p===q)&&R.steps.every((x,i)=>x.p!==q||i<R.i));
  const o=open_();
  return `${millSVG(prevAngle,doneP)}<div class="in"><div class="row" style="justify-content:space-between"><h3>${f.n} ${inP.length>1?`${k} of ${inP.length}`:''}</h3><span class="tm" id="tm">5:00</span></div>
  <div class="bar" role="progressbar" aria-valuenow="${R.i}" aria-valuemax="${R.steps.length}" aria-label="Session progress"><i style="width:${R.i/R.steps.length*100}%"></i></div>
  <div class="q"><p>${esc(c.name)}${g?`, ${esc(nm(g))}`:''}</p><h2>${esc(u.name)}</h2>${u.q?`<p>${esc(u.q)}</p>`:''}${u.leak&&u.note?`<p class="leak"><b>What leaked last time:</b> ${esc(u.note)}</p>`:''}</div>
  ${p===3?`<p>Study this unit first, then close your notes and explain it from memory. Pump only when you can.</p>${o.length>1?`<label>Course for today's new unit<select id="swap" data-ch="swap">${o.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(x.name)}: ${esc(x.units[nextIn(x)].name)}</option>`).join('')}</select></label>`:''}<label>A question to ask yourself in later reviews (optional)<input id="qq" maxlength="240" value="${esc(R.dq||'')}" data-in="dq"></label><div class="row"><button class="b p" data-a="pump">I can recall it. Start pumping</button><button class="b" data-a="skip">Skip new today</button></div>`
  :`<p>${p===0?'Retest only the part you missed.':'Answer from memory first, then check your notes.'}</p><label>Missed something? Write what leaked (optional)<input id="note" maxlength="240" value="${esc(R.dn||'')}" data-in="dn"></label><div class="row"><button class="b p" data-a="ok">Got it all</button><button class="b" data-a="miss">Missed some</button></div>`}
  <div class="row">${undo.length&&R.i?'<button class="b" data-a="undo">Undo last answer</button>':''}<button class="b" data-a="quit">Stop here</button></div></div>`;
}
const addForm=()=>S.over?'<p class="leak">All 25 courses are complete, so the course list is closed.</p>':S.courses.length>=MAXC?'<p class="leak">You have all 25 courses. Finish them to end the game.</p>':`<form id="add" style="display:grid;gap:12px"><label>Course name<input id="cn" maxlength="80" required placeholder="Microeconomics"></label><label>Number of units<input id="cu" type="number" min="1" max="100" value="14" inputmode="numeric"></label><details style="border:0"><summary class="t">Name the units (optional)</summary><label>One unit per line. This replaces the number above.<textarea id="cl" placeholder="Supply and demand&#10;Elasticity&#10;Consumer choice"></textarea></label></details><button class="b p">Add course</button></form>`;
function courses(){
  const left=S.courses.reduce((a,c)=>a+c.units.length-learnedIn(c),0); let pace='';
  if(S.target){const d=Math.round((new Date(S.target+'T12:00')-new Date(day()+'T12:00'))/864e5),r=left/(d-7);pace=d<=7?'That is within the final week: switch to Final week mode and only review.':r<=1?`${pl(left,'unit')} in ${d} days is ${r.toFixed(1)} new a day, keeping the last week free for review. One session a day is enough.`:`You need ${r.toFixed(1)} new units a day. Plan ${Math.ceil(r)} sessions on most days, or cut some units.`}
  return `<div class="in"><h2>Courses</h2><p>${S.courses.length} of 25 added. About 14 units per course is enough to reclaim all 342 gemeenten.</p>${S.courses.length?'':addForm()}
  ${S.courses.map(c=>`<div class="course"><div class="row" style="justify-content:space-between"><h3>${esc(c.name)}</h3><button class="b" data-a="edit" data-c="${c.id}">Edit</button></div><p class="sm">${learnedIn(c)} of ${pl(c.units.length,'unit')} learned${c.co!=null?`. Earned ${esc(CO[c.co][0])}`:''}</p><div class="units" aria-hidden="true">${c.units.map(u=>`<i class="${u.leak?'l':u.n?'y':''}" title="${esc(u.name)}"></i>`).join('')}</div></div>`).join('')}
  ${S.courses.length?`<div class="course"><h3>Add a course</h3>${addForm()}</div><div class="course"><h3>Check your pace</h3><label>Exam or finish date<input type="date" id="tg" value="${esc(S.target)}" data-ch="target"></label>${pace?`<p>${pace}</p>`:''}</div>`:''}</div>`;
}
function album(){
  const m={};for(const r of S.order){const u=U(r);if(u.g)m[u.g]=u}
  return `<div class="in"><h2>Album</h2><label>Find a gemeente<input id="find" type="search" placeholder="Rotterdam" data-in="find"></label><div id="found" class="chips"></div><div>${PROV.map((p,i)=>{const gs=GEM.filter(g=>g[2]===i),d=gs.filter(g=>m[g[0]]).length;return `<details ${openProv===i?'open':''} data-p="${i}"><summary><span>${esc(p[0])}</span><span class="bar"><i style="width:${d/gs.length*100}%"></i></span><span>${d} / ${gs.length}</span></summary><div class="chips">${gs.map(g=>chip(g,m)).join('')}</div></details>`}).join('')}</div></div>`;
}
const chip=(g,m)=>m[g[0]]?`<button data-a="card" data-c="${g[0]}" class="${m[g[0]].leak?'l':''}">${esc(nm(g))}</button>`:`<span>${esc(nm(g))}</span>`;
function shares(){
  const own={};S.courses.forEach(c=>{if(c.co!=null)own[c.co]=c}); let nx=24;while(own[nx])nx--;
  return `<div class="in"><h2>Share portfolio</h2><p>${Object.keys(own).length} of 25 certificates. Each finished course earns the next one, from number 25 up to number 1.</p><div class="shares">${CO.map((x,i)=>i).reverse().map(i=>own[i]?`<button class="sh on" data-a="cert" data-i="${i}">${icon(CO[i][2])}<b>${esc(CO[i][0])}</b><span class="sm">For ${esc(own[i].name)}</span></button>`:`<div class="sh">${icon(CO[i][2])}<b>${i+1}. ${esc(CO[i][0])}</b><span class="sm">${i===nx?'Next in line':esc(CO[i][1])}</span></div>`).join('')}</div><p class="mut sm">Listed multinationals with a Dutch head office, ordered by market value in October 2026 (NXP: April 2026). For motivation only, not investment advice.</p></div>`;
}
function logbook(){
  const r=rank(),n=RANK[RANK.indexOf(r)+1],t=day();
  return `<div class="in"><h2>${r[1]}</h2><p>Your rank: ${r[2]}. ${n?`${n[0]-dry().length} more gemeenten to become ${n[1]}.`:'That is the highest rank.'}</p>
  <div class="nums"><div><b>${S.sess}</b>sessions</div><div><b>${streak()}</b>day streak</div><div><b>${S.order.length}</b>units learned</div><div><b>${S.fixed}</b>leaks fixed</div><div><b>${S.sess}</b>stroopwafels</div></div>
  <h3>Last eight weeks</h3><div class="cal" aria-hidden="true">${Array.from({length:56},(_,i)=>{const k=plus(t,i-55);return `<i class="${S.days[k]?'y':''}" title="${k}"></i>`}).join('')}</div>
  <h3>Badges</h3><div class="bd">${BADGE.map(b=>`<div class="${S.badges[b[0]]?'on':''}"><b>${b[1]}</b>${b[2]}</div>`).join('')}</div>
  <div><details><summary class="t">How the Carousel System works</summary><p>Your units join one shared queue, taking turns between courses, and form sets of five in the order you learn them. A full session has at most ten units plus fixes, about 50 minutes.</p><p><b>Fix</b> retests what you missed. <b>Recent</b> repeats the unfinished set daily. <b>Rotating</b> brings back the finished set you have not seen for longest, so gaps widen as you learn more. <b>New</b> adds one unit.</p><p>If fixes take more than ten minutes, skip the new unit. If you miss a day, carry on with the next session; never double up.</p><p>The game ends when 25 courses are complete.</p></details>
  <details><summary class="t">Save and settings</summary><p>Copy your save to move this game to another browser or device, then paste it there.</p><textarea id="sv" aria-label="Save code" spellcheck="false"></textarea><div class="row"><button class="b" data-a="copy">Copy my save</button><button class="b" data-a="load">Load pasted save</button><button class="b" data-a="sound">Bells: ${S.sound?'on':'off'}</button><button class="b d" data-a="askwipe">Start over</button></div></details></div>
  <p class="mut sm">Borders: CBS and Kadaster, 2024, via cartomap. Photos, where shown: Wikimedia Commons.</p></div>`;
}
function draw(keep){
  const v=$('#view'),y=v.scrollTop; v.innerHTML={today,courses,album,shares,logbook}[view]();
  for(const b of $$('nav button'))b.setAttribute('aria-current',b.dataset.v===view);
  v.scrollTop=keep?y:0; if(!$('#dlg').open||!sel)paint();
  if(view==='today'&&S.run){const p=S.run.steps[S.run.i].p,w=$('#wk');let a=-90*p; w.getBoundingClientRect();requestAnimationFrame(()=>w.style.transform=`rotate(${a}deg)`);prevAngle=a} else prevAngle=45;
  if(S.run?.pick&&!$('#dlg').open) show(pickHTML());
}
const go=v=>{view=v;draw();if(innerWidth<900&&scrollY>$('#side').offsetTop)$('#side').scrollIntoView();try{history.replaceState(null,'','#'+v)}catch(e){}};
const tick=()=>{const t=$('#tm');if(!t)return;const s=Math.max(0,Math.ceil((tEnd-Date.now())/1000));t.textContent=s?`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:'Time to check'};
setInterval(tick,500);
function step(){S.run.dn=S.run.dq='';S.run.i++;tEnd=Date.now()+3e5;if(S.run.i>=S.run.steps.length)finish();save();draw();if(innerWidth<900)$('#side').scrollIntoView({block:'start'})}
function finish(){
  const R=S.run; S.sess=R.s;S.days[day()]=(S.days[day()]||0)+1;R.sets.forEach(k=>S.sets[k]=R.s);
  S.last={n:R.n,ok:R.ok,miss:R.miss};S.run=null;const b=newBadges();if(b.length)toast('Badge earned: '+b.map(x=>x[1]).join(', '));bells(3);
}
const names=t=>t.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,100).map(x=>x.slice(0,120));

/* ---------- actions ---------- */
const A={
  zin(){zoom(1.7);put()},zout(){zoom(1/1.7);put()},zall:whole,next,
  mode(b){S.mode=b.dataset.m;save();draw(1)},
  start(){mark();const p=plan();if(!p.steps.length)return;S.run={s:S.sess+1,steps:p.steps,sets:p.sets,n:p.n,i:0,ok:0,miss:0};tEnd=Date.now()+3e5;undo=[];save();draw()},
  ok(){mark();const u=U(S.run.steps[S.run.i].r);u.rv=(u.rv||0)+1;if(u.leak){u.leak=false;S.fixed++}u.note='';S.run.ok++;bells(1);step()},
  miss(){mark();const u=U(S.run.steps[S.run.i].r);u.leak=true;u.note=$('#note').value.trim();S.run.miss++;step()},
  pump(){mark();const R=S.run;R.dq=$('#qq').value.trim();const c=candidates();if(!c.length){A.gem({dataset:{c:''}});return}R.pick=c;save();show(pickHTML())},
  gem(b){const R=S.run,r=R.steps[R.i].r,out=learn(r,b.dataset.c,R.dq);R.pick=null;R.ok++;step();undo=[];reveal(out,r)},
  skip(){mark();S.run.n[3]=0;S.run.steps.splice(S.run.i,1);S.run.i--;step()},
  quit(){ask('Stop this session?','Your answers so far are kept, but the session will not count as finished.','quit2','Stop session')},
  quit2(){S.run=null;undo=[];save();next()},
  undo(){if(!undo.length)return;S=JSON.parse(undo.pop());save();$('#toast').hidden=true;tEnd=Date.now()+3e5;draw(1)},
  card(b){const r=S.order.find(r=>U(r).g===b.dataset.c);sel=b.dataset.c;paint();flyTo(byCode[sel]);show(cardHTML(sel,r))},
  cert(b){show(certHTML(+b.dataset.i,S.courses.find(c=>c.co===+b.dataset.i)))},
  edit(b){const c=C(b.dataset.c);show(`<div class="in"><h2>Edit course</h2><label>Course name<input id="en" maxlength="80" value="${esc(c.name)}"></label><label>Units, one per line<textarea id="el" rows="10">${esc(c.units.map(u=>u.name).join('\n'))}</textarea></label><p class="mut sm">${complete(c)?'This course is complete, so you can rename units but not add or remove any.':`Lines keep their position. The first ${learnedIn(c)} are already learned, so keep at least that many.`}</p><p class="leak" id="ee" hidden></p><div class="row"><button class="b p" data-a="saveC" data-c="${c.id}">Save changes</button><button class="b" data-a="next">Cancel</button><button class="b d" data-a="delC" data-c="${c.id}">Delete course</button></div></div>`)},
  saveC(b){const c=C(b.dataset.c),l=names($('#el').value),k=learnedIn(c),n=$('#en').value.trim(),e=$('#ee');const bad=!n?'Give the course a name.':l.length<Math.max(1,k)?`Keep at least ${Math.max(1,k)} lines.`:complete(c)&&l.length!==k?`Keep exactly ${k} lines.`:!complete(c)&&k&&l.length===k?'Leave at least one unit still to learn, so the course can finish in a session.':S.run?.steps.some(s=>s.r[0]===c.id&&s.r[1]>=l.length)?'That unit is in the session you are running. Finish it first.':'';
    if(bad){e.textContent=bad;e.hidden=false;return}mark();c.name=n;c.units=l.map((x,i)=>({...(c.units[i]||{}),name:x}));save();next();toast('Course saved',1)},
  delC(b){mark();const id=b.dataset.c;S.order=S.order.filter(r=>r[0]!==id);S.courses=S.courses.filter(c=>c.id!==id);S.order.forEach((r,i)=>U(r).n=i+1);for(const k in S.sets)if(+k>=fullSets())delete S.sets[k];S.run=null;save();next();toast('Course deleted. Its gemeenten are under water again.',1)},
  copy(){const t=$('#sv');t.value=JSON.stringify(S);t.select();(navigator.clipboard?.writeText(t.value)||Promise.reject()).then(()=>toast('Save copied'),()=>toast('Select the text above and copy it'))},
  load(){try{const j=JSON.parse($('#sv').value);if(j.v!==1||!Array.isArray(j.courses)||!Array.isArray(j.order))throw 0;const old=S;mark();S={...fresh(),...j};try{S.order.forEach(U);draw()}catch(e){S=old;throw 0}save();toast('Save loaded',1)}catch(e){toast('That is not a Draaimolen save. Paste the whole text.')}},
  sound(){S.sound=!S.sound;save();draw(1)},
  askwipe(){ask('Start over?','All courses, gemeenten and shares will be cleared.','wipe','Clear everything')},
  wipe(){mark();const s=S.sound;S=fresh();S.sound=s;whole();save();next();go('today');toast('New game ready',1)},
  ending(){show(overHTML())},
  demo(){demo();go('today')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-v]');if(!b)return;b.dataset.v?go(b.dataset.v):A[b.dataset.a]?.(b)});
document.addEventListener('submit',e=>{if(e.target.id!=='add')return;e.preventDefault();const n=$('#cn').value.trim(),l=names($('#cl').value),k=Math.min(100,Math.max(1,Math.round(+$('#cu').value)||14));if(!n||S.courses.length>=MAXC)return;mark();S.courses.push({id:uid(),name:n,units:(l.length?l:Array.from({length:k},(_,i)=>`Unit ${i+1}`)).map(x=>({name:x}))});save();draw(1);toast(`${n} added`,1)});
document.addEventListener('change',e=>{const k=e.target.dataset.ch;if(k==='target'){S.target=e.target.value;save();draw(1)}if(k==='swap'){const c=C(e.target.value);S.run.dq=$('#qq').value;S.run.steps[S.run.i].r=[c.id,nextIn(c)];save();draw(1)}});
document.addEventListener('input',e=>{const k=e.target.dataset.in;if(k==='dn'||k==='dq'){S.run[k]=e.target.value;save()}if(k==='find'){const q=e.target.value.trim().toLowerCase(),m={};for(const r of S.order){const u=U(r);if(u.g)m[u.g]=u}const f=q?GEM.filter(g=>(nm(g)+' '+g[1]).toLowerCase().includes(q)).slice(0,20):[];$('#found').innerHTML=q?(f.map(g=>chip(g,m)).join('')||'<p>No gemeente with that name.</p>'):''}});
document.addEventListener('toggle',e=>{if(e.target.dataset?.p&&e.target.open)openProv=+e.target.dataset.p},true);

function demo(){
  S=fresh();S.demo=true;const mk=(n,u)=>S.courses.push({id:uid(),name:n,units:u.map(x=>({name:x}))}),N=(a,n)=>Array.from({length:n},(_,i)=>`${a} ${i+1}`);
  mk('Microeconomics',['Supply and demand','Elasticity','Consumer choice','Income and substitution','Production','Costs','Perfect competition','Monopoly','Price discrimination','Oligopoly','Game theory','Externalities','Public goods','Asymmetric information']);
  mk('Linear algebra',['Vectors','Linear systems','Matrix algebra','Determinants','Vector spaces','Basis and dimension','Eigenvalues','Diagonalisation','Orthogonality','Least squares']);
  mk('Dutch A1',['Greetings','Numbers and time','De and het','Food and cafés','Travel','Daily routine']); mk('Statistics',N('Chapter',12));
  const n=33;for(let s=1;s<=n;s++){const p=plan('full');S.run={s};const st=p.steps.at(-1);if(st?.p===3){const c=candidates();learn(st.r,c[Math.floor(Math.random()*c.length)])}p.steps.forEach(x=>{if(x.p<3)U(x.r).rv++});p.sets.forEach(k=>S.sets[k]=s);S.sess=s;S.days[plus(day(),s-n-1-(s<12?2:0))]=1;S.last={n:p.n,ok:9,miss:1}}
  S.run=null;S.fixed=7;for(const [c,u,t] of [[0,5,'Mixed up fixed and sunk costs'],[1,3,'Sign of the cofactors']])Object.assign(S.courses[c].units[u],{leak:true,note:t});newBadges();save();
}
buildMap(); const h=location.hash.slice(1); if(['today','courses','album','shares','logbook'].includes(h))view=h;
tEnd=Date.now()+3e5; put(); draw(); link();
}
