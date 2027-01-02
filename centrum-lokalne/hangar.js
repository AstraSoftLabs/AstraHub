// Zakładka „Hangar”: Twoje statki, ich stan, najlepsze ładunki i zasięg oraz porównanie statków do kupienia.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H)return;
const {E,F}=H,last={},set=(id,h)=>{if(last[id]!==h){last[id]=h;$(id).innerHTML=h;return true}};
const N=(x,d=0)=>x==null?'–':Number(x).toLocaleString('pl-PL',{maximumFractionDigits:d,useGrouping:'always'});
const zn=n=>(n>0?'+':n<0?'−':'')+F(Math.abs(Math.round(n))),odm=(n,a,b,c)=>n===1?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
const kiedy=t=>new Date(t).toLocaleString('pl-PL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'}),dzien=t=>new Date(t).toLocaleDateString('pl-PL',{day:'numeric',month:'numeric'});
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
const safe=u=>u?.startsWith('https://media.starcitizen.tools/')?u.replace(/["'()\\\s]/g,encodeURIComponent):null;

const st=document.createElement('style');st.textContent=`
#hpor.sam{position:fixed;inset:0 0 0 auto;z-index:90;animation:none}
#han{zoom:var(--sk)}body:not([data-tab=hangar])>#han{display:none}#han.band>div{max-width:2260px;background:none;border:0;padding:0;border-radius:0}
#hpa{display:flex;flex-wrap:wrap;align-items:center;gap:8px 28px;padding:12px 20px;margin-bottom:14px;font-size:16px;color:var(--dim)}#hpa b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}#hpa .kr{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:600}#hpa .kr::before{content:'';width:11px;height:11px;border-radius:50%;background:#ffb52e}#hpa .kr.ok::before{background:#5fe3a1;box-shadow:0 0 0 4px #5fe3a130}#hpa .pr{margin-left:auto;display:flex;flex-wrap:wrap;gap:8px}
#han button{border-width:1px;font-size:15px;min-height:38px;padding:4px 14px}#han .hja,#hpor .hja,#han .hja b{color:#ffe32e}#han .zl,#hpor .zl,#hstr .zl{color:#ffb52e}
#hkl{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.3fr) minmax(0,1fr);gap:14px;align-items:start}#hkl>section{padding:18px 20px;display:flex;flex-direction:column}#han h2{margin:0;font-size:26px}#han h3{margin:0;font-size:19px;line-height:1.25}
.hsc{scrollbar-color:var(--line) #0000}
@media(min-width:1180px){#hkl>section{height:calc((100dvh - var(--hg,140px))/var(--sk));min-height:480px}.hsc{overflow-y:auto;overscroll-behavior:contain;flex:1 1 0;margin-right:-12px;padding-right:12px}}
@media(max-width:1179px){#hkl{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#hs1{grid-column:1/-1}}@media(max-width:760px){#hkl{grid-template-columns:minmax(0,1fr)}#hpa .pr{margin-left:0}}
.hka{border:1px solid var(--line);border-radius:12px;background:linear-gradient(180deg,#121c3d,#0c1430);padding:12px 16px;margin-top:12px}.hka p,.hmu{font-size:15px;line-height:1.4;max-width:none}.hka p b{font-variant-numeric:tabular-nums}#han :is(.hka,td) .hln{all:unset;min-height:0;padding:0;font-size:inherit;cursor:pointer;color:var(--cyan);text-decoration:underline;text-underline-offset:3px}#han :is(.hka,td) .hln:hover{color:var(--ink)}#han :is(.hka,td) .hln:focus-visible{outline:3px solid var(--cyan);outline-offset:2px}.hka.no{border-color:#ffb52e;background:#3a2a12e0}.hka .flex{gap:8px;margin-top:10px}.hka .gl{display:flex;justify-content:space-between;gap:10px;align-items:start}
#hdo{display:grid;grid-template-columns:minmax(0,1fr) 130px auto;gap:10px;align-items:end;margin-top:12px}#hdo[hidden]{display:none}#hdo label{font-size:14px}#hdo :is(input,select){height:42px;font-size:16px}#hdo button{height:42px}#hme{font-size:15px;color:var(--sand);min-height:0;margin-top:8px;max-width:none}#hme:empty{display:none}
#hli{margin-top:12px}#hli .sk{display:grid;grid-template-columns:132px minmax(0,1fr);width:100%;padding:0;text-align:left;overflow:hidden;border:1px solid var(--line);border-radius:12px;background:linear-gradient(180deg,#121c3d,#0c1430);margin-bottom:10px}#hli .sk:hover{border-color:#6177ab}#hli .sk[aria-pressed=true]{border-color:var(--coral);background:linear-gradient(90deg,#ff8f6b3d,#18244a80)}#hli .sk:focus-visible{outline-offset:-3px}#hli .f{background:#16213f center/cover;min-height:112px}#hli .o{padding:10px 14px;min-width:0}#hli b{font-size:18px;line-height:1.25;display:block}#hli small{display:block;font-size:14px;line-height:1.4;font-weight:400;color:var(--dim)}#hli small b{display:inline;font-size:15px;color:var(--cyan)}
.hta{display:inline-block;border:1px solid #3c7f8c;color:var(--cyan);border-radius:99px;font-size:12px;line-height:1.4;font-weight:500;padding:1px 9px;white-space:nowrap}.hta.k{border-color:var(--coral);color:var(--coral)}
.hpa{display:block;height:8px;border-radius:3px;background:linear-gradient(90deg,var(--k,var(--cyan)) var(--q),#33446f var(--q));margin-top:6px}
#hfo{position:relative;flex:none;height:290px;border-radius:10px;background:#16213f center 40%/cover;overflow:hidden}@media(min-width:1180px){#hfo{height:clamp(230px,32vh,420px)}}#hfo>div{position:absolute;inset:auto 0 0;padding:60px 18px 14px;background:linear-gradient(#0000,#060a18f2);display:flex;flex-wrap:wrap;gap:8px 12px;align-items:end;justify-content:space-between}#hfo h2{font-size:32px;line-height:1.15}#hfo .flex{gap:8px}#hfo button:not(.main){background:#0c1430}#hfo button:disabled{opacity:1;cursor:default;color:var(--coral);border-color:var(--coral)}#hfo a{position:absolute;right:10px;top:8px;font-size:12px;color:#fff;text-shadow:0 0 4px #000}
.hz4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0 0}.hz4 div{border:1px solid var(--line);border-radius:10px;background:linear-gradient(180deg,#18244a,#0c1430);padding:9px 14px;font-size:14px;line-height:1.35;color:var(--dim)}.hz4 b{display:block;font-size:24px;line-height:1.2;color:var(--ink);font-variant-numeric:tabular-nums}.hz4 .sp{border-color:var(--coral)}.hz4 .sp b{color:var(--coral)}#hs3 .hz4{grid-template-columns:1fr 1fr}@media(max-width:760px){.hz4{grid-template-columns:1fr 1fr}}
#hzk{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin:14px 0 12px}#hzk button{border:0;border-radius:6px 6px 0 0;color:var(--dim);font-weight:600}#hzk button[aria-selected=true]{color:var(--ink);box-shadow:inset 0 -3px var(--coral)}#hzk button:focus-visible{outline-offset:-3px}
.hst2{display:grid;grid-template-columns:1fr 1fr;gap:14px 24px;margin-top:12px}.hst2 div{font-size:15px;color:var(--dim)}.hst2 b{float:right;color:var(--ink);font-variant-numeric:tabular-nums}
#han table,#hpor table{margin:0;font-variant-numeric:tabular-nums}#han th,#hpor th{font-size:14px;padding:6px 10px 6px 0}#han td,#hpor td{padding:8px 10px 8px 0;font-size:16px;line-height:1.25}#han td small,#hpor td small{display:block;font-size:13px;color:var(--dim)}#han :is(td,th):last-child,#hpor :is(td,th):last-child{padding-right:0}#han td small.zl{color:#ffb52e}
#htr table{table-layout:fixed;width:100%}#htr :is(td,th){vertical-align:baseline}#htr :is(td,th):first-child{width:34%}#htr :is(td,th).r{width:92px}#htr .cen :is(td,th).r{width:130px}#htr td{overflow-wrap:break-word}#htr tr>*{border-bottom:1px solid var(--line);border-top:0}
.hdl{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;margin:14px 0 0}.hdl div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:8px 0;border-bottom:1px solid var(--line);font-size:16px;line-height:1.25}.hdl dt{color:var(--dim)}.hdl dd{margin:0;font-weight:700;text-align:right;overflow-wrap:break-word;min-width:0;font-variant-numeric:tabular-nums}@media(max-width:480px){.hdl{grid-template-columns:1fr}#htr :is(td,th).r{width:62px}#htr .cen :is(td,th).r{width:92px}}
.hzg{display:grid;grid-template-columns:150px minmax(0,1fr) 118px;gap:4px 12px;align-items:center;font-size:15px;padding:4px 0}.hzg i{margin:0}.hzg span:last-child{text-align:right;color:var(--dim);font-variant-numeric:tabular-nums}@media(max-width:480px){.hzg{grid-template-columns:110px minmax(0,1fr) 92px}}
#hpor .fi{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:end;margin:14px 0 10px}#hpor .fi label{font-size:14px;flex:1 1 180px}#hpor .fi input[type=search]{height:42px;font-size:16px}#hpor .fi button{min-height:42px;border-width:1px;font-size:15px;padding:4px 14px}#hpor .fi button[aria-pressed=true]{background:var(--cyan);border-color:var(--cyan);color:var(--dark)}#hpor thead th{position:sticky;top:76px;z-index:1;background:var(--deep)}#hpor th button{all:unset;cursor:pointer;color:inherit}#hpor th button[aria-pressed=true]{color:var(--ink)}#hpor th button[aria-pressed=true]::after{content:' ↓'}#hpor th button.ros[aria-pressed=true]::after{content:' ↑'}#hpor th button:focus-visible{outline:3px solid var(--cyan)}#hpor td button{min-height:36px;border-width:1px;font-size:14px;padding:3px 10px;white-space:nowrap}#hpor tr.wz{background:#3c7f8c33;box-shadow:inset 0 -2px var(--cyan)}#hpor td small.plus{color:var(--cyan)}#hpor td small.minus{color:var(--sand)}#hpor tr.cel{background:#ff8f6b1f}
#htk{outline:0}#htk .hka{border-color:var(--coral);padding:16px 18px}#htk h3{margin:0;font-size:22px;line-height:1.25}#htk .wyb{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#htk .wyb button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;line-height:1.25;padding:8px 14px;border-width:1px;font-size:16px}#htk .wyb small{display:block;font-size:13px;font-weight:400}#htk .wyb button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--cyan)}#htk .nw{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;padding-top:12px;border-top:1px solid var(--line)}#htk .nw button{min-height:38px;border-width:1px;font-size:15px;padding:4px 14px}
#hstr .hsl{margin:12px 0 0;padding:0;list-style:none;font-size:16px;line-height:1.5}#hstr .hsl b{font-variant-numeric:tabular-nums}#htl table{margin:18px 0 0;font-variant-numeric:tabular-nums}#htl td{padding:0 10px 0 0;font-size:15px;line-height:1.25}#htl td button{all:unset;cursor:pointer;display:block;width:100%;padding:9px 0;box-sizing:border-box}#htl td button:hover{color:var(--cyan)}#htl td button:focus-visible{outline:3px solid var(--cyan);outline-offset:-3px}#htl td small{display:block;font-size:13px;color:var(--dim)}#htl tr.on{background:#ff8f6b1f}
@media(max-width:760px){#hpor :is(td,th).ch{display:none}#hpor td button{white-space:normal;padding:3px 6px}#hpor td{font-size:14px;padding-right:7px;overflow-wrap:anywhere}#hpor th{font-size:13px;padding-right:7px}#hpor th button{white-space:normal;text-align:inherit}#hpor td.r small{white-space:normal}#hpor td.r b,#hpor td.r{overflow-wrap:normal}}`;
document.head.append(st);

const sek=document.createElement('section');sek.className='band zk';sek.id='han';
sek.innerHTML=`<div><div class="pz" id="hpa"><span class="kr" id="hp0"></span><span id="hp1"></span><span id="hp2"></span><span id="hp3" class="zl"></span><span class="pr"><button type="button" id="hdb" aria-expanded="false" aria-controls="hdo">Dodaj statek</button><button type="button" data-szuf="hpor">Porównaj i kup</button></span></div>
<div id="hkl"><section class="pz" id="hs1" aria-labelledby="hh1"><h2 id="hh1">Moje statki</h2>
<form id="hdo" hidden><label for="hdn">Nazwa statku<input id="hdn" list="hdl" autocomplete="off" placeholder="np. Argo RAFT"><datalist id="hdl"></datalist></label><label for="hdw">Rodzaj<select id="hdw"><option value="own">Mój</option><option value="rent">Wynajęty</option></select></label><button class="main">Dodaj</button></form>
<p id="hme" role="status"></p><div class="hsc"><div id="hno"></div><div id="hli"></div><div id="hce"></div></div></section>
<section class="pz" id="hs2" aria-live="off"><div class="hsc"><div id="hgl"></div><div id="htr"></div><div id="hop"></div></div></section>
<section class="pz" id="hs3" aria-labelledby="hh3"><h2 id="hh3">Twoje wyniki tym statkiem</h2><div class="hsc"><div id="hwy"></div><div id="hza"></div></div></section></div></div>`;
($('hst')||$('zas')).after(sek);
const sz=H.szuflada('hpor','p','1080px','Porównaj i kup',`<p class="hmu dim" id="hpo"></p><div class="fi"><label for="hsq">Szukaj statku<input id="hsq" type="search" autocomplete="off"></label><button type="button" data-f="w">Wszystkie</button><button type="button" data-f="s">Stać mnie</button><button type="button" data-f="v" id="hfv"></button><button type="button" data-f="c">Tylko z ceną w grze</button><button type="button" data-f="b">Także bez ładowni</button></div><div id="hpt"></div>`);
document.querySelector('.uch[data-szuf=hpor]').dataset.na='hangar';
const str=H.szuflada('hstr','p','760px','Transakcje i statki','<div id="htk" tabindex="-1"></div><div id="htl"></div>');document.querySelector('.uch[data-szuf=hstr]').remove();

// ---------- dane
let U={wyb:null,tab:'stan',so:'z',fi:'w',bez:false,cena:false};try{U={...U,...JSON.parse(localStorage.getItem('sc-hangar')||'{}')}}catch{}if(U.fi==='v'){U.fi='w';U.por=true}
const zapU=()=>{try{localStorage.setItem('sc-hangar',JSON.stringify(U))}catch{}};
let D=null,kiedyD=0,klD='',trwa=false,kat=null,dane={},pyt={},wiecej=false,usun=0,komT=0;
const aktywna=()=>document.body.dataset.tab==='hangar';
// ---------- samouczek: przykładowa flota dla gracza bez statków i przykładowy cel zakupu; nic się nie zapisuje
let PR=null,Dr=null;
const zPR=()=>{D=Dr&&PR?.f?{...Dr,...PR.D}:Dr},stG=()=>PR?.f?PR.stan:C.stan,sal=()=>H.S.bal??(PR?.f?1250000:null);
const prl=()=>PR?.f?'<p style="margin:0 0 10px"><span class="prl">Przykład, zniknie po zamknięciu samouczka</span></p>':'';
function przyklad(wl){
  if(!wl){if(!PR)return;PR=null;zPR();widok(null);C.hangar();return}
  if(PR)return;const t=Date.now();PR={f:null};
  if(!flota().length)PR={f:[{id:'ARGO_RAFT',name:'Argo RAFT',own:'own',added:1},{id:'MISC_Hull_A',name:'MISC Hull A',own:'rent',added:2}],
    stan:{statki:{ARGO_RAFT:{t:t-36e5,m:'MIC-L2',health:.97,sh:1,h2:.83,qf:.42},MISC_Hull_A:{t:t-2*864e5,m:'Port Tressler',health:1,sh:1,h2:.64,qf:.21}},zuz:{ARGO_RAFT:{r:.0062}}},
    D:{bez:0,trans:16,wyn:{ARGO_RAFT:{zysk:1412600,zq:1344,scu:1344,kursy:8,od:t-6*864e5}},zas:{ARGO_RAFT:{t:55,n:'MIC-L2',sys:'Stanton',wiem:true,l:[['HUR-L4',35],['ARC-L4',36],['HUR-L2',42],['Everus Harbor',43],['HUR-L5',55],['ARC-L1',61],['ARC-L5',76]].map(([n,gm])=>({n,gm}))}}}};
  zPR();C.hangar();
}
// szuflada bez trybu modalnego, żeby samouczek został nad nią
function widok(n){const o=n==='porownaj'&&PR;if(o&&!sz.open){sz.classList.add('sam');sz.show();sz.scrollTop=0;porownaj()}else if(!o&&sz.classList.contains('sam')){sz.classList.remove('sam');sz.close()}}
const flota=()=>PR?.f||Object.keys(C.docs).filter(k=>k.startsWith('ships/')).map(k=>C.docs[k]).filter(s=>s.own!=='no').sort((a,b)=>a.added-b.added);
const czytaj=async id=>{if(dane[id]||pyt[id]>Date.now())return;pyt[id]=Date.now()+6e4;try{dane[id]=await C.api('/api/statek?id='+encodeURIComponent(id))}catch{dane[id]=null}C.hangar()};
async function pobierz(){
  const k=[H.G.length,flota().map(s=>s.id+(C.stan?.statki[s.id]?.m||'')).join()].join('|');
  if(trwa||k===klD&&Date.now()-kiedyD<(D?.licze?4e3:D?6e4:1e4))return;trwa=true;klD=k;
  try{Dr=await C.api('/api/hangar');zPR()}catch{}kiedyD=Date.now();trwa=false;C.hangar();
}
const kom=t=>{clearTimeout(komT);$('hme').textContent=t;if(t)komT=setTimeout(()=>{$('hme').textContent=''},12e3)};
const zapisz=async(id,o)=>{try{await C.put([['ships/'+id,o]]);kom('')}catch(e){kom(e.pokaz||'Nie udało się zapisać zmiany.')}C.hangar()};
const cel=()=>{const c=C.docs['state/hangar']?.cel;if(c||!PR)return c||null;const x=['MISC_Hull_B','DRAK_Caterpillar','CRUS_Starlifter_C2'].map(ofe).find(x=>x?.p&&!flota().some(s=>s.id===x.id));return x?{id:x.id,n:x.n,pr:1}:null},ofe=id=>D?.kat?.find(x=>x.id===id),wH=()=>H.statek().id||'ARGO_RAFT';
const naj=(cap,box)=>C.zasoby?.D?C.zasoby.naj(cap,box):[];
// Potencjalny zysk na kurs: najlepszy towar z historii gracza przeskalowany do ładowni. Kto jeszcze nic nie sprzedał, widzi średnią z 15 najlepszych towarów przy obecnych cenach.
const NT=15,pot=(cap,box)=>{const p=C.zasoby?.D?C.zasoby.potencjal(cap,box):null;if(p)return p;const l=naj(cap,box).slice(0,NT);return l.length?{z:l.reduce((a,x)=>a+x.z,0)/l.length}:null},sred=(cap,box)=>pot(cap,box)?.z||0;
const nazW=(n,s)=>`<b>${s?.startsWith('https://starcitizen.tools/')?`<a href="${E(s)}" target="_blank" rel="noopener noreferrer" data-dym="Otwórz w Star Citizen Wiki">${E(n)}</a>`:E(n)}</b>`;
const potT=p=>p?.n?`<small>${F(p.q)} SCU ${E(p.n)}</small>`:'';
// prawdziwa średnia gracza; do obliczeń dopiero od 5 kursów, bo z mniejszej liczby niewiele wynika
const moja=id=>{const w=D?.wyn?.[id];return w?.kursy&&w.zq?{z:w.zysk/w.kursy,n:w.kursy}:null};

// ---------- lista statków
const TYP={Shield:'Osłony',PowerPlant:'Reaktor',Cooler:'Chłodzenie',QuantumDrive:'Napęd kwantowy',JumpDrive:'Napęd skokowy',Radar:'Radar',LifeSupportGenerator:'Podtrzymywanie życia',WeaponGun:'Broń',MissileLauncher:'Wyrzutnia rakiet',Missile:'Rakieta',TractorBeam:'Promień ściągający',WeaponMining:'Laser górniczy',SalvageHead:'Głowica salvage',WeaponDefensive:'Wabiki i zakłócacze',EMP:'EMP',QuantumInterdictionGenerator:'Zakłócacz skoku'};
const PWN={powerplants:'reaktor',engines:'silniki',weapons:'broń',coolers:'chłodzenie',life:'podtrzymywanie życia',gravity:'grawitacja',sensors:'sensory',shields:'osłony'};
const MODE={1:'nawigacja',2:'SCM',3:'skryty'},GEAR={1:'schowane',2:'wysuwa się',3:'wysunięte',4:'chowa się'};
const zywy=()=>PR?.f?null:C.live?.status==='ok'?C.live.veh:null;
const dl=a=>`<dl class="hdl">${a.filter(Boolean).map(([k,v])=>`<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>`;
function lewa(f){
  const v=zywy(),lg=C.docs['state/main']&&!PR?.f?C.log:null;
  const nowe=lg||v?C.wykryte().map(x=>({id:x.id,name:x.name,op:x.id===v?.id?'Sterujesz nim teraz':`${x.wyw||x.czyj===''?'Wywołany przez Ciebie':'Tylko prowadzony, mógł być cudzy'}, ostatnio ${kiedy(x.t)}`})):[];
  $('zn').innerHTML=nowe.length?'<i data-dym="Nowy statek"></i>':'';
  if(!aktywna())return;
  set('hno',nowe.map(x=>`<div class="hka no"><h3>${E(x.name)}</h3><p>${E(x.op)}. Czyj to statek?</p><div class="flex">${[['own','Mój'],['rent','Wynajęty'],['no','Pomiń']].map(([o,t])=>`<button type="button" data-l="${E(x.id)}" data-n="${E(x.name)}" data-o="${o}" aria-label="${E(x.name)}: ${t}">${t}</button>`).join('')}</div></div>`).join(''));
  const n=lg?.liczba,br=n?n.n-f.length:0,ok=C.live?.status==='ok',scu=f.reduce((a,x)=>a+(dane[x.id]?.scu||0),0),war=f.filter(x=>x.own!=='rent').reduce((a,x)=>a+(dane[x.id]?.buy?.[0]?.p||0),0);
  $('hp0').className='kr '+(ok?'ok':'');set('hp0',ok?'Połączono z grą':'Brak połączenia z grą');
  set('hp1',`Flota <b>${f.length} ${odm(f.length,'statek','statki','statków')}, ${F(scu)} SCU</b>`);set('hp2',war?`Wartość <b data-dym="Najniższe ceny zakupu w grze">${F(war)}</b>`:'');
  // gra podaje samą liczbę pojazdów, bez nazw i stanu; te, których nie da się użyć (np. bricked), gracz pomija sam
  const pom=C.docs['state/hangar']?.pomin||0;if(n&&!PR&&pom>Math.max(br,0))ustPom(Math.max(br,0));
  set('hp3',br>pom?`Gra liczy pojazdy: ${n.n}, na liście brakuje: ${br-pom} <button type="button" data-pom="${br}" data-dym="Użyj, gdy brakujący pojazd jest bricked albo nie chcesz go na liście. Gra nie podaje jego nazwy ani stanu.">Pomiń</button>`:br>0?`<button type="button" data-pom="0" data-dym="Kliknij, żeby znów je liczyć">Pominięte pojazdy: ${br}</button>`:br<0?`Gra liczy pojazdy: ${n.n}. Usuń z listy te, których już nie masz.`:'');
  if(set('hli',prl()+f.map(x=>{const d=dane[x.id],img=safe(d?.img),m=stG()?.statki[x.id],w=lg?.statki.find(s=>s.id===x.id),b=d?sred(d.scu,d.box):0,mo=moja(x.id);
    return `<button type="button" class="sk" data-s="${E(x.id)}" aria-pressed="${x.id===U.wyb}"><span class="f"${img?` style="background-image:url('${E(img)}')"`:''}></span><span class="o"><b>${E(x.name)}</b><small>${x.own==='rent'?'Wynajęty':'Mój'}${d?.scu?` · ${F(d.scu)} SCU`:d?' · bez ładowni':''}</small><small>${x.id===v?.id?'<span class="hta">sterujesz nim teraz</span>':m?`${m.m?E(m.m)+', ':''}${kiedy(m.t)}`:w?`Wywołany ${dzien(w.t)}, stan nieznany`:'Jeszcze niewidziany w grze'}</small><small>${mo?`<span class="hja"><b>${zn(mo.z)}</b> średnio z Twoich kursów: ${mo.n}</span> `:b?`<b>ok. ${zn(b)}</b> potencjalny zysk za kurs `:''}${x.id===wH()?'<span class="hta k">w Handlu</span>':''}</small></span></button>`}).join('')||'<p class="hmu dim">Nie masz jeszcze statków na liście. Kliknij „Dodaj statek” albo wsiądź do statku w grze.</p>')&&fok){$('hli').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})}fok=false;
  // cel zakupu
  const c=cel(),o=c&&ofe(c.id),bal=sal();
  if(!c||!D)set('hce','');
  else{const mam=f.some(x=>x.id===c.id&&x.own!=='rent'),t=d0(wH()),mo=moja(wH()),b=mo?.n>=5&&mo.z>0?mo.z:t?sred(t.scu,t.box):0,br=o?.p?o.p-(bal||0):0;
    set('hce',`<div class="hka">${c.pr?'<p style="margin:0 0 10px"><span class="prl">Przykład, zniknie po zamknięciu samouczka</span></p>':''}<div class="gl"><h3>Cel zakupu: ${E(c.n)}</h3><button type="button" data-cu="1" aria-label="Usuń cel zakupu" data-dym="Usuń cel zakupu">×</button></div>${mam?'<p>Masz już ten statek w hangarze.</p>':!o?.p?'<p class="dim">Nikt nie zgłosił teraz, gdzie można go kupić.</p>':`<p class="dim">${bal==null?`Cena ${F(o.p)} aUEC`:`Masz ${F(bal)} z ${F(o.p)} aUEC`}</p>${bal==null?'':`<i class="hpa" style="--q:${Math.min(100,bal/o.p*100).toFixed(1)}%;--k:var(--coral)"></i>`}<p style="margin-top:8px">${bal==null?'':br<=0?'<b>Stać Cię na ten statek.</b> ':`Brakuje <b>${F(br)}</b>${b?`, czyli ok. <b>${Math.ceil(br/b)} ${odm(Math.ceil(br/b),'kurs','kursy','kursów')}</b> po ${zn(b)} (${E(H.statek().n)})`:''}. `}${o.sk?`Najtaniej: ${o.ter?`<button type="button" class="hln" data-gd="${o.ter}" data-dym="Pokaż na mapie">${E(o.sk)}</button>`:E(o.sk)}.`:''}</p>`}</div>`)}
}
const d0=id=>{const d=dane[id];if(d===undefined)czytaj(id);return d};
let fok=false;

// ---------- wybrany statek
const TABY=[['stan','Stan'],['wyp','Wyposażenie'],['dane','Dane fabryczne'],['ceny','Ceny w grze']];
const pasH=(n,v,malo=.3,pal=false)=>v==null?'':`<div>${n}<b>${Math.round(v*100)}%</b><i class="hpa" style="--q:${Math.max(0,Math.min(100,v*100)).toFixed(0)}%${pal?['',';--k:#ff9d45',';--k:#ff4d5a'][H.maloPaliwa(v)]:v<malo?';--k:#ffb52e':''}"></i></div>`;
function srodek(x){
  if(!x){set('hgl','<p class="hmu dim">Tu zobaczysz szczegóły wybranego statku.</p>');set('htr','');set('hop','');return}
  const d=dane[x.id],v=zywy(),on=v?.id===x.id,m=stG()?.statki[x.id],z=on?v:m,img=safe(d?.img),mie=D?.zas?.[x.id],wH1=wH()===x.id,str=d?.str?.startsWith('https://starcitizen.tools/')?d.str:'https://starcitizen.tools/';
  if(set('hgl',`${prl()}<div id="hfo"${img?` style="background-image:url('${E(img)}')"`:''}>${img?`<a href="${E(str)}" target="_blank" rel="noopener noreferrer">Zdjęcie: Star Citizen Wiki</a>`:''}<div><span><h2>${E(x.name)}</h2><span class="dim">${E(d?.role||'')}</span></span><span class="flex">${wH1?'<button type="button" data-a="otworz">Otwórz Handel</button>':d?.scu>0?'<button type="button" class="main" data-a="handel">Używaj w Handlu</button>':''}${mie?'<button type="button" data-a="mapa">Na mapie</button>':''}</span></div></div>
<div class="hz4"><div class="sp">Ładownia<b>${d?.scu!=null?F(d.scu)+' SCU':'–'}</b></div><div>Największa skrzynia<b>${d?.box?d.box+' SCU':'–'}</b></div><div>Załoga / lądowisko<b>${d?.crew?d.crew[0]===d.crew[1]||d.crew[1]==null?d.crew[0]:d.crew.join('–'):'–'} / ${E(d?.pad||'–')}</b></div><div>Odbiór z ubezpieczenia<b>${d?.claim!=null?N(d.claim,1)+' min':'–'}</b></div></div>
<div id="hzk" role="tablist" aria-label="Szczegóły statku">${TABY.map(([k,n])=>`<button type="button" role="tab" id="hk-${k}" data-t="${k}" aria-selected="${k===U.tab}" aria-controls="htr" tabindex="${k===U.tab?0:-1}">${n}</button>`).join('')}</div>`)&&fokT){$('hk-'+U.tab).focus({preventScroll:true})}fokT=false;
  $('htr').setAttribute('role','tabpanel');$('htr').setAttribute('aria-labelledby','hk-'+U.tab);
  const cz='<p class="hmu dim">Wczytuję szczegóły…</p>',nie='<p class="hmu">Nie udało się wczytać szczegółów tego statku. Odśwież stronę, żeby spróbować ponownie.</p>';
  let h='';
  if(U.tab==='stan'){
    h=z?`<p class="hmu dim">${on?'Na żywo z gry.':`Ostatni odczyt z gry: ${kiedy(m.t)}${m.m?', '+E(m.m):''}. Od tego czasu mógł się zmienić.`}</p><div class="hst2">${pasH('Kadłub',z.health,.6)}${pasH('Osłony',z.sh)}${pasH('Paliwo wodorowe',z.h2,0,true)}${pasH('Paliwo kwantowe',z.qf,0,true)}</div>${z.qf!=null&&H.maloPaliwa(z.qf)?'<p class="hmu zl" style="margin-top:12px">Zatankuj paliwo kwantowe przed dłuższą trasą.</p>':''}`:'<p class="hmu dim">Panel nie ma jeszcze odczytu tego statku. Dane pojawią się, gdy usiądziesz za jego sterami z włączonym panelem.</p>';
    if(on)h+=dl([['Prędkość',N(v.speed)+' m/s'],v.alt!=null&&['Wysokość',N(v.alt)+' m'],v.g!=null&&['Przeciążenie',N(v.g,1)+' G'],MODE[v.mode]&&['Tryb',MODE[v.mode]],GEAR[v.gear]&&['Podwozie',GEAR[v.gear]],['Światła',v.lights?'włączone':'wyłączone'],v.doors&&['Drzwi',v.doors===1?'otwarte':'zamknięte'],v.power&&['Bez zasilania',Object.keys(PWN).filter(k=>!v.power[k]).map(k=>PWN[k]).join(', ')||'nic, wszystko działa'],v.wpn.length&&['Broń gotowa',`${v.wpn.filter(w=>w.ready).length} z ${v.wpn.length}`],...v.cm.map(c=>[c.type===1?'Wabiki':c.type===2?'Zakłócacze':'Środki obronne',c.n])]);
  }else if(!d)h=d===undefined?cz:nie;
  else if(U.tab==='wyp')h=d.parts.length?`<table><thead><tr><th>Rodzaj</th><th>Nazwa</th><th class="r">Rozmiar</th><th class="r">Sztuk</th></tr></thead><tbody>${Object.keys(TYP).flatMap(t=>d.parts.filter(p=>p.type===t)).map(p=>`<tr><td class="dim">${TYP[p.type]}</td><td><b>${E(p.name)}</b></td><td class="r">${E(p.size??'–')}</td><td class="r">${p.n}</td></tr>`).join('')}</tbody></table><p class="hmu dim" style="margin-top:10px">Wyposażenie fabryczne. Gra nie podaje Twoich zmian.</p>`:'<p class="hmu dim">Nie ma danych o wyposażeniu tego statku.</p>';
  else if(U.tab==='dane')h=`<table><tbody>${[d.man&&['Producent',d.man],d.dim&&['Długość, szerokość, wysokość',d.dim.map(q=>N(q,1)).join(' × ')+' m'],d.mass&&['Masa',N(d.mass/1000)+' t'],d.hull&&['Kadłub',N(d.hull)+' HP'],d.shield&&['Osłony',N(d.shield)+' HP'],d.scm&&['Prędkość SCM / maks.',N(d.scm)+' / '+N(d.max)+' m/s'],d.range&&['Zasięg kwantowy',N(d.range/1e9)+' Gm'],d.expc&&['Przyspieszony odbiór',N(d.exp,1)+' min, '+N(d.expc)+' aUEC']].filter(Boolean).map(([k,w])=>`<tr><td class="dim">${k}</td><td><b>${E(w)}</b></td></tr>`).join('')}</tbody></table><p class="hmu dim" style="margin-top:10px">${d.ver?`Dane z wersji ${E(d.ver)}. `:''}Źródła: Wiki API${d.wiki?` (<a href="${E(d.wiki)}" target="_blank" rel="noopener noreferrer">pełna karta statku</a>)`:''} i UEX. Zasięg w grze bywa krótszy od fabrycznego, dlatego obok liczy się pomiar z Twoich lotów.</p>`;
  else{const w=[...d.buy.map(c=>['Kupno',c]),...d.rent.map(c=>['Wynajem na dobę',c])];h=w.length?`<table class="cen"><thead><tr><th>Rodzaj</th><th>Miejsce</th><th class="r">Cena</th></tr></thead><tbody>${w.map(([t,c])=>`<tr><td class="dim">${t}</td><td>${c.ter?`<button type="button" class="hln" data-gd="${c.ter}" data-dym="Pokaż na mapie">${E([c.m,c.s].filter(Boolean).join(', '))}</button>`:E([c.m,c.s].filter(Boolean).join(', '))}<small>wersja ${E(c.v)}, ${new Date(c.t).toLocaleDateString('pl-PL')}</small></td><td class="r"><b>${F(c.p)}</b></td></tr>`).join('')}</tbody></table>`:'<p class="hmu dim">Nikt nie zgłosił, gdzie można go kupić albo wynająć.</p>'}
  set('htr',h);
  set('hop',`<div class="flex" style="gap:8px;margin-top:12px"><button type="button" data-a="wlas">${x.own==='rent'?'Oznacz jako mój':'Oznacz jako wynajęty'}</button><button type="button" data-a="usun">Usuń z listy</button></div>`);
}
let fokT=false;

// ---------- wyniki i dokąd starczy paliwa
const RODZ={st:'stacje',pl:'placówki',mi:'miasta'};
function prawa(x){
  if(!x){set('hwy','');set('hza','');return}
  const w=D?.wyn?.[x.id],bez=D?.bez||0;
  set('hwy',`${prl()}${w?.kursy?`<div class="hz4"><div class="sp">Zysk<b>${w.zq?zn(w.zysk):'–'}</b></div><div>Sprzedaże<b>${F(w.kursy)}</b></div><div>Sprzedane<b>${F(w.scu)} SCU</b></div><div>Średnio za kurs<b>${w.zq?zn(w.zysk/w.kursy):'–'}</b></div></div><p class="dim" style="margin-top:8px">Od ${dzien(w.od)}. Zysk po odjęciu kosztu towaru i opłat.</p>`:'<p class="dim">Zaczną się liczyć od pierwszej sprzedaży tym statkiem.</p>'}${D?.trans?`<div class="flex" style="margin-top:10px"><button type="button" data-szuf="hstr"${bez?' class="main"':''}>${bez?`Sprawdź starsze transakcje: ${bez}`:'Transakcje i statki'}</button></div>${bez?'<p class="hmu dim" style="margin-top:6px">Nie mają zapisanego statku. Przejrzysz je po jednej, z podpowiedzią z logu gry.</p>':''}`:''}`);
  const v=zywy(),m=stG()?.statki[x.id],qf=v?.id===x.id&&v.qf!=null?v.qf:m?.qf,r=stG()?.zuz?.[x.id]?.r,z=D?.zas?.[x.id];
  set('hza',`<h2 style="margin-top:26px">Dokąd wystarczy paliwa</h2>`+(!r||qf==null?'<p class="hmu dim">Zużycie paliwa panel mierzy w locie. Po pierwszym dłuższym skoku tym statkiem pokaże zasięg.</p>':
    `<p class="hmu dim" style="margin:2px 0 8px">${z?`Z miejsca ${E(z.n)} przelecisz`:'Przelecisz'} ok. <b style="color:var(--ink)">${F(Math.round(qf/r))} Gm</b>${z?.l.length?'. Pasek pokazuje, ile paliwa zostanie po locie.':'.'}</p>`+(z?z.l.length?(wiecej?z.l:z.l.slice(0,8)).map(o=>{const q=qf-o.gm*r;return `<div class="hzg"><span>${E(o.n)}</span><i class="hpa" style="--q:${Math.max(0,q*100).toFixed(0)}%${['',';--k:#ff9d45',';--k:#ff4d5a'][H.maloPaliwa(q)]}"></i><span${q<0?' class="zl"':''}>${F(Math.round(o.gm))} Gm, ${q<0?'za daleko':Math.round(q*100)+'%'}</span></div>`}).join('')+(z.l.length>8?`<button type="button" data-w="1" style="margin-top:8px">${wiecej?'Pokaż mniej':`Pokaż wszystkie: ${z.l.length}`}</button>`:''):`<p class="hmu dim">${z.wiem?'Nie znam odległości z tego miejsca.':'Sprawdzam odległości…'}</p>`:'<p class="hmu dim">Listę stacji zobaczysz, gdy statek stanie na stacji.</p>')));
}

// ---------- porównanie i kupno
const KOL=[['n','Statek',''],['scu','SCU','r'],['box','Skrzynia','r ch'],['zal','Załoga','r ch'],['p','Cena','r'],['z','Potencjalny zysk','r'],['zw','Zwrot','r ch']],ROS=['n','p','zw'];
function porownaj(){
  if(!sz.open)return;const bal=sal(),f=flota(),t=f.find(x=>x.id===U.wyb),td=t&&dane[t.id],por=U.por&&!!td; // t: statek zaznaczony na liście „Moje statki”
  sz.querySelectorAll('.fi [data-f]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f==='b'?U.bez:b.dataset.f==='c'?U.cena:b.dataset.f==='v'?por:b.dataset.f===U.fi)));
  const fv=t?`Porównaj z: ${t.name}`:'';$('hfv').hidden=!t;if($('hfv').textContent!==fv)$('hfv').textContent=fv;
  if(!D?.kat){set('hpo','');set('hpt',`<p class="hmu dim">${D?'Nie udało się pobrać listy statków. Spróbuję ponownie za chwilę.':'Pobieram listę statków…'}</p>`);return}
  const q=norm($('hsq').value.trim()),fl=C.zasoby?.filtr();
  set('hpo',`${prl()}${pot(100)?.n?'„Potencjalny zysk” to jeden kurs z towarem z Twojej historii, który da temu statkowi najwięcej: Twój średni zysk na SCU razy ładownia, ale nie więcej, niż średnio bywa towaru na jednej stacji (skany kiosku, a bez nich zgłoszenia UEX)':'„Potencjalny zysk” to średnia z 15 najlepszych towarów przy obecnych cenach. Po pierwszej sprzedaży policzy się z Twojej historii'}. <span class="hja">Na żółto: Twoja prawdziwa średnia.</span> Zwrot to liczba takich kursów, po których statek się spłaci. Statki według Star Citizen Wiki, ceny z UEX.${bal!=null?` Masz <b style="color:var(--ink)">${F(bal)}</b> aUEC.`:''}`);
  const w=D.kat.filter(x=>!x.naz&&(U.bez||x.scu>0)&&(!U.cena||x.p)&&(!q||norm(x.n).includes(q))&&(U.fi==='s'?bal!=null&&x.p&&x.p<=bal:true)&&!(por&&x.id===t.id)).map(x=>{const po=pot(x.scu,dane[x.id]?.box||x.box),z=po?.z||0;return {...x,z,po,zw:z&&x.p?Math.ceil(x.p/z):null}});
  w.sort((a,b)=>U.so==='n'?a.n.localeCompare(b.n):U.so==='zal'?parseInt(b.zal)-parseInt(a.zal)||0:ROS.includes(U.so)?(a[U.so]??1e12)-(b[U.so]??1e12):(b[U.so]||0)-(a[U.so]||0));
  const c=cel(),wz=por?{scu:td.scu||0,z:sred(td.scu,td.box),po:pot(td.scu,td.box),p:ofe(t.id)?.p}:null;
  const tw=id=>{const m=moja(id);return m?`<small class="hja">Ty: ${zn(m.z)}</small>`:''};
  const roz=(a,b)=>!wz?'':a===b?'<small>tyle samo</small>':`<small class="${a>b?'plus':'minus'}">${zn(a-b)}</small>`;
  const wzor=wz?`<tr class="wz"><td>${nazW(t.name,ofe(t.id)?.str||td.str)}<small><span class="hta">zaznaczony</span></small></td><td class="r"><b>${F(wz.scu)}</b></td><td class="r ch">${td.box||'–'}</td><td class="r ch">${td.crew?E(td.crew[0]===td.crew[1]||td.crew[1]==null?td.crew[0]:td.crew.join('–')):'–'}</td><td class="r">${wz.p?F(wz.p):'–'}</td><td class="r">${wz.z?`<b class="plus">${zn(wz.z)}</b>${potT(wz.po)}`:'–'}${tw(t.id)}</td><td class="r ch">–</td><td></td></tr>`:'';
  set('hpt',w.length?`<table><thead><tr>${KOL.map(([k,n,cl])=>`<th class="${cl}"><button type="button" data-so="${k}"${ROS.includes(k)?' class="ros"':''} aria-pressed="${U.so===k}">${n}</button></th>`).join('')}<th></th></tr></thead><tbody>${wzor}${w.map(x=>{const mam=f.find(s=>s.id===x.id);return `<tr${c?.id===x.id?' class="cel"':''}><td>${nazW(x.n,x.str)}<small>${mam?`<span class="hta">${mam.own==='rent'?'wynajęty':'masz'}</span> `:!x.p?'brak zgłoszonej ceny w grze':bal==null?'':x.p>bal?`brakuje ${F(x.p-bal)} · `:'stać Cię · '}${E(x.sk)}</small></td><td class="r"><b>${F(x.scu)}</b>${roz(x.scu,wz?.scu)}</td><td class="r ch">${x.box||'–'}</td><td class="r ch">${E(x.zal||'–')}</td><td class="r">${x.p?F(x.p):'–'}</td><td class="r">${x.z?`<b class="plus">${zn(x.z)}</b>${potT(x.po)}${roz(x.z,wz?.z)}`:'–'}${tw(x.id)}</td><td class="r ch">${x.zw?`${F(x.zw)} ${odm(x.zw,'kurs','kursy','kursów')}`:'–'}</td><td class="r">${c?.id===x.id?'<button type="button" data-cu="1">Usuń cel</button>':mam&&mam.own!=='rent'?'':`<button type="button" data-ce="${E(x.id)}" aria-label="Ustaw cel: ${E(x.n)}">Ustaw cel</button>`}</td></tr>`}).join('')}</tbody></table>`:'<p class="hmu dim">Żaden statek nie pasuje do tych filtrów.</p>');
}

// ---------- starsze transakcje: po jednej, gracz wybiera statek, a log gry podpowiada
let TR=null,trK=null,trB='';
const godz=t=>new Date(t).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'}),nzw=id=>C.docs['ships/'+id]?.name||D?.kat?.find(x=>x.id===id)?.n||id;
async function wczTr(){try{TR=await C.api('/api/transakcje-statki');trB='';if(!TR.some(e=>e.k===trK))trK=(TR.find(e=>!e.st)||TR.at(-1))?.k||null}catch{trB='Nie udało się pobrać transakcji. Zamknij panel i otwórz go ponownie.'}rysTr()}
function rysTr(){
  if(!TR){set('htk',`<p class="hmu dim">${trB||'Wczytuję transakcje…'}</p>`);set('htl','');return}
  const e=TR.find(x=>x.k===trK),i=TR.indexOf(e),bez=TR.filter(x=>!x.st).length,f=flota();
  if(!e){set('htk','<p class="hmu dim">Nie ma jeszcze żadnych transakcji.</p>');set('htl','');return}
  const st=f.map(x=>({id:x.id,n:x.name,scu:dane[x.id]?.scu}));for(const s of [e.przed,e.po])if(s&&!st.some(x=>x.id===s.id))st.push({id:s.id,n:s.n,scu:ofe(s.id)?.scu});
  st.sort((a,b)=>(b.id===e.pod)-(a.id===e.pod));
  const roz=e.przed&&e.po&&e.przed.id!==e.po.id;
  set('htk',`<p class="hmu dim">${bez?`Do sprawdzenia: <b style="color:var(--ink)">${bez}</b> z ${TR.length}`:'Wszystko sprawdzone. Kliknij transakcję na liście, żeby zmienić statek.'}</p><i class="hpa" style="--q:${((TR.length-bez)/TR.length*100).toFixed(1)}%"></i>${trB?`<p class="hmu warn" role="alert">${trB}</p>`:''}
<div class="hka"><h3>${e.kup?'Kupno':'Sprzedaż'}: ${F(e.q)} SCU ${E(e.n)}</h3><p class="dim">${kiedy(e.t)} · ${E(e.m)} · ${zn(e.v)} aUEC</p>
<ul class="hsl"><li>${e.przed?`Przyleciałeś: <b>${E(e.przed.n)}</b>, ${e.przed.od?'wylot ':''}${godz(e.przed.t)}`:'Log gry nie ma przylotu przed tą transakcją.'}</li><li>${e.po?`Odleciałeś: <b>${E(e.po.n)}</b>, ${godz(e.po.t)}`:'Log gry nie ma odlotu po tej transakcji.'}</li></ul>${roz?`<p class="zl">${e.kup?'Statki się różnią. Kupiony towar odlatuje tym drugim.':'Statki się różnią. Sprzedany towar przyleciał tym pierwszym.'}</p>`:''}
<p style="margin-top:12px"><b>Którym statkiem był ten ładunek?</b></p><div class="wyb">${st.map(s=>`<button type="button" data-st="${E(s.id)}" aria-pressed="${s.id===e.st}"${s.id===e.pod?' class="main"':''}>${E(s.n)}<small>${s.id===e.pod?'podpowiedź z logu gry':s.scu!=null&&e.q>s.scu?`mieści tylko ${F(s.scu)} SCU`:s.scu!=null?`ładownia ${F(s.scu)} SCU`:''}</small></button>`).join('')}<button type="button" data-st="?" aria-pressed="${e.st==='?'}">Nie wiem<small>nie licz do żadnego</small></button></div>
<div class="nw"><button type="button" data-id="-1"${i<1?' disabled':''}>Poprzednia</button><button type="button" data-id="1"${i>TR.length-2?' disabled':''}>Następna</button></div></div>`);
  set('htl',`<table><thead><tr><th>Transakcja</th><th>Statek</th></tr></thead><tbody>${TR.map(x=>`<tr${x.k===trK?' class="on"':''}><td><button type="button" data-k="${E(x.k)}">${x.kup?'Kupno':'Sprzedaż'}: ${F(x.q)} SCU ${E(x.n)}<small>${kiedy(x.t)} · ${E(x.m)}</small></button></td><td>${!x.st?'<span class="zl">do sprawdzenia</span>':x.st==='?'?'<span class="dim">nie wiem</span>':E(nzw(x.st))}</td></tr>`).join('')}</tbody></table>`);
}
let trZ=false;
str.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!TR)return;const d=b.dataset,i=TR.findIndex(x=>x.k===trK),gora=()=>{rysTr();$('htk').focus({preventScroll:true});str.scrollTop=0;str.firstElementChild.scrollTop=0};
  if(d.k){trK=d.k;gora()}
  else if(d.id){trK=TR[i+ +d.id]?.k||trK;gora()}
  else if(d.st&&!trZ){const x=TR[i];trZ=true;
    try{await C.api('/api/transakcja-statek',{k:x.k,st:d.st});x.st=d.st;trB='';klD='';trK=(TR.slice(i+1).find(q=>!q.st)||TR.find(q=>!q.st)||x).k;pobierz()}
    catch{trB='Nie udało się zapisać. Spróbuj ponownie.'}trZ=false;gora()}
});
document.addEventListener('click',e=>{if(e.target.closest?.('[data-szuf=hstr]')){TR=null;trK=null;rysTr();wczTr()}});

// ---------- całość
// statki widziane w grze, o których gracz jeszcze nie zdecydował; statki znanych innych graczy odpadają
C.wykryte=()=>{const v=C.live?.status==='ok'?C.live.veh:null,w=v?.id?[{id:v.id,name:v.name}]:[];for(const x of C.log?.statki||[])if(x.id!==v?.id&&!x.czyj)w.push(x);return w.filter(x=>!C.docs['ships/'+x.id])};
C.hangar=()=>{
  if(!H.gotowe||!C.docs)return;const f=flota(),v=zywy();
  if(!f.some(x=>x.id===U.wyb))U.wyb=(f.find(x=>x.id===v?.id)||f.find(x=>x.id===wH())||f[0])?.id||null;
  if(aktywna()){pobierz();C.zasoby?.pobierz();f.forEach(x=>czytaj(x.id))}
  lewa(f);if(!aktywna())return;
  const x=f.find(q=>q.id===U.wyb);srodek(x);prawa(x);porownaj();
};
const lista=async()=>{if(kat)return;try{kat=await C.api('/api/statki');$('hdl').innerHTML=kat.map(k=>`<option value="${E(k.name)}">`).join('')}catch{kom('Lista statków jeszcze się pobiera. Spróbuj za chwilę.')}};
C.dodajStatek=()=>{location.hash='hangar';setTimeout(()=>{if($('hdo').hidden)$('hdb').click();$('hdn').focus()},60)}; // z pola „Statek” w Handlu
$('hdb').addEventListener('click',()=>{const o=$('hdo').hidden;$('hdo').hidden=!o;$('hdb').setAttribute('aria-expanded',String(o));if(o){lista();$('hdn').focus()}});
$('hdo').addEventListener('submit',async e=>{e.preventDefault();await lista();const q=$('hdn').value.trim().toLowerCase();if(!q||!kat)return;
  const t=kat.filter(k=>k.name.toLowerCase()===q),h=t.length?t:kat.filter(k=>q.split(/\s+/).every(w=>k.name.toLowerCase().includes(w)));
  if(h.length!==1){kom(h.length?`Pasuje kilka statków: ${h.slice(0,6).map(k=>k.name).join(', ')}. Wybierz jeden z listy.`:'Nie znam takiego statku. Wybierz go z listy podpowiedzi.');return}
  const k=h[0],s=C.docs['ships/'+k.id];U.wyb=k.id;zapU();if(s&&s.own!=='no'){C.hangar();kom('Ten statek już jest na liście.');return}
  $('hdn').value='';$('hdo').hidden=true;$('hdb').setAttribute('aria-expanded','false');zapisz(k.id,{id:k.id,name:k.name,own:$('hdw').value,added:Date.now()})});
let pomZ=false;async function ustPom(n){if(pomZ)return;pomZ=true;try{await C.put([['state/hangar',{...C.docs['state/hangar'],pomin:n}]])}catch{}pomZ=false;C.hangar()}
$('hpa').addEventListener('click',e=>{const p=e.target.dataset?.pom;if(p!=null)ustPom(+p)});
const ustCel=async c=>{try{const s={...C.docs['state/hangar'],cel:c};await C.put([['state/hangar',s]])}catch(e){kom(e.pokaz||'Nie udało się zapisać zmiany.')}C.hangar()};
$('hs1').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.s){U.wyb=d.s;wiecej=false;zapU();fok=true;C.hangar();document.querySelector('#hs2 .hsc').scrollTop=0;if(innerWidth<760)$('hs2').scrollIntoView()}
  else if(d.o){if(d.o!=='no')U.wyb=d.l;zapisz(d.l,{id:d.l,name:d.n,own:d.o,added:Date.now()})}
  else if(d.gd){location.hash='mapa';C.mapa?.stacja(null,+d.gd)}
  else if(d.cu)ustCel(null)});
$('hs2').addEventListener('keydown',e=>{if(e.target.dataset?.t&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const i=TABY.findIndex(t=>t[0]===U.tab);U.tab=TABY[(i+(e.key==='ArrowRight'?1:TABY.length-1))%TABY.length][0];zapU();fokT=true;C.hangar()}});
$('hs2').addEventListener('click',async e=>{const b=e.target.closest('button'),x=C.docs['ships/'+U.wyb];if(!b||!x)return;const a=b.dataset.a;
  if(a==='otworz')location.hash='handel';
  else if(b.dataset.gd){location.hash='mapa';C.mapa?.stacja(null,+b.dataset.gd)}
  else if(b.dataset.t){U.tab=b.dataset.t;zapU();fokT=true;C.hangar()}
  else if(a==='handel'){b.disabled=true;try{await C.api('/api/statek-tras',{id:x.id});await C.wczytaj();location.hash='handel'}catch(r){kom(r.message)}b.disabled=false;C.hangar()}
  else if(a==='mapa'){const z=D?.zas?.[x.id];if(z){location.hash='mapa';C.mapa?.stacja(z.sys,z.t)}}
  else if(a==='wlas')zapisz(x.id,{...x,own:x.own==='rent'?'own':'rent'});
  else if(a==='usun'){if(Date.now()-usun>4e3){usun=Date.now();b.textContent='Na pewno usunąć?';setTimeout(()=>{if(b.isConnected)b.textContent='Usuń z listy'},4e3)}else{usun=0;zapisz(x.id,null)}}
});
$('hs3').addEventListener('click',async e=>{const b=e.target.closest('button'),x=C.docs['ships/'+U.wyb];if(!b||!x)return;const a=b.dataset.a;
  if(b.dataset.w){wiecej=!wiecej;C.hangar()}
});
sz.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.f){if(d.f==='b')U.bez=!U.bez;else if(d.f==='c')U.cena=!U.cena;else if(d.f==='v')U.por=!U.por;else U.fi=d.f;zapU();porownaj()}
  else if(d.so){U.so=d.so;zapU();porownaj();sz.querySelector(`[data-so="${d.so}"]`)?.focus({preventScroll:true})}
  else if(d.ce){const x=ofe(d.ce);if(x)ustCel({id:x.id,n:x.n})}else if(d.cu)ustCel(null)});
$('hsq').addEventListener('input',porownaj);
document.addEventListener('click',e=>{if(e.target.closest?.('[data-szuf=hpor]'))setTimeout(porownaj)});
// kolumny sięgają do dołu okna, tak jak w Handlu
const mierz=()=>{const o=$('hkl'),r=o.getBoundingClientRect();if(!r.width)return;const v=Math.ceil(r.top+scrollY+14)+'px';if(o.style.getPropertyValue('--hg')!==v)o.style.setProperty('--hg',v)};
{const ro=new ResizeObserver(mierz);for(const e of [$('hpa'),document.querySelector('nav')])ro.observe(e);addEventListener('resize',mierz);addEventListener('hashchange',()=>setTimeout(()=>{mierz();C.hangar()}))}
C.hangar.przyklad=przyklad;C.hangar.widok=widok;Object.defineProperty(C.hangar,'D',{get:()=>D});
C.hangar();
});
