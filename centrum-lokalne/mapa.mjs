// Dane zakładki „Mapa”: wszystkie układy i tunele z ARK Starmap (RSI), a miejsca dostępne teraz w grze z UEX.
// Do obu serwisów idą tylko zapytania o mapę, żadnych danych gracza. Odpowiedzi zostają na dysku.
import fs from 'node:fs';
import path from 'node:path';
const RSI='https://robertsspaceindustries.com/api/starmap/',U='https://api.uexcorp.space/2.0/',DZIEN=864e5;
export const GRA={STANTON:'Stanton',PYRO:'Pyro',NYX:'Nyx'};
// Położenie na płaszczyźnie układu w mln km (Gm), gwiazda w punkcie 0,0. UEX nie podaje współrzędnych, tylko odległości między
// parami miejsc zmierzone przez graczy w pełnych Gm. Z 1148 par odtworzono z nich układ punktów: mediana błędu 0,2 Gm (28.12.2026).
// Klucz to id orbity w UEX. Strona świata w Pyro i Nyx jest umowna, bo odległości jej nie wyznaczają.
const POZ={4:[18.7,-22.1],59:[-18.9,-2.7],116:[12.9,0],190:[22.5,37.2],240:[-1.7,7.9],241:[-9.3,-5.4],242:[9,15.2],243:[-42.6,7.6],244:[-42.3,7.6],245:[52.2,43.6],326:[16.8,-19.9],327:[20.6,-24.4],328:[-24.9,14.5],329:[28.5,5],330:[-9.7,-27.2],331:[-16.9,-2.5],332:[-7.1,-17.7],333:[-11.8,14.9],334:[11.6,0],335:[14.2,-0.1],336:[-12.6,0],337:[6.5,11.1],338:[6.5,-11.2],339:[20.2,33.6],340:[24.8,40.8],341:[-22.4,-37.1],342:[-20.3,38.2],343:[43.3,-0.4],345:[10,16.9],347:[-9,15.3],348:[11.2,-14],349:[-37.9,6.9],351:[37,-21.8],354:[50.3,42.9],355:[-48.8,-48.2],358:[54.8,44.9],360:[3.2,-28.2],361:[51.4,-5.5],362:[-8.3,-5.2],363:[-10.2,-6.1],364:[10.5,1.7],366:[-8.1,6.6],367:[-1.7,7],368:[-1.8,8.8],369:[1.4,-8.7],370:[-7.7,2.4],371:[6.1,5.3],372:[-20.8,-3.1],373:[19,2.8],374:[58.9,-34.6],375:[0,0],376:[0,0],387:[-11.7,-13.8],388:[-46.5,8.2],389:[-14.8,-40.5],390:[-3.4,42.5],391:[-22.8,64.3],392:[-2.2,-10.6],393:[7.9,13.7],394:[-65.2,24.3],395:[-32.9,38.2],396:[-23.4,-6.2],397:[19,-19.2],398:[37.3,-37.8],400:[0,0],401:[1.5,-48.1],402:[5,5],403:[-8.9,47],404:[35.6,31.9]};
const OPIS=['refinery','cargo_center','clinic','food','shops','refuel','repair','habitation','trade_terminal','loading_dock','docking_port','freight_elevator'];

// lista miejsc jednego układu w grze: każde ma rodzica, więc da się z niej ułożyć drzewo
export function zUex(d,rsi={}){
  const W={};
  for(const [kod,sys] of Object.entries(GRA)){
    const L=[],ma=new Set(),jest=x=>x.star_system_name===sys&&x.is_available_live,dod=o=>{if(!ma.has(o.id)){ma.add(o.id);L.push(o)}return o};
    const R=(rsi[kod]||[]),zR=n=>R.find(r=>[r.name,r.designation].some(x=>x&&x.toLowerCase()===String(n).toLowerCase()));
    const poz=(o,orb)=>{const p=POZ[orb];if(p){o.x=p[0];o.y=p[1]}return o};
    dod({id:kod+':gw',p:null,t:'gw',n:sys,x:0,y:0,pt:R.find(r=>r.type==='STAR')?.subtype?.name||null});
    const term={};for(const t of d.terminals)if(jest(t)){const k=t.id_outpost?'pz'+t.id_outpost:t.id_poi?'in'+t.id_poi:t.id_city?'mi'+t.id_city:t.id_space_station?'st'+t.id_space_station:null;if(k)(term[k]??=[]).push([t.type,t.name,t.id])}
    const miejsce=(x,t,id)=>{const o={id,t,n:x.name};if(x.nickname&&x.nickname!==x.name)o.s=x.nickname;
      if(x.faction_name)o.fr=x.faction_name;if(x.jurisdiction_name)o.ju=x.jurisdiction_name;
      const u=OPIS.filter(k=>x['has_'+k]);if(u.length)o.u=u;if(x.pad_types)o.pad=x.pad_types;if(x.is_armistice)o.arm=1;if(x.is_landable)o.land=1;if(x.is_decommissioned)o.nie=1;
      if(term[id]?.length)o.T=term[id];if(/^https:\/\/starcitizen\.tools\//.test(x.wiki||''))o.w=x.wiki;return o};
    for(const x of d.planets)if(jest(x)){const r=zR(x.name)||zR(x.name_origin),o=poz({id:'pl'+x.id,p:null,t:'pl',n:x.name==='MicroTech'?'microTech':x.name,pt:r?.subtype?.name||null,hab:r?.habitable?1:0},x.id);
      if(x.name_origin&&x.name_origin!==x.name)o.oz=x.name_origin;if(x.faction_name)o.fr=x.faction_name;
      // bez zmierzonych odległości: promień i kąt z ARK Starmap (gra ma skalę 1:10)
      if(o.x==null&&r?.distance>0){const a=(r.longitude||0)*Math.PI/180;o.x=r.distance*14.96*Math.cos(a);o.y=r.distance*14.96*Math.sin(a);o.pr=1}
      dod(o)}
    if(kod==='PYRO'){const p5=L.find(o=>o.n==='Pyro V'),p4=L.find(o=>o.n==='Pyro IV');if(p4&&p5){p4.p=p5.id;delete p4.x;delete p4.y}} // Pyro IV krąży wokół Pyro V
    for(const x of d.moons)if(jest(x)){const r=zR(x.name),o=dod({id:'ks'+x.id,p:'pl'+(x.id_planet||x.id_orbit),t:'ks',n:x.name,k:r?.longitude??null,d:r?.distance??null});if(x.name_origin)o.oz=x.name_origin;if(x.faction_name)o.fr=x.faction_name}
    for(const x of d.orbits)if(jest(x)){
      if(x.is_lagrange){const m=x.name.match(/^(.+) Lagrange Point (\d)$/),pl=m&&L.find(o=>o.t==='pl'&&(o.n.toLowerCase()===m[1].toLowerCase()||o.oz===m[1]));dod(poz({id:'la'+x.id,p:pl?.id||null,t:'la',n:pl?`${pl.n} L${m[2]}`:x.name,ast:x.is_asteroid?1:0},x.id))}
      else if(x.is_jump_point){const c=x.name.match(/^(\w+) Gateway/)?.[1]||'';dod(poz({id:'br'+x.id,p:null,t:'br',n:x.name.replace(/ \(.*/,''),do:c.toUpperCase(),dz:d.jump_points.some(j=>j.star_system_origin_name===sys&&j.star_system_destination_name===c)?1:0},x.id))}
    }
    for(const x of d.cities)if(jest(x))dod({...miejsce(x,'mi','mi'+x.id),p:x.id_moon?'ks'+x.id_moon:'pl'+(x.id_planet||x.id_orbit)});
    for(const x of d.space_stations)if(jest(x)){
      const o=miejsce(x,'st','st'+x.id),br=L.find(b=>b.id==='br'+x.id_orbit);
      if(br){const {id,t,n,s,...reszta}=o;Object.assign(br,reszta);br.st=id;continue}
      o.p=x.id_moon?'ks'+x.id_moon:ma.has('la'+x.id_orbit)?'la'+x.id_orbit:x.id_planet&&ma.has('pl'+x.id_planet)?'pl'+x.id_planet:null;
      if(!o.p)poz(o,x.id_orbit);dod(o)}
    for(const x of d.outposts)if(jest(x))dod({...miejsce(x,'pz','pz'+x.id),p:x.id_moon?'ks'+x.id_moon:'pl'+(x.id_planet||x.id_orbit)});
    for(const x of d.poi)if(jest(x)){const p=[x.id_moon&&'ks'+x.id_moon,x.id_orbit&&'la'+x.id_orbit,x.id_planet&&'pl'+x.id_planet,x.id_orbit&&'pl'+x.id_orbit].find(k=>k&&ma.has(k))||null;
      dod({...miejsce(x,'in','in'+x.id),p,pt:x.subtype||x.type||null})}
    // punkt L z jedną stacją i niczym więcej to po prostu ta stacja
    for(const l of L.filter(o=>o.t==='la')){const dz=L.filter(o=>o.p===l.id);if(dz.length===1&&dz[0].t==='st'){const s=dz[0];Object.assign(s,{p:l.p,x:l.x,y:l.y,lg:l.n});L.splice(L.indexOf(l),1)}}
    // pasy asteroid: promień z ARK Starmap; dla Aaron Halo ze środka pasa w grze
    const mx=Math.max(...L.filter(o=>o.x!=null).map(o=>Math.hypot(o.x,o.y)));
    for(const r of R)if(r.type==='ASTEROID_BELT'&&!R.some(q=>q.id===r.parent_id&&q.type!=='STAR')){const rr=r.name==='Aaron Halo'?20.5:(r.distance||0)*14.96;dod({id:'pa'+r.id,p:null,t:'pa',n:r.name||r.designation,...(rr>0&&rr<mx*1.3?{r:+rr.toFixed(1)}:{}),pr:1})}
    const pasy=new Set(L.filter(o=>o.t==='pa').map(o=>o.n)),X=L.filter(o=>!(o.t==='in'&&!o.p&&pasy.has(o.n))),id=new Set(X.map(o=>o.id));for(const o of X)if(o.p&&!id.has(o.p))o.p=null;
    W[kod]=X;
  }
  return W;
}
// układ, którego nie ma jeszcze w grze: tylko dane z ARK Starmap, odległości ściśnięte, żeby zmieścić wewnętrzne i zewnętrzne planety
export function zRsi(kod,q,T,poId){
  const C=q.celestial_objects,mx=Math.max(1,...C.map(o=>o.type==='SATELLITE'||o.type==='MANMADE'?0:o.distance||0)),L=[],
    TY={STAR:'gw',BLACKHOLE:'gw',PLANET:'pl',SATELLITE:'ks',MANMADE:'st',JUMPPOINT:'br',ASTEROID_BELT:'pa',ASTEROID_FIELD:'pa',POI:'in'};
  const G=new Set(C.filter(o=>o.type==='STAR'||o.type==='BLACKHOLE').map(o=>o.id));
  for(const o of C){const t=TY[o.type];if(!t)continue;
    const n=o.name||o.designation||o.code,glowny=!o.parent_id||G.has(o.parent_id),w={id:'r'+o.id,p:glowny?null:'r'+o.parent_id,t,n,pt:o.type==='BLACKHOLE'?'Black Hole':o.subtype?.name||null};
    if(o.name&&o.designation&&o.designation!==o.name)w.oz=o.designation;if(o.habitable)w.hab=1;if(o.affiliation?.[0])w.fr=o.affiliation[0].name;
    if(o.distance>0&&t!=='gw')w.au=o.distance;w.k=o.longitude??null;w.d=o.distance??null;
    if(glowny){const r=50*Math.sqrt((o.distance||0)/mx),a=(o.longitude||0)*Math.PI/180;if(t==='pa'&&o.type==='ASTEROID_BELT')w.r=r;else{w.x=r*Math.cos(a);w.y=r*Math.sin(a)}}
    if(t==='br'){const j=T.find(j=>j.entry_id===o.id||j.exit_id===o.id),c=j&&poId[(j.entry_id===o.id?j.exit:j.entry).star_system_id];if(c)w.do=c;w.dz=0}
    const op=opis(o.description);if(op&&!/^jump point$/i.test(op))w.op=op;
    L.push(w)}
  const id=new Set(L.map(o=>o.id));for(const o of L)if(o.p&&!id.has(o.p)){o.p=null}
  return L;
}
const opis=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim().slice(0,900);

export function mapy(dir){
  fs.mkdirSync(dir,{recursive:true});
  const wPam=new Map(),trwa=new Map();
  const z=(f,max)=>{try{const p=path.join(dir,f);if(Date.now()-fs.statSync(p).mtimeMs<max)return JSON.parse(fs.readFileSync(p,'utf8'))}catch{}return null};
  // świeże z dysku, potem z sieci, a gdy sieć zawiedzie, stare z dysku
  const plik=(f,max,pobierz)=>{const m=wPam.get(f);if(m&&Date.now()-m.t<Math.min(max,36e5))return Promise.resolve(m.d);if(trwa.has(f))return trwa.get(f);
    const p=(async()=>{let d=z(f,max);if(!d)try{d=await pobierz();fs.writeFileSync(path.join(dir,f),JSON.stringify(d))}catch(e){d=z(f,1/0);if(!d)throw e}wPam.set(f,{t:Date.now(),d});return d})().finally(()=>trwa.delete(f));trwa.set(f,p);return p};
  const rsi=async u=>{const r=await fetch(RSI+u,{method:'POST',signal:AbortSignal.timeout(25e3)}),j=await r.json();if(!r.ok||!j.success)throw Error('RSI');return j.data};
  const uex=async u=>{const r=await fetch(U+u,{signal:AbortSignal.timeout(25e3)}),j=await r.json();if(!r.ok||!Array.isArray(j.data))throw Error('UEX');return j.data};
  const boot=()=>plik('mapa-uklady.json',30*DZIEN,async()=>{const b=await rsi('bootup');return {S:b.systems.resultset,T:b.tunnels.resultset}});
  const szcz=s=>plik(`mapa-u${+s.id}.json`,30*DZIEN,async()=>{const q=(await rsi('star-systems/'+encodeURIComponent(s.code))).resultset[0];return {celestial_objects:q.celestial_objects.map(({id,parent_id,type,code,designation,name,distance,longitude,subtype,habitable,affiliation,description})=>({id,parent_id,type,code,designation,name,distance,longitude,subtype,habitable,affiliation,description}))}});
  const gra=()=>plik('mapa-gra.json',DZIEN,async()=>{
    const N=['planets','moons','orbits','jump_points','space_stations','outposts','cities','poi','terminals'],[b,...w]=await Promise.all([boot(),...N.map(uex)]),R={};
    await Promise.all(Object.keys(GRA).map(async k=>{const s=b.S.find(s=>s.code===k);if(s)R[k]=(await szcz(s).catch(()=>null))?.celestial_objects}));
    return zUex(Object.fromEntries(N.map((n,i)=>[n,w[i]])),R)});
  return {
    async galaktyka(){
      const b=await boot(),po=Object.fromEntries(b.S.map(s=>[s.id,s.code]));let g={},blad=false;try{g=await gra()}catch{blad=true}
      return {blad,U:g,S:b.S.map(s=>({k:s.code,n:s.name,x:s.position_x,y:s.position_y,z:s.position_z,bin:s.type==='BINARY'?1:0,wl:s.affiliation?.[0]?.name||null,kol:/^#[0-9a-f]{6}$/i.test(s.affiliation?.[0]?.color||'')?s.affiliation[0].color:null,au:+s.aggregated_size||0,lud:+s.aggregated_population||0,eko:+s.aggregated_economy||0,op:opis(s.description),gra:GRA[s.code]?1:0})),
        T:b.T.map(t=>({a:po[t.entry.star_system_id],b:po[t.exit.star_system_id],r:t.size})).filter(t=>t.a&&t.b&&t.a!==t.b)};
    },
    async uklad(k){const b=await boot(),s=b.S.find(s=>s.code===k);if(!s)return null;return {k,L:zRsi(k,await szcz(s),b.T,Object.fromEntries(b.S.map(s=>[s.id,s.code])))}},
  };
}
