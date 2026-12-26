// Drawings and reference data: tulip colours, windmill, postcards, company certificates, photos.
const TULIP = [['#e63946','#ffb3ba'],['#ff7a1a','#ffd08a'],['#a64ac9','#e3b7f2'],['#ffd23f','#fff3b0'],['#ff5d8f','#ffc2d4'],['#e8452c','#ffb199'],
  ['#ffffff','#ffd23f'],['#ff8c1a','#ffe08a'],['#e0218a','#f9b3d7'],['#ffd23f','#ff7a1a'],['#d7263d','#ffffff'],['#8e44ad','#ff9ecb']];
const PHASE = [
  {k:'fix', n:'Fix', c:'#c4182b', d:'Plug the leaks: only what you missed last time'},
  {k:'rec', n:'Recent', c:'#ffffff', d:'Earlier units from your current set of five'},
  {k:'rot', n:'Rotating', c:'#21468b', d:'The finished set you have gone longest without seeing'},
  {k:'new', n:'New', c:'#ff7f1f', d:'One new unit, one new gemeente'}];
// Listed multinationals with a Dutch head office, by market value (Oct 2026). First award is no. 25, last is no. 1.
const CO = [
  ['ASML','Veldhoven','chip','Builds the only machines that print chips with extreme ultraviolet light.','0861'],
  ['ING','Amsterdam','bank','Bank formed in 1991 when Nationale-Nederlanden merged with NMB Postbank.','0363'],
  ['Prosus','Amsterdam','screen','Technology investor, best known for its large stake in Tencent.','0363'],
  ['NXP Semiconductors','Eindhoven','chip','Chipmaker for cars and devices, spun out of Philips in 2006.','0772'],
  ['ASM International','Almere','chip','Lays down chip layers one atom thick. Its 1984 venture with Philips became ASML.','0034'],
  ['Heineken','Amsterdam','beer','Began in 1864, when Gerard Heineken bought an Amsterdam brewery.','0363'],
  ['ABN AMRO','Amsterdam','bank','Bank formed in 1991 from ABN and Amro, with roots going back to 1824.','0363'],
  ['Adyen','Amsterdam','screen','Payments platform founded in 2006. The name is Surinamese for “start over again”.','0363'],
  ['Ahold Delhaize','Zaandam','shop','Supermarkets. It started as Albert Heijn’s village shop in Oostzaan in 1887.','0479'],
  ['Universal Music Group','Hilversum','note','The world’s largest music company, listed in Amsterdam since 2021.','0402'],
  ['DSM-Firmenich','Maastricht','flask','Began as the Dutch State Mines in 1902. Now nutrition, health and scent.','0935'],
  ['Philips','Amsterdam','heart','Started with light bulbs in Eindhoven in 1891. Now health technology.','0363'],
  ['NN Group','Den Haag','umb','Insurer with a history that reaches back to 1845.','0518'],
  ['Wolters Kluwer','Alphen aan den Rijn','book','From a Groningen bookshop in 1836 to professional software and information.','0484'],
  ['BE Semiconductor','Duiven','chip','Makes the machines that attach and package finished chips.','0226'],
  ['Aegon','Schiphol','umb','Insurer formed in 1983 from the merger of AGO and Ennia.','0394'],
  ['AkzoNobel','Amsterdam','paint','Paints and coatings, with brands such as Dulux and Sikkens.','0363'],
  ['The Magnum Ice Cream Company','Amsterdam','ice','Ice cream maker split off from Unilever in December 2025.','0363'],
  ['Randstad','Diemen','people','Staffing company, founded by a student in 1960.','0384'],
  ['SBM Offshore','Amsterdam','ship','Builds and runs floating oil production ships.','0363'],
  ['IMCD','Rotterdam','flask','Distributes speciality chemicals and ingredients.','0599'],
  ['Vopak','Rotterdam','tank','Tank storage. Its roots go back to Amsterdam’s harbour in 1616.','0599'],
  ['Aalberts','Utrecht','gear','Precision engineering and piping systems, founded in 1975.','0344'],
  ['Arcadis','Amsterdam','bridge','Design and engineering. It began in 1888 as a society for reclaiming heathland.','0363'],
  ['BAM','Bunnik','crane','Builder that grew from a carpenter’s workshop opened in 1869.','0312']];
const ICON = {
  chip:'<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="19" y="19" width="10" height="10"/><path d="M18 13V6M24 13V6M30 13V6M18 42v-7M24 42v-7M30 42v-7M13 18H6M13 24H6M13 30H6M42 18h-7M42 24h-7M42 30h-7"/>',
  bank:'<path d="M5 18L24 7l19 11zM9 41h30M12 21v16M20 21v16M28 21v16M36 21v16"/>',
  screen:'<rect x="6" y="10" width="36" height="24" rx="3"/><path d="M18 41h12M24 34v7M14 27l6-6 5 4 9-9"/>',
  beer:'<path d="M12 16h20v24H12zM32 20h5a4 4 0 014 4v6a4 4 0 01-4 4h-5M18 22v12M26 22v12M11 16a5 5 0 015-7 7 7 0 0112 0 5 5 0 015 7"/>',
  shop:'<path d="M6 9h6l5 22h20l4-15H14"/><circle cx="19" cy="38" r="3"/><circle cx="34" cy="38" r="3"/>',
  note:'<path d="M18 36V11l20-4v25"/><ellipse cx="13" cy="36" rx="5" ry="4"/><ellipse cx="33" cy="32" rx="5" ry="4"/>',
  flask:'<path d="M19 6h10M21 6v13L9 40h30L27 19V6M14 31h20"/>',
  heart:'<path d="M24 41S7 30 7 18a9 9 0 0117-4 9 9 0 0117 4c0 12-17 23-17 23zM8 24h9l3-6 5 11 4-5h11"/>',
  umb:'<path d="M5 25a19 19 0 0138 0zM24 25v13a4 4 0 008 0M24 3v3"/>',
  book:'<path d="M24 12c-5-4-12-4-18-3v28c6-1 13-1 18 3 5-4 12-4 18-3V9c-6-1-13-1-18 3zM24 12v28"/>',
  paint:'<rect x="8" y="7" width="28" height="11" rx="2"/><path d="M36 12h5v11H24v6"/><rect x="21" y="29" width="6" height="13"/>',
  ice:'<path d="M14 31V16a10 10 0 0120 0v15zM22 31v11h4V31M14 22c5 4 9-3 20 1"/>',
  people:'<circle cx="17" cy="15" r="6"/><circle cx="33" cy="18" r="5"/><path d="M6 40c0-10 5-15 11-15s11 5 11 15zM29 27c8-2 13 4 13 13h-9"/>',
  ship:'<path d="M5 30h38l-5 10H10zM12 30V19h9v11M26 30V9h6v21M26 15l-7 5"/>',
  tank:'<path d="M7 16c0-7 34-7 34 0v23H7zM7 16c0 5 34 5 34 0M14 20v19M34 20v19"/>',
  gear:'<circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="13"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M11 37l4-4"/>',
  bridge:'<path d="M3 34h42M12 40V10M36 40V10M12 12c4 14 20 14 24 0M12 12L3 28M36 12l9 16M18 34V21M24 34V23M30 34V21"/>',
  crane:'<path d="M14 42V8M8 42h12M6 14h36M14 6l24 8M34 14v12M30 26h8v6h-8z"/>'};
const icon = k => `<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[k]}</svg>`;

// Windmill: four sails = Fix, Recent, Rotating, New. A finished phase gets its cloth.
function millSVG(angle, done, spin) {
  const sail = i => `<g transform="rotate(${i*90})"><path d="M0 0V-104" stroke="#5a3216" stroke-width="4"/><rect x="2" y="-102" width="20" height="82" fill="${done[i]?PHASE[i].c:'#ffffff22'}" stroke="#3d2210" stroke-width="1.6"/><path d="M12-102v82M2-88h20M2-74h20M2-61h20M2-47h20M2-34h20" stroke="#3d2210" stroke-width="1" opacity="${done[i]?.35:.9}"/></g>`;
  const tul = Array.from({length:44},(_,i)=>{const x=i*11+3,c=['#e63946','#ffd23f','#ff5d8f','#ff7f1f'][i%4];return `<path d="M${x} 299v-13" stroke="#2f7a37" stroke-width="2"/><path d="M${x-4} 279q1 9 4 9t4-9l-2.500 3-1.500-4-1.500 4z" fill="${c}"/>`}).join('');
  return `<svg class="scene" viewBox="0 0 480 300" role="img" aria-label="Windmill with four sails"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbdf5"/><stop offset="1" stop-color="#e2f4ff"/></linearGradient><linearGradient id="th" x1="0" x2="1"><stop offset="0" stop-color="#a77c4b"/><stop offset=".5" stop-color="#8a6239"/><stop offset="1" stop-color="#5f4125"/></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa7e6"/><stop offset="1" stop-color="#1f5fb5"/></linearGradient></defs>
  <rect width="480" height="300" fill="url(#sk)"/><circle cx="82" cy="58" r="24" fill="#fff1b8"/>
  <g fill="#fff"><path d="M330 62q6-20 26-15 12-17 31-3 22-3 22 18z"/><path d="M40 118q5-14 19-10 9-12 22-2 16-2 16 12z" opacity=".85"/></g>
  <path d="M0 212h480v20H0z" fill="#8cc58a"/><g fill="#6faa75"><path d="M20 213l8-22 8 22zM400 213v-13h22v13zM408 200l3-20 3 20zM62 213q8-20 16 0zM86 213q8-15 16 0zM446 213q9-19 18 0z"/></g>
  <path d="M0 226h480v40H0z" fill="url(#wt)"/><path d="M30 240h50M120 252h40M330 238h60M400 253h44" stroke="#fff" stroke-width="2" opacity=".5"/>
  <path d="M0 262q240-34 480 0v38H0z" fill="#3b8a42"/><path d="M0 262q240-34 480 0" fill="none" stroke="#8ed06f" stroke-width="3"/>
  <path d="M192 252l9-38h78l9 38z" fill="#b5532f"/><path d="M250 214h29l9 38h-30z" fill="#8c3a1e"/><path d="M201 214l17-92h44l17 92z" fill="url(#th)"/><rect x="190" y="209" width="100" height="6" fill="#fff"/><path d="M192 209v-10h96v10M212 199v10M240 199v10M268 199v10" fill="none" stroke="#fff" stroke-width="1.6"/>
  <rect x="230" y="226" width="20" height="25" fill="#1f5e3c" stroke="#fff" stroke-width="2"/><rect x="232" y="158" width="15" height="18" fill="#dff2ff" stroke="#fff" stroke-width="2.500"/>
  <path d="M212 124q4-30 28-31 24 1 28 31z" fill="#5f4125"/><path d="M212 124h56v5h-56z" fill="#fff"/>
  <g transform="translate(240 113)"><g class="wk${spin?' spin':''}" id="wk" style="transform:rotate(${angle}deg)">${[0,1,2,3].map(sail).join('')}<circle r="6" fill="#ffd23f" stroke="#3d2210" stroke-width="2"/></g></g>${tul}</svg>`;
}

const setOf = s => new Set(s.split('|'));
const COAST = setOf('Texel|Vlieland|Terschelling|Ameland|Schiermonnikoog|Den Helder|Schagen|Bergen (NH.)|Castricum|Heemskerk|Beverwijk|Velsen|Bloemendaal|Zandvoort|Noordwijk|Katwijk|Wassenaar|Westland|Voorne aan Zee|Goeree-Overflakkee|Schouwen-Duiveland|Noord-Beveland|Veere|Vlissingen|Sluis|Het Hogeland');
const CITY = setOf("Amsterdam|Rotterdam|'s-Gravenhage|Utrecht|Eindhoven|Groningen|Tilburg|Almere|Breda|Nijmegen|Arnhem|Haarlem|Enschede|'s-Hertogenbosch|Amersfoort|Zaanstad|Zwolle|Leiden|Leeuwarden|Maastricht|Dordrecht|Ede|Alkmaar|Delft|Deventer|Gouda|Middelburg (Z.)|Schiedam|Vlaardingen|Hoorn|Enkhuizen|Zutphen|Assen|Hengelo (O.)|Venlo|Helmond|Roermond|Bergen op Zoom|Roosendaal|Gorinchem|Kampen|Harlingen|Amstelveen|Zoetermeer|Den Bosch|Doesburg|Hattem|Culemborg|Weert|Purmerend|Nieuwegein|Capelle aan den IJssel");
const HILL = setOf('Vaals|Gulpen-Wittem|Valkenburg aan de Geul|Eijsden-Margraten|Simpelveld|Voerendaal|Meerssen|Heerlen|Kerkrade|Landgraaf|Brunssum|Beekdaelen|Beek (L.)|Stein (L.)|Berg en Dal');
const WOOD = setOf('Apeldoorn|Epe|Ermelo|Nunspeet|Putten|Heerde|Renkum|Rheden|Rozendaal|Barneveld|Utrechtse Heuvelrug|Zeist|Baarn|Soest|De Bilt|Leusden|Woudenberg|Hilversum|Laren (NH.)|Blaricum|Westerveld|Midden-Drenthe|Aa en Hunze|Borger-Odoorn|Ommen|Hellendoorn|Bergen (L.)|Gennep|Roerdalen|Winterswijk|Oisterwijk|Loon op Zand|Heeze-Leende|Bergeijk|Woensdrecht|Hilvarenbeek|Elburg|Oldebroek|Harderwijk|Weststellingwerf|Ooststellingwerf');
const LAKE = setOf('De Fryske Marren|Súdwest-Fryslân|Smallingerland|Wijdemeren|Stichtse Vecht|De Ronde Venen|Kaag en Braassem|Nieuwkoop|Aalsmeer|Steenwijkerland|Lelystad|Urk|Medemblik|Edam-Volendam|Waterland|Hollands Kroon|Huizen|Gooise Meren|Bunschoten|Zeewolde|Dronten|Reimerswaal|Tholen|Kapelle|Goes|Borsele|Terneuzen|Hulst|Teylingen|Moerdijk|Altena|Drimmelen|Maasgouw|Zwartewaterland|Heerenveen|Tytsjerksteradiel|Leidschendam-Voorburg|Wormerland|Landsmeer|Drechterland|Stede Broec');
const kindOf = n => COAST.has(n)?'coast':CITY.has(n)?'city':HILL.has(n)?'hill':WOOD.has(n)?'wood':LAKE.has(n)?'lake':'polder';
function sceneSVG(g) {
  let s = +g[0]*7919 % 233280; const r = (a=1,b=0)=>{s=(s*9301+49297)%233280;return b+(a-b)*s/233280};
  const [t1,t2] = TULIP[g[2]], sky = [['#5db4f2','#e6f6ff'],['#ff9e6b','#ffe9b8'],['#7f8fe8','#ffd1dc'],['#3f9fe0','#fff3cf']][Math.floor(r(4))], id='s'+g[0];
  const kind = kindOf(g[1]); let o='';
  const cloud=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 0q6-20 26-15 12-17 31-3 22-3 22 18z" fill="#fff" opacity=".9"/>`;
  const mill=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 0l8-78h28l8 78z" fill="#7a5532"/><path d="M4 0V-78h10l8 78z" fill="#573a20"/><path d="M-16-78q3-20 16-20t16 20z" fill="#4a3018"/><rect x="-6" y="-20" width="12" height="20" fill="#1f5e3c"/><g transform="translate(0 -84) rotate(${r(80,10)})" stroke="#3d2210" stroke-width="2.500">${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0 0V-70"/><rect x="1" y="-68" width="13" height="54" fill="#fff" fill-opacity=".8" stroke-width="1.500"/></g>`).join('')}</g></g>`;
  const boat=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-34 0h68l-10 14h-48z" fill="#5b2f17"/><path d="M-2-4V-84" stroke="#3d2210" stroke-width="3"/><path d="M2-82q36 34 30 76H2z" fill="${c}"/><path d="M-6-70q-22 32-24 62h24z" fill="#fff"/></g>`;
  const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-3 0h6v-22h-6z" fill="#5b3a1e"/><path d="M0-86l24 40H12l16 28h-56l16-28h-12z" fill="#24633a"/><path d="M0-86l24 40H12l16 28H0z" fill="#174a2a"/></g>`;
  const field=(y)=>Array.from({length:11},(_,i)=>{const a=-300+i*112;return `<path d="M${320+(a-240)*.12} ${y}L${a} 400h112L${320+(a-128)*.12} ${y}z" fill="${[t1,'#4c9a3f',t2,'#3b8a42'][i%4]}"/>`}).join('');
  if(kind==='polder') o=`<path d="M0 246h640v154H0z" fill="#5fae57"/><path d="M0 248h640v-8q-60-16-110-4-70-14-130 2-90-18-170 0-120-16-230 2z" fill="#7dbb86"/>${field(250)}${r()>.35?mill(r(520,120),256,r(1.35,1)):`<g transform="translate(${r(480,140)} 254)"><path d="M-60 0v-34h84V0z" fill="#b5532f"/><path d="M-66-34L-18-68 30-34z" fill="#7d3218"/><path d="M34 0v-80h26V0z" fill="#c46a45"/><path d="M32-80l15-52 15 52z" fill="#3d4d63"/></g>`}`;
  if(kind==='coast') o=`<path d="M0 210h640v90H0z" fill="#2f7fcc"/><path d="M20 232h90M200 246h120M430 228h80" stroke="#fff" stroke-width="3" opacity=".6"/>${boat(r(260,90),226,.6,t1)}<path d="M0 330q160-70 330-30t310-50v150H0z" fill="#f3d99a"/><path d="M330 300q170 30 310-50v150H420z" fill="#dcb96c"/><g transform="translate(${r(540,430)} 296)"><path d="M-20 0l6-130h28l6 130z" fill="#fff"/><path d="M-18.500-32l1.500-32h34l1.500 32zM-15.500-96l1.500-34h28l1.500 34z" fill="${t1==='#ffffff'?'#c4182b':t1}"/><path d="M-16-130h32v-20h-32z" fill="#ffe98a"/><path d="M-20-150h40L0-168z" fill="#2b3a55"/></g><path d="M40 352l8-30 6 30M70 346l8-34 8 34M590 300l7-28 7 28" stroke="#6d8b3a" stroke-width="4" fill="none"/>`;
  if(kind==='city'){ let x=-8; const H=[]; while(x<650){const w=r(66,46),h=r(170,105),c=['#8c3a1e','#c46a45','#3d4d63','#e6d3b1','#5b2f17','#b5532f','#2f5d50'][Math.floor(r(7))],y=286-h,m=x+w/2,k=Math.floor(r(3));
      const top=k===0?`<path d="M${x} ${y}h6v-12h8v-12h8v-12h${w-44}v12h8v12h8v12h6z" fill="${c}"/>`:k===1?`<path d="M${x} ${y}q${w*.32} -4 ${w*.3} -30h${w*.4}q-2 26 ${w*.3} 30z" fill="${c}"/>`:`<path d="M${x-2} ${y}L${m} ${y-32} ${x+w+2} ${y}z" fill="#4a2a18"/>`;
      let win='';for(let yy=y+12;yy<250;yy+=30)for(const q of [.2,.58])win+=`<rect x="${x+w*q}" y="${yy}" width="${w*.23}" height="18" fill="${r()>.3?'#dff2ff':'#ffe08a'}" stroke="#fff" stroke-width="2"/>`;
      H.push(`${top}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x+w-7}" y="${y}" width="7" height="${h}" fill="#000" opacity=".18"/>${win}<rect x="${m-6}" y="262" width="12" height="24" fill="${t1}"/>`);x+=w+1}
    o=`${H.join('')}<path d="M0 286h640v12H0z" fill="#c9c2b6"/><path d="M0 298h640v102H0z" fill="#1f5b86"/><path d="M40 318h80M210 332h110M420 314h90M120 360h140M400 366h150" stroke="#9fd4f5" stroke-width="4" opacity=".6"/>${boat(r(470,170),338,.75,t1)}`}
  if(kind==='hill') o=`<path d="M0 250q160-90 330-20t310-40v210H0z" fill="#8cc58a"/><path d="M0 300q200-80 380-10t260-30v140H0z" fill="#5fae57"/>${Array.from({length:9},(_,i)=>`<path d="M${20+i*36} ${392-i*3}q10-50 ${40+i*4}-${84-i*3}" stroke="#2f7a37" stroke-width="7" stroke-dasharray="5 6" fill="none"/>`).join('')}<g transform="translate(${r(500,400)} 284)"><rect x="-46" y="-48" width="92" height="50" fill="#fff"/><path d="M-46-48h92M-46-23h92M-46-48v50M-15-48v50M15-48v50M46-48v50M-46-23l31-25M46-23L15-48" stroke="#3d2210" stroke-width="5"/><path d="M-56-46L0-92 56-46z" fill="#8c3a1e"/></g>`;
  if(kind==='wood') o=`<path d="M0 236h640v164H0z" fill="#8a5aa8"/><path d="M0 262q200-34 640 0v138H0z" fill="#a86fc0"/><path d="M0 330q300-44 640 6v64H0z" fill="#7b4a99"/><path d="M280 400q30-70 20-140h14q30 70 90 140z" fill="#e8cf9a"/>${Array.from({length:12},(_,i)=>tree(i<6?20+i*38:420+(i-6)*42,250+r(26),r(1.25,.7))).join('')}`;
  if(kind==='lake') o=`<path d="M0 220h640v180H0z" fill="#3a8ad6"/><path d="M0 222h640v-10q-120-14-220-2-160-12-420 2z" fill="#5fae57"/>${mill(r(560,470),216,.5)}<path d="M40 262h110M250 284h140M470 258h90M60 340h150M380 350h160" stroke="#fff" stroke-width="4" opacity=".5"/>${boat(190,262,.8,t2)}${boat(r(450,330),318,1.35,t1)}<path d="M0 400q20-60 90-66 30 30 40 66z" fill="#3b8a42"/><path d="M24 370v-60M44 356v-64M66 350v-54" stroke="#6b4a1c" stroke-width="4"/><path d="M24 316v-22M44 298v-22M66 302v-20" stroke="#4a2a10" stroke-width="9" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".62" stop-color="${sky[1]}"/></linearGradient></defs><rect width="640" height="400" fill="url(#${id})"/><circle cx="${r(420,120)}" cy="${r(110,60)}" r="32" fill="#fff4c2"/>${cloud(r(220,40),r(110,60),1.3)}${cloud(r(420,280),r(150,80),1)}${o}</svg>`;
}
const shapeSVG = (g, fill) => {const [a,b,c,d]=g[6],p=Math.max(c-a,d-b)*.1;return `<svg viewBox="${a-p} ${b-p} ${c-a+2*p} ${d-b+2*p}" aria-hidden="true"><path d="${g[7]}" fill="${fill||`url(#t${g[2]})`}" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`};
const guilloche = n => {let d='';for(let k=0;k<7;k++){for(let i=0;i<=120;i++){const t=i/120*Math.PI*2,R=170+34*Math.sin((7+n%6)*t+k*.45);d+=(i?'L':'M')+(300+R*1.55*Math.cos(t)).toFixed(1)+' '+(200+R*Math.sin(t)).toFixed(1)}}return `<svg class="gu" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#a8741a"/></svg>`};

// Real photos come live from Wikimedia Commons (via Wikidata) when the page is hosted where outside images are allowed.
// Wikidata has a map or nothing for these gemeenten, so a photo was chosen by hand.
const PHOTO_FIX = {
  '0308':'Het kasteel op het landgoed Groeneveld te Baarn. Links oragerie.JPG', '0748':'Bergen op zoom 001.jpg', '0736':'Vinkeveen.JPG',
  '0160':'Voormalig hoofdkantoor van de Dedemsvaartsche Stoomtramweg-Maatschappij in Dedemsvaart.jpg', '0797':'Heusden Panorama 5.JPG',
  '0678':'Kapelle (Zeeland, NL) huizen op kerkplein.JPG', '1982':'Sint-Martinuskerk in Cuijk, NL (DSCF7746).jpg', '1895':'Winschoten Burgemeester Schönfeldplein.jpg'};
const Photo = {
  wait:null, off:false,
  url:(f,px)=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width='+px, // Commons sizes: 960, 1280, 1920, 3840
  load(){ if(this.off||window.claude) return Promise.resolve({}); return this.wait ??= (async()=>{
    try{const c=JSON.parse(localStorage.getItem('draaimolen-photos')||'null'); if(c) return {...c,...PHOTO_FIX}}catch(e){}
    try{
      const q='SELECT ?c (SAMPLE(?i) AS ?f) WHERE { ?g wdt:P382 ?c; wdt:P18 ?i } GROUP BY ?c';
      const j=await (await fetch('https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(q))).json(), m={};
      for(const b of j.results.bindings) m[b.c.value.replace(/\D/g,'').padStart(4,'0')]=decodeURIComponent(b.f.value.split('FilePath/')[1]);
      if(Object.keys(m).length>100) try{localStorage.setItem('draaimolen-photos',JSON.stringify(m))}catch(e){}
      return {...m,...PHOTO_FIX};
    }catch(e){ this.wait=null; return {...PHOTO_FIX} } })() },
  async show(g, card, credit){
    if(window.claude) return; // claude.ai blocks outside images: the drawn postcard stays
    const f=(await this.load())[g[0]]; if(!f||!card.isConnected) return;
    const name=g[1].replace(/ \([A-Z]+\.\)$/,''), a=document.createElement('a'); a.href='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(f); a.target='_blank'; a.rel='noopener'; a.textContent='Photo: Wikimedia Commons';
    const im=new Image(), b=document.createElement('button'); b.className='pb'; b.setAttribute('aria-label','Open the photo of '+name+' to zoom'); im.alt='Photo of '+name;
    b.append(im); b.insertAdjacentHTML('beforeend','<span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.500"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>Zoom</span>');
    b.onclick=()=>Viewer.open(im,px=>this.url(f,px),name,a);
    im.onload=()=>{ if(!card.isConnected) return; card.insertBefore(b,card.querySelector('.gr')); card.classList.add('ph'); credit.replaceChildren(a) };
    im.src=this.url(f,1280);
    try{const j=await (await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles='+encodeURIComponent('File:'+f))).json();
      const e=Object.values(j.query.pages)[0].imageinfo[0].extmetadata, who=new DOMParser().parseFromString(e.Artist?.value||'','text/html').body.textContent.trim().slice(0,60);
      a.textContent='Photo: '+[who||'Wikimedia Commons',e.LicenseShortName?.value].filter(Boolean).join(', ')}catch(e){}
  }};
