// Katalog statków i ich szczegóły z Wiki API i UEX. Telemetria nie jest tu wysyłana: rozpoznawanie statku odbywa się lokalnie.
import fs from 'node:fs';
import path from 'node:path';
const W='https://api.star-citizen.wiki/api/v3/vehicles', U='https://api.uexcorp.space/2.0/', DZIEN=864e5;
// Największa skrzynia widziana w grze, gdy baza podaje mniejszą (zakup gracza 23.12.2026: 6 × 32 SCU)
const SKRZYNIA={ARGO_RAFT:32};
// Skrzynia z wymiarów siatki (1 SCU = 1,25 m³ sześcian), bo gotowe pole Wiki myli 32 z 16. Siatka bywa niepełna, a UEX ma luki, więc liczy się większa wartość.
const SKR=[1,2,4,8,16,24,32],siatka=x=>{const m=x?.cargo_limits?.max_size;return m?SKR.filter(q=>q<=m.x*m.y*m.z/1.953125+.01).at(-1)||0:0};
const skrU=u=>Math.max(0,...String(u?.container_sizes||'').split(',').map(Number).filter(Boolean));
const zaloga=c=>[c.min,c.max||c.min].sort((a,b)=>a-b); // Wiki ma czasem min większe od max
const n=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const get=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(25e3)});if(!r.ok)throw Error(u+' '+r.status);return r.json()};

export function statki(dir){
  fs.mkdirSync(dir,{recursive:true});
  const F=path.join(dir,'katalog.json');let kat=null,trwa=null;
  const cache=(f,max)=>{try{const s=fs.statSync(f);if(Date.now()-s.mtimeMs<max)return JSON.parse(fs.readFileSync(f,'utf8'))}catch{}return null};
  async function pobierz(){
    const [p1,uex]=await Promise.all([get(W+'?page=1'),get(U+'vehicles')]),w=[...p1.data],last=Math.min(20,p1.meta.last_page);
    for(let i=2;i<=last;i+=3)for(const r of await Promise.all([i,i+1,i+2].filter(x=>x<=last).map(x=>get(W+'?page='+x))))w.push(...r.data);
    const m=new Map(),used=new Set();
    // kilka klas może mieć tę samą nazwę (np. egzemplarze wystawowe): zostaje najkrótsza, reszta to aliasy
    for(const x of w.sort((a,b)=>(a.class_name||'zzz').length-(b.class_name||'zzz').length)){
      const name=x.game_name||x.name,k=n(name);if(!k)continue;
      if(m.has(k)){if(x.class_name)m.get(k).alt.push(x.class_name);continue}
      const u=uex.data.find(v=>v.uuid&&v.uuid===x.uuid)||uex.data.find(v=>n(v.name_full)===k||n(v.name)===n(x.name));
      if(u)used.add(u.id);
      m.set(k,{id:x.class_name||'uex-'+(u?.id??k),cls:x.class_name||null,alt:[],ref:x.uuid||x.slug,name,uex:u?.id??null,scu:x.cargo_capacity||0,box:siatka(x),zal:x.crew?.min?[...new Set(zaloga(x.crew))].join('–'):'',lata:x.production_status?.en_EN==='flight-ready',naz:!x.is_spaceship,kr:x.name||name});
    }
    for(const u of uex.data)if(!used.has(u.id)&&!m.has(n(u.name_full)))m.set(n(u.name_full),{id:'uex-'+u.id,cls:null,alt:[],ref:null,name:u.name_full,uex:u.id,concept:!!u.is_concept});
    const out=[...m.values()].filter(x=>/^[\w-]{1,60}$/.test(x.id)).sort((a,b)=>a.name.localeCompare(b.name));
    const s=await strony(out.map(x=>[x.kr||x.name,x.name]));out.forEach((x,i)=>{x.str=s[i];delete x.kr});
    fs.writeFileSync(F,JSON.stringify(out));return out;
  }
  // Gdy Wiki albo UEX nie działa, a nie ma jeszcze własnego pliku, zostaje katalog dołączony do huba; po 10 minutach hub próbuje znowu.
  const ZAPAS=new URL('katalog-statkow.json',import.meta.url);let doKiedy=1/0;
  const katalog=()=>kat&&Date.now()<doKiedy?Promise.resolve(kat):trwa??=(async()=>{
    let k=cache(F,2*DZIEN);if(k&&!k.some(x=>x.str))k=null; // starszy plik bez adresów stron
    doKiedy=1/0;
    if(!k)try{k=await pobierz()}catch(e){k=cache(F,1/0);if(!k){try{k=kat||JSON.parse(fs.readFileSync(ZAPAS,'utf8'));doKiedy=Date.now()+6e5}catch{throw e}}}
    kat=k;
    return kat;
  })().finally(()=>{trwa=null});
  function rozpoznaj(v){
    if(!v)return null;
    const c=(v.cls||'').toLowerCase(),pas=kat||[];
    const dl=x=>Math.max(0,...[x.cls,...x.alt].filter(Boolean).map(k=>k.toLowerCase()).filter(k=>c===k||c.startsWith(k+'_')).map(k=>k.length));
    const e=pas.find(x=>[x.cls,...x.alt].some(k=>k&&k.toLowerCase()===c))||pas.find(x=>n(x.name)===n(v.name))||pas.filter(x=>dl(x)).sort((a,b)=>dl(b)-dl(a))[0];
    return e?{id:e.id,name:e.name}:/^\w{1,60}$/.test(v.cls||'')?{id:v.cls,name:v.name||v.cls}:null;
  }
  const TYPY=new Set(['Shield','PowerPlant','Cooler','QuantumDrive','JumpDrive','Radar','LifeSupportGenerator','WeaponGun','MissileLauncher','Missile','TractorBeam','WeaponMining','SalvageHead','WeaponDefensive','EMP','QuantumInterdictionGenerator']);
  function czesci(ports){
    const m=new Map(),go=ps=>{for(const p of ps||[]){
      const e=p.equipped_item;
      if(e&&TYPY.has(e.type)&&e.name&&!e.name.includes('PLACEHOLDER')){const k=[e.type,e.name,e.size].join('|'),o=m.get(k)||{type:e.type,name:e.name,size:e.size??null,grade:e.grade??null,cls:e.class??null,n:0};o.n++;m.set(k,o)}
      go(p.ports);
    }};go(ports);return [...m.values()];
  }
  const INNE={'Drake Caterpillar Pirate':'Caterpillar','Origin 85X Limited':'85X','Tumbril Nova Tank':'Nova tank','Vanduul Scythe':'Scythe'}; // statki, które Wiki opisuje pod inną nazwą
  // Adresy stron statków w Star Citizen Wiki dla listy [nazwa krótka, pełna]; po 50 tytułów w zapytaniu, bo tyle przyjmuje Wiki.
  // Gdy strony nie da się ustalić, zostaje wyszukiwarka Wiki, która przy pełnej nazwie sama otwiera stronę.
  async function strony(l){
    const S='https://starcitizen.tools/',war=l.map(([a,b])=>[...new Set([a,b,a.replace(/^MISC /,''),INNE[b]].filter(Boolean))]),wsz=[...new Set(war.flat())],ma=new Map(),pacz=[];
    for(let i=0;i<wsz.length;i+=50)pacz.push(wsz.slice(i,i+50));
    const jedna=async t=>{try{
      const q=(await get(S+'api.php?action=query&prop=info%7Cpageprops&ppprop=disambiguation&inprop=url&redirects=1&format=json&formatversion=2&titles='+encodeURIComponent(t.join('|')))).query||{};
      const p=(q.pages||[]).filter(x=>!x.missing&&!x.pageprops&&x.fullurl?.startsWith(S));
      for(const n of t){let x=n;for(const k of [q.normalized,q.redirects])x=k?.find(r=>r.from===x)?.to??x;const s=p.find(y=>y.title===x);if(s)ma.set(n,s.fullurl)}
    }catch{}};
    for(let i=0;i<pacz.length;i+=3)await Promise.all(pacz.slice(i,i+3).map(jedna));
    return war.map(w=>ma.get(w.find(n=>ma.has(n)))||S+'index.php?search='+encodeURIComponent(w[0]));
  }
  async function szczegoly(id){
    // statek rozpoznany, zanim pobrał się katalog, ma jako id samą klasę z gry
    const ka=await katalog(),e=ka.find(x=>x.id===id)||ka.find(x=>x.id===rozpoznaj({cls:id,name:''})?.id);if(!e)return null;
    const f=path.join(dir,id+'.json'),c=cache(f,DZIEN);if(c&&'str' in c&&'siatki' in c&&[...c.buy,...c.rent].every(x=>x.ter!=null))return c;
    const [w,u,r,b]=await Promise.all([e.ref?get(`${W}/${encodeURIComponent(e.ref)}`).then(j=>j.data).catch(()=>null):null,
      ...(e.uex?[get(U+'vehicles?id='+e.uex).then(j=>j.data?.find?.(x=>x.id===e.uex)),get(U+'vehicles_rentals_prices?id_vehicle='+e.uex).then(j=>j.data),get(U+'vehicles_purchases_prices?id_vehicle='+e.uex).then(j=>j.data)].map(p=>p.catch(()=>null)):[null,null,null])]);
    if(!w&&!u){const s=cache(f,1/0);if(s)return s;if(!(e.scu>0))throw Error('brak danych');
      return {id,name:e.name,man:'',role:'',size:null,scu:e.scu,box:SKRZYNIA[id]??(e.box||null),qs:null,crew:null,siatki:[],dim:null,mass:null,hull:null,shield:null,scm:null,max:null,range:null,claim:null,exp:null,expc:null,pad:null,parts:[],rent:[],buy:[],img:null,ver:null,uver:null,concept:false,str:e.str||null,wiki:null}} // tylko z katalogu; bez zapisu, żeby następnym razem pobrać całość
    const ceny=(a,k)=>(a||[]).filter(x=>x[k]>0).map(x=>({p:x[k],m:x.city_name||x.space_station_name||x.outpost_name||x.terminal_name||'',s:x.star_system_name||'',ter:x.id_terminal||0,v:x.game_version||'',t:x.date_modified*1e3})).sort((x,y)=>x.p-y.p).slice(0,4);
    const im=w?.images?.[0],str=e.str||(await strony([[w?.name||e.name,e.name]]))[0];
    const o={id,name:e.name,man:w?.manufacturer?.name||u?.company_name||'',role:w?.role||'',size:w?.size_class??null,
      scu:w?.cargo_capacity??u?.scu??null,box:SKRZYNIA[id]??(Math.max(siatka(w),skrU(u))||null),qs:w?.quantum?.quantum_speed??null,crew:w?.crew?zaloga(w.crew):u?.crew?[u.crew,u.crew]:null,
      siatki:(w?.cargo_grids||[]).map(g=>[g.width,g.length,g.height].map(x=>Math.round(x/1.25))),
      dim:w?.dimension?.length?[w.dimension.length,w.dimension.width,w.dimension.height]:u?.length?[u.length,u.width,u.height]:null,
      mass:w?.mass_total??u?.mass??null,hull:w?.health??null,shield:w?.shield?.hp??null,scm:w?.speed?.scm??null,max:w?.speed?.max??null,
      range:w?.quantum?.quantum_range??null,claim:w?.insurance?.claim_time??null,exp:w?.insurance?.expedite_time??null,expc:w?.insurance?.expedite_cost??null,
      pad:u?.pad_type||null,parts:w?czesci(w.ports):[],rent:ceny(r,'price_rent'),buy:ceny(b,'price_buy'),
      img:im?.thumbnail_url?.startsWith('https://media.starcitizen.tools/')?im.thumbnail_url:null,
      ver:w?.version?.split('-')[0]||u?.game_version||null,uver:u?.game_version||null,concept:!!u?.is_concept,str,wiki:w?.web_url?.startsWith('https://api.star-citizen.wiki/')?w.web_url:null};
    fs.writeFileSync(f,JSON.stringify(o));return o;
  }
  // wszystkie latające statki z Wiki; najniższa cena w grze z UEX, a gdy nikt jej nie zgłosił, p to null
  const FO=path.join(dir,'oferta.json');let of=null,ofT=0,ofP=null;
  const oferta=()=>of&&Date.now()-ofT<DZIEN?Promise.resolve(of):ofP??=(async()=>{
    const c=cache(FO,DZIEN);if(c?.some(x=>x.str)){ofT=fs.statSync(FO).mtimeMs;return of=c}
    try{
      const [k,v,p]=await Promise.all([katalog(),get(U+'vehicles'),get(U+'vehicles_purchases_prices_all')]),naj={};
      for(const x of p.data)if(x.price_buy>0&&!(naj[x.id_vehicle]?.price_buy<=x.price_buy))naj[x.id_vehicle]=x;
      const w=k.map(e=>{const x=v.data.find(q=>q.id===e.uex),c=naj[e.uex];if(!(c&&x&&!x.is_concept)&&!e.lata||x?.is_addon)return null;
        return {id:e.id,n:e.name,str:e.str||null,scu:e.scu||x?.scu||0,box:Math.max(SKRZYNIA[e.id]||0,e.box||0,skrU(x)),zal:e.zal||String(x?.crew||'').replace(',','–'),naz:e.naz??!!x?.is_ground_vehicle,p:c?.price_buy??null,sk:c?.terminal_name||'',ter:c?.id_terminal||0,t:c?c.date_modified*1e3:0}}).filter(Boolean);
      if(!w.length)throw Error('pusta lista');
      fs.writeFileSync(FO,JSON.stringify(w));ofT=Date.now();return of=w;
    }catch(e){const s=of||cache(FO,1/0);if(!s)throw e;ofT=Date.now()-DZIEN+6e5;return of=s} // po błędzie następna próba za 10 minut
  })().finally(()=>{ofP=null});
  return {katalog,rozpoznaj,szczegoly,oferta};
}
