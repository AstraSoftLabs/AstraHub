// Czyta Game.log i jego kopie z tej samej wersji gry: statki, handel, zakupy, wynajmy, zlecenia i zdarzenia.
// Format logu nie jest oficjalny. Gdy CIG go zmieni, odpowiednie dane po prostu przestaną się pojawiać.
// Tylko odczyt. Nic z logu nie jest wysyłane.
import fs from 'node:fs';
import path from 'node:path';

const KLASA=/\b((?:AEGS|ANVL|ARGO|BANU|CNOU|CRUS|DRAK|ESPR|GAMA|GLSN|GREY|GRIN|KRIG|MISC|MRAI|ORIG|RSI|TMBL|VNCL|XIAN|XNAA)_\w+?)_(\d{9,})\b/g;
const wersja=t=>t.match(/Branch: *sc-alpha-(\d+\.\d+)/)?.[1]??null;

export function nowyOdczyt(){return {liczba:null,loty:[],lot:null,cele:new Map(),skokiZn:[],klasy:new Map(),wywolane:new Map(),prowadzone:new Map(),kanaly:new Map(),ja:'',ruchy:[],zniszczone:[],gid:'',misje:new Map(),zd:[],stroj:new Map(),czas:0,sesje:0,od:0,do:0,skoki:0,zgl:0,dolaczyl:0,mie:null,kiosk:null,skrz:null,cargo:null,poRuchu:0}}
// Wywoływane na początku każdego pliku: jeden plik to jedno uruchomienie gry.
export function nowyPlik(o){o.lot=null;o.czas+=o.do-o.od;o.od=o.do=0;o.dolaczyl=0;o.mie=null;o.sesje++}
const pole=(l,k)=>l.match(new RegExp('\\b'+k+'\\[([^\\]]*)\\]'))?.[1];
const ZDARZENIA=[[/^Crime Committed: *(.+?):? *$/,'Przestępstwo'],[/^Fined (\d+) UEC/,'Grzywna'],[/^Vehicle Impounded: *(.+?):? *$/,'Zajęty pojazd'],[/^Received Blueprint: *(.+?):? *$/,'Nowy plan'],[/^Incapacitated/,'Powalenie']];
function powiadomienie(o,t,x,mid){
  let m;
  if((m=x.match(/^Contract Accepted: *(.+?):? *$/))&&mid){const z=misja(o,mid,t);z.x=m[1];z.t=z.t0=t;return}
  if((m=x.match(/^New Objective: *(.+?):? *$/))&&mid){const z=misja(o,mid,t);if(z.cele.length<12&&!z.cele.includes(m[1]))z.cele.push(m[1]);return}
  if((m=x.match(/^You have joined channel '(.+) : ([^']+)'/))){o.kanaly.set(m[1],{kto:m[2],t});return}
  for(const [r,n] of ZDARZENIA)if((m=x.match(r))){
    o.zd.push({t,n,x:m[1]||'',mid});
    if(n==='Grzywna')o.ruchy.push({id:'g'+t,t,typ:'fine',kw:+m[1]});
    return;
  }
}
function misja(o,id,t){if(!o.misje.has(id))o.misje.set(id,{id,x:'',firma:'',cele:[],st:'',t,wid:t});const z=o.misje.get(id);z.wid=Math.max(z.wid,t);return z}
function ruch(o,t,l){
  const m=l.match(/Sending SShop(CommodityBuy|CommoditySell|Buy|Rental)Request/);if(!m)return;
  const typ={CommodityBuy:'buy',CommoditySell:'sell',Buy:'item',Rental:'rent'}[m[1]],sklep=pole(l,'shopName')||'',e={id:typ+t+'-'+o.ruchy.length,t,typ,sklep};
  if(typ==='buy'||typ==='sell'){
    const q=pole(l,'quantity')||'';let s=0;
    for(const [,b,n] of l.matchAll(/boxSize\[([\d.]+)\] \| unitAmount\[([\d.]+)\]/g))s+=b*n;
    // liczy się pole quantity: 23.12.2026 sprzedaż 160 SCU miała na liście tylko 4 z 5 skrzyń po 32
    e.kw=+(pole(l,'price')??pole(l,'amount'));e.q=(/cSCU/.test(q)?parseFloat(q)/100:parseFloat(q))||s;e.guid=pole(l,'resourceGUID')||'';e.mie=o.mie;e.auto=pole(l,'autoLoading')==='1';
    e.sk=[...l.matchAll(/boxSize\[([\d.]+)\] \| unitAmount\[([\d.]+)\]/g)].map(m=>[+m[1],+m[2]]);
    if(s&&e.q>s){const x=e.sk.at(-1),n=Math.round((e.q-s)/x[0]);if(n>0)x[1]+=n}
    if(!(e.kw>0&&e.q>0))return;
  }else{
    e.n=pole(l,'itemName')||'';e.ile=+(pole(l,'quantity')??1)||1;e.kw=+pole(l,'client_price')*(typ==='item'?e.ile:1);
    if(!(e.kw>=0))return;
  }
  o.ruchy.push(e);
}
const PLANETY=['HUR','CRU','ARC','MIC'];
const PORT=/^(Armor_\w+|backpack|wep_\w+|utility_attach_\d|medPen_attach_\d|oxyPen_attach_\d)$/;
// Telemetria w skoku często nie podaje celu. Log podaje start, numer celu i szacowane paliwo (proporcjonalne do odległości).
// Numer dostaje nazwę, gdy następny skok zaczyna się tam, gdzie skończył się poprzedni. Bez wpisu o dolocie nazwa jest mniej pewna.
function skok(o,t,l){
  let m;const p=o.lot;
  if((m=l.match(/\| ([A-Z]{3,4}_\w+?)_\d{9,}\[.*Projected Start Location is (.+?) for route to destination (\d+)/))){
    if(p&&p.od!==m[2]&&(p.kon||!o.cele.has(p.id))){o.cele.set(p.id,m[2]);if(p.kon&&p.est)o.skokiZn.push({cls:p.cls,od:p.od,do:m[2],est:p.est})}
    o.lot={t,cls:m[1],od:m[2],id:m[3],est:null,kon:false};
  }else if(p&&(m=l.match(/calculated route to (\d+) fuel estimate ([\d.]+)/))&&m[1]===p.id)p.est=+m[2];
  else if(p&&l.includes('has arrived at final destination'))p.kon=true;
}
// obecny skok: skąd, dokąd (gdy znany), paliwo i do 20 wcześniejszych lotów tym statkiem jako miarka odległości
export const lotZLogu=o=>{const p=o.lot;return !p||p.kon||Date.now()-p.t>36e5?null:{t:p.t,od:p.od,cel:o.cele.get(p.id)||null,est:p.est,w:o.skokiZn.filter(x=>x.cls===p.cls).slice(-20).map(x=>[x.od,x.do,x.est])}};
export function czytajLinie(o,l){
  const t=l[0]==='<'?Date.parse(l.slice(1,25))||0:0;let m;
  if(!t)return;
  if(!o.od)o.od=t;o.do=Math.max(o.do,t);
  // skoki kwantowe: który statek i kiedy ruszał (cel wybrany) albo doleciał; z tego wynika, czym gracz woził ładunek
  if((m=l.match(/<(Player Selected Quantum Target - Local|Quantum Drive Arrived - Arrived at Final Destination)>.*?\| ([A-Z]{4}_\w+?)_\d{9,}\[/)))o.loty.push({t,cls:m[2],od:m[1][0]==='P'});
  if(l.includes('[QuantumTravel]'))skok(o,t,l);
  if(l.includes('<SHUDEvent_OnNotification>')){
    // część powiadomień jest łamana na kilka linii, dlatego zamykający cudzysłów jest opcjonalny
    if((m=l.match(/Added notification "(.*?)(?:" \[\d+\]|\s*$)/)))powiadomienie(o,t,m[1].trim(),l.match(/MissionId: \[([0-9a-f-]{36})\]/)?.[1]?.replace(/^0{8}-.*/,''));
    return;
  }
  if(l.includes('LoadShopInventoryData')&&(m=pole(l,'commodityName'))){ // otwarty kiosk: jedna linia na każdy towar w sprzedaży
    const s=pole(l,'shopId')||'',n=m.replace(/^ResourceType\./,'').replace(/([a-z])([A-Z])/g,'$1 $2');
    if(!o.kiosk||o.kiosk.s!==s||t-o.kiosk.t>1500)o.kiosk={t,s,tow:[]};o.kiosk.t=Math.max(t,o.kiosk.t);if(!o.kiosk.tow.includes(n))o.kiosk.tow.push(n);return;
  }
  // skrzynie na wybranym statku: zapytanie o statek, po jednej linii na towar (bez nazwy), na końcu numer tego samego statku
  if(l.includes('Sending VehicleCargoDataRequest')){o.skrz={poj:pole(l,'vehicleEntityId'),q:[],sk:[]};return}
  if(l.includes('AddPlayerCommodityItem>')){let s=0;const sk=[];for(const [,b,n] of l.matchAll(/boxSize\[([\d.]+)\] \| unitAmount\[([\d.]+)\]/g)){s+=b*n;sk.push([+b,+n])}if(s&&o.skrz){o.skrz.q.push(s);o.skrz.sk.push(sk)}return}
  if(l.includes('Selecting location with item(s)')){if(o.skrz?.poj&&pole(l,'LocationId')===o.skrz.poj)o.cargo={t,q:o.skrz.q,sk:o.skrz.sk,n:++o.poRuchu,poj:o.skrz.poj};o.skrz=null;return}
  if(l.includes('Sending SShopCommodity'))o.poRuchu=0; // pierwsza lista po transakcji bywa jeszcze stara
  if(l.includes('Sending SShop'))return ruch(o,t,l);
  if((l.includes('CommodityTransactionResponse> Commodity Transaction Response Error')||l.includes('ShopFlowResponse'))&&(m=pole(l,'result'))&&m!=='Success'){
    const tow=l.includes('CommodityTransaction'),cz=m==='WaitingForPendingResult';if(cz&&!tow)return;
    // kiosk nie przyjął kliknięcia, bo czekał na poprzednie: zakup liczy się dopiero, gdy potwierdzi go zmiana salda
    const typ=pole(l,'type'),e=o.ruchy.findLast(e=>t-e.t<2e4&&!e.blad&&(tow?e.typ===(typ==='Buying'?'buy':typ==='Selling'?'sell':e.typ==='buy'?'buy':'sell'):e.typ==='item'||e.typ==='rent'));if(e)e[cz?'czeka':'blad']=m;return;
  }
  if((m=l.match(/missionId \[([0-9a-f-]{36})\], generator name \[(\w+)\](?:, contract \[[^\]]*\], contractDefinitionId\[([0-9a-f-]{36})\])?/))){const z=misja(o,m[1],t);z.firma=m[2];if(m[3])z.d=m[3];return}
  if((m=l.match(/<MissionEnded>.*mission_id ([0-9a-f-]{36}) - mission_state MISSION_STATE_(\w+)/))||(m=l.match(/<EndMission>.*MissionId\[([0-9a-f-]{36})\].*CompletionType\[(\w+)\]/))){
    const z=misja(o,m[1],t);if(!z.st){z.st={COMPLETED:'ok',Complete:'ok',FAILED:'zle',Fail:'zle'}[m[2]]||'porzucone';z.kon=t;if(z.st==='ok')o.ruchy.push({id:'m'+m[1],t,typ:'job',z})}return;
  }
  if(l.includes('<AttachmentReceived>')&&(m=l.match(/Attachment\[[^,\]]+, ([^,]+),.*Port\[([^\]]+)\]/))){
    if(m[2]==='Body_ItemPort')o.stroj.clear();else if(PORT.test(m[2]))o.stroj.set(m[2],m[1]);return;
  }
  if((m=l.match(/<AccountLoginCharacterStatus_Character>.* name (\S+) - state STATE_CURRENT/))){o.ja=m[1];o.gid=l.match(/ geid (\d+)/)?.[1]||o.gid;return}
  // własny statek zniszczony całkowicie (poziom 2; przy poziomie 1 wrak z towarem jeszcze jest)
  if((m=l.match(/<Vehicle Destroyed> Vehicle '[^']*' \[(\d+)\] class '(\w+)' \(owner player \[(\d+)\].*?-> \[2\]/))){if(o.gid&&m[3]===o.gid&&!o.zniszczone.some(x=>x.poj===m[1]))o.zniszczone.push({t,cls:m[2],poj:m[1]});return}
  if(l.includes('<Join PU>')){o.dolaczyl=t;return}
  // stacja: wejście w strefę punktu Lagrange'a albo otwarty ekwipunek stacji; odlot i nowy skok kasują miejsce
  if((m=l.match(/OnPhysicsPostStep.*grid \(OOC_Stanton([1-4])_L(\d)\)/))){o.mie=`${PLANETY[m[1]-1]}-L${m[2]}`;return}
  if((m=l.match(/<RequestLocationInventory>.*Location\[RR_(HUR|CRU|ARC|MIC)_L(\d)\]/))){o.mie=`${m[1]}-L${m[2]}`;return}
  if(o.mie&&(m=l.match(/OnOwnerRemoved.*OOC_Stanton([1-4])_L(\d)/))&&o.mie===`${PLANETY[m[1]-1]}-L${m[2]}`){o.mie=null;return}
  if(l.includes('Quantum Drive has arrived at final destination')){o.skoki++;o.mie=null;return}
  if((m=l.match(/<Claim request sent>.*Expedited: (\d)/))){o.zgl++;if(m[1]==='1')o.ruchy.push({id:'c'+t,t,typ:'claim'});return}
  if(l.includes('Retrieved ')&&(m=l.match(/Retrieved (\d+) entitlements out of \d+ vehicules/))&&+m[1]>0&&t>=(o.liczba?.t??0))o.liczba={n:+m[1],t};
  if((m=l.match(/SetVehicleSpaw\w* - VehicleEntityId: \[(\d+)\]/)))o.wywolane.set(m[1],Math.max(t,o.wywolane.get(m[1])??0));
  for(const [,k,id] of l.matchAll(KLASA))if(!o.klasy.has(id))o.klasy.set(id,k);
  if((m=l.match(/Local client node \[\d+\] \w+ control token for '\w+?_(\d{9,})'/)))o.prowadzone.set(m[1],Math.max(t,o.prowadzone.get(m[1])??0));
}
// ---------- czytelne nazwy z nazw technicznych
const MARKI={grin:'Greycat',clda:'Clark Defense',rsi:'RSI',vgl:'Virgil',cds:'CDS',volt:'VOLT',klwe:'Klaus & Werner',behr:'Behring',gmni:'Gemini',crlf:'CureLife'};
const SLOWA=[['magazine|_mag\\b|_mag_','magazynek'],['helmet','hełm'],['undersuit','kombinezon'],['backpack','plecak'],['armor_\\w*arms|_arms_','ochrona rąk'],['_legs_|legs$','ochrona nóg'],['_core_|_torso_','pancerz tułowia'],['armor\\w*_suit','skafander'],['multitool','multi-tool'],['tractor','promień ściągający'],['sniper','karabin snajperski'],['rifle','karabin'],['pistol','pistolet'],['smg','pistolet maszynowy'],['shotgun','strzelba'],['lmg','lekki karabin maszynowy'],['medgun','urządzenie medyczne'],['consumable_healing','MedPen'],['consumable_oxygen','OxyPen'],['knife','nóż'],['grenade','granat'],['^drink','napój'],['^food','jedzenie'],['jacket|shirt|pants|shoes|boots|gloves|hat','ubranie']];
export function nazwaRzeczy(k){
  const s=k.toLowerCase(),r=SLOWA.find(([w])=>new RegExp(w).test(s))?.[1],w=/_light_/.test(s)?', lekki typ':/_medium_/.test(s)?', średni typ':/_heavy_/.test(s)?', ciężki typ':'';
  const ma=MARKI[s.split('_')[0]];
  if(!r)return k.replace(/_/g,' ').replace(/( \d+)+$/,'');
  const sz=/^(drink|food)/.test(s)?s.split('_').filter(x=>/^[a-z]{3,}$/.test(x)).slice(1).join(' '):'';
  return r[0].toUpperCase()+r.slice(1)+(sz?': '+sz:'')+w+(ma?' ('+ma+')':'');
}
export const nazwaSklepu=k=>k.replace(/^SCShop_/,'').replace(/^(Entity|Admin)_?.*?(?=CubbyBlast|$)/,m=>/^Admin/.test(m)?'Admin':'').replace(/_/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').trim();
const FIRMY={RedWind:'Red Wind',LingFamilyHauling:'Ling Family Hauling',Covalex:'Covalex'};
const firma=g=>{const k=(g||'').split('_')[0];return FIRMY[k]||k.replace(/([a-z])([A-Z])/g,'$1 $2')};

// Wszystkie udane zakupy i sprzedaże towarów, od najstarszych
// lista skrzyń sprzed ostatniej przyjętej transakcji jest już nieaktualna
export const poZakupie=o=>o.ruchy.some(e=>(e.typ==='buy'||e.typ==='sell')&&!e.blad&&e.t>o.cargo.t);
export const niepewne=o=>o.ruchy.filter(e=>(e.blad||e.czeka)&&(e.typ==='buy'||e.typ==='sell'));
export const handlowe=o=>o.ruchy.filter(e=>!e.blad&&!e.czeka&&(e.typ==='buy'||e.typ==='sell')).sort((a,b)=>a.t-b.t);
// Ruchy pieniędzy i ukończone zlecenia do porównania ze zmianą salda.
export const zakonczone=o=>[...o.misje.values()].filter(z=>(z.st==='ok'||z.st==='zle')&&(z.d||z.x)).map(z=>({d:z.d||'',x:z.x,st:z.st,kon:z.kon||z.t}));
export const ruchy=(o,rozpoznaj)=>o.ruchy.slice(-60).filter(e=>!e.blad).map(e=>e.typ==='job'?{id:e.id,t:e.t,typ:'job',x:e.z.x,firma:firma(e.z.firma)}:e.n?{...e,x:rzecz(e.n,rozpoznaj),sklep:nazwaSklepu(e.sklep)}:e);
const rzecz=(n,rozpoznaj)=>/^[A-Z]{3,4}_/.test(n)?rozpoznaj({cls:n,name:''})?.name||n:nazwaRzeczy(n);

export function wynik(o,rozpoznaj){
  const s=new Map(),wl=new Map();
  for(const [n,k] of o.kanaly){const r=rozpoznaj({cls:'',name:n});if(r)wl.set(r.id,k.kto)}
  for(const [ids,wyw] of [[o.wywolane,true],[o.prowadzone,false]])for(const [id,t] of ids){
    const cls=o.klasy.get(id),r=cls&&rozpoznaj({cls,name:''});if(!r)continue;
    const e=s.get(r.id)||{...r,wyw:false,t:0,czyj:wl.has(r.id)&&o.ja?(wl.get(r.id)===o.ja?'':wl.get(r.id)):null};e.wyw||=wyw;e.t=Math.max(e.t,t);s.set(r.id,e);
  }
  const mi=[...o.misje.values()].filter(z=>z.x).sort((a,b)=>b.t-a.t).map(z=>({t:z.t,kon:z.kon||null,x:z.x,firma:firma(z.firma),cele:z.cele,
    st:z.st||(o.dolaczyl&&z.wid>=o.dolaczyl?'trwa':'brak')}));
  const ile={};for(const z of mi)if(z.st==='ok')ile[z.firma||'Inne']=(ile[z.firma||'Inne']||0)+1;
  const zak=o.ruchy.filter(e=>!e.blad&&!e.czeka&&['buy','sell','item','rent'].includes(e.typ)).sort((a,b)=>b.t-a.t);
  return {misje:mi.slice(0,20),ukonczone:ile,
    rzeczy:zak.filter(e=>e.typ==='item'||e.typ==='rent').slice(0,40).map(e=>({t:e.t,typ:e.typ,kw:Math.round(e.kw),q:e.q??e.ile,sklep:nazwaSklepu(e.sklep),x:e.n?rzecz(e.n,rozpoznaj):''})),
    najem:Math.round(zak.filter(e=>e.typ==='rent').reduce((a,e)=>a+e.kw,0)),
    licz:o.zd.reduce((a,z)=>(a[z.n]=(a[z.n]||0)+1,a),{}),
    wydane:Math.round(zak.filter(e=>e.typ==='item'||e.typ==='rent').reduce((a,e)=>a+e.kw,0)),
    zdarzenia:o.zd.slice(-20).reverse().map(({t,n,x})=>({t,n,x})),
    stroj:[...o.stroj].map(([p,k])=>({p,x:nazwaRzeczy(k)})),
    czas:o.czas+(o.do-o.od),sesje:o.sesje,skoki:o.skoki,zgloszenia:o.zgl,
    liczba:o.liczba,statki:[...s.values()].sort((a,b)=>b.wyw-a.wyw||b.t-a.t)};
}

export function folderGry(){
  if(process.env.SC_LOG)return process.env.SC_LOG==='brak'?null:process.env.SC_LOG;
  try{
    const t=fs.readFileSync(path.join(process.env.APPDATA||'','rsilauncher','logs','log.log'),'utf8');
    const m=[...t.matchAll(/Launching Star Citizen LIVE from \(([^)]+)\)/g)].at(-1);
    return m?m[1].replace(/\\\\/g,'\\'):null;
  }catch{return null}
}

export function dziennikGry(rozpoznaj){
  const dir=folderGry();if(!dir)return {cargo:()=>null,zniszczone:()=>[],kiosk:()=>null,loty:()=>null,lot:()=>null,stan:()=>null,ruchy:()=>null,handel:()=>null,niepewne:()=>null,zakonczone:()=>[]};
  const G=path.join(dir,'Game.log');let o=nowyOdczyt(),poz=0,reszta=Buffer.alloc(0),wer=null,gotowe=false,calosc=false,ost=null,zmiana=true;
  async function kopie(){
    const d=path.join(dir,'logbackups');let f=[],pliki=[];try{f=await fs.promises.readdir(d)}catch{}
    for(const n of f.filter(x=>/\.log$/i.test(x)))try{
      const t=await fs.promises.readFile(path.join(d,n),'utf8');
      if(wersja(t.slice(0,20000))!==wer)continue;
      pliki.push(t);
      await new Promise(r=>setImmediate(r));
    }catch{}
    // starsze sesje najpierw, bieżąca na końcu
    const n=nowyOdczyt();pliki.sort((a,b)=>a.slice(1,25)<b.slice(1,25)?-1:1);
    for(const t of pliki){nowyPlik(n);for(const l of t.split('\n'))czytajLinie(n,l);await new Promise(r=>setImmediate(r))}
    nowyPlik(n);o=n;poz=0;reszta=Buffer.alloc(0);
  }
  async function dalej(){
    let h;try{
      h=await fs.promises.open(G,'r');const {size}=await h.stat();
      if(size<poz){poz=0;reszta=Buffer.alloc(0);nowyPlik(o)}
      while(poz<size){
        const b=Buffer.alloc(Math.min(size-poz,1<<20)),{bytesRead}=await h.read(b,0,b.length,poz);if(!bytesRead)break;
        poz+=bytesRead;const c=Buffer.concat([reszta,b.subarray(0,bytesRead)]),k=c.lastIndexOf(10);
        reszta=Buffer.from(c.subarray(k+1));const t=c.subarray(0,k+1).toString('utf8');
        const w=wersja(t);
        if(w&&w!==wer){wer=w;gotowe=calosc=false;break}
        for(const l of t.split('\n'))czytajLinie(o,l);zmiana=true;
      }
    }catch{}finally{await h?.close().catch(()=>{})}
    if(wer&&!gotowe){gotowe=true;await kopie();calosc=true;return dalej()}
  }
  (async()=>{for(;;){await dalej();await new Promise(r=>setTimeout(r,1000))}})();
  let kiedy=0;
  return {cargo:()=>{if(!gotowe||!o.cargo||poZakupie(o)||o.zniszczone.some(x=>x.poj===o.cargo.poj))return null;const cls=o.klasy.get(o.cargo.poj);return {...o.cargo,st:cls&&rozpoznaj({cls,name:''})?.id||null}},zniszczone:()=>calosc?o.zniszczone.map(x=>({t:x.t,st:rozpoznaj({cls:x.cls,name:''})?.id||x.cls})):[],kiosk:()=>gotowe?o.kiosk:null,loty:()=>gotowe?o.loty:null,lot:()=>gotowe?lotZLogu(o):null,ruchy:()=>gotowe?ruchy(o,rozpoznaj):null,handel:()=>gotowe?handlowe(o):null,niepewne:()=>gotowe?niepewne(o):null,zakonczone:()=>calosc?zakonczone(o):null,stan:()=>{if(zmiana||Date.now()-kiedy>3e4){ost={...wynik(o,rozpoznaj),wersja:wer};zmiana=false;kiedy=Date.now()}return ost}};
}
