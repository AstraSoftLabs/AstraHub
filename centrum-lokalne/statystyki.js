// Zakładka „Statystyki”: ile zarabia każdy towar, po ile gracz go kupuje i sprzedaje i na których stacjach.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H)return;
const {E,F}=H,last={},set=(id,h)=>{if(last[id]!==h){last[id]=h;$(id).innerHTML=h}};
const zn=n=>(n>0?'+':n<0?'−':'')+F(Math.abs(Math.round(n))),pr=x=>(x>0?'+':x<0?'−':'')+Math.abs(Math.round(x))+'%',kl=x=>x>0?'plus':x<0?'minus':'';
const data=t=>new Date(t).toLocaleString('pl-PL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
const odm=(n,a,b,c)=>n===1?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;

const st=document.createElement('style');st.textContent=`
#hst{zoom:var(--sk)}body:not([data-tab=statystyki])>#hst{display:none}#hst.band>div{max-width:2260px;background:none;border:0;padding:0;border-radius:0}
#hst .pz{padding:18px 20px}#hst h1{font-size:30px}#hst h2{font-size:26px;margin:0}#hst h3{font-size:19px;margin:0}
#szg{display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:space-between}#hok{display:flex;border:1px solid var(--line);border-radius:8px;overflow:hidden}#hok button{border:0;border-radius:0;min-height:40px;padding:4px 16px;color:var(--dim);font-weight:600}#hok button[aria-pressed=true]{background:var(--cyan);color:var(--dark)}#hok button:focus-visible{outline-offset:-3px}
.skf{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px}.skf>div{border:1px solid var(--line);border-radius:10px;background:linear-gradient(180deg,#18244a,#0f1836);padding:10px 14px}.skf>div:first-child{border-color:var(--coral)}
.skf span{display:block;font-size:15px;color:var(--dim)}.skf b{display:block;font-size:27px;line-height:1.15;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.skf>div:first-child b{color:var(--coral)}.skf small{display:block;font-size:14px;color:var(--dim)}
#hko{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:14px;margin-top:14px}#hko>section{display:flex;flex-direction:column}.sps{overflow:auto;overscroll-behavior:contain;flex:1 1 0;margin-right:-12px;padding-right:12px;scrollbar-color:var(--line) #0000}
#hst table{margin:0;font-variant-numeric:tabular-nums}#hst thead th{background:#0a1022;padding:8px 10px 8px 0;font-size:14px}#sli thead th{position:sticky;top:0;z-index:1}#hst td{padding:0 10px 0 0;height:44px;font-size:16px}#hst td small{display:block;font-size:13px;font-weight:400;color:var(--dim)}
#sli th button{all:unset;cursor:pointer;color:inherit}#sli th button:hover,#sli th button[aria-pressed=true]{color:var(--ink)}#sli th button[aria-pressed=true]::after{content:' ↓'}#sli th button:focus-visible{outline:3px solid var(--cyan)}
#htb tr{cursor:pointer}#htb td{height:58px;font-size:17px}#htb tr:hover{background:#18244a99}#htb tr.on{background:linear-gradient(90deg,#ff8f6b3d,#18244a80);box-shadow:inset 4px 0 var(--coral)}
#htb td:first-child button{all:unset;cursor:pointer;display:block;width:100%;padding:6px 0 6px 12px;font-weight:600;line-height:1.2;box-sizing:border-box}#htb td:first-child button:focus-visible{outline:3px solid var(--cyan);outline-offset:-3px}#htb td:nth-child(2){font-weight:700}
#htb i{display:block;height:5px;margin:5px 12px 0 0;border-radius:3px;background:#22304f}#htb i::before{content:'';display:block;height:100%;width:var(--q);border-radius:3px;background:var(--coral)}
.smi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 28px;margin-top:18px}#sde h3{margin-top:18px}#sde .smi h3,#sde .wyk h3{margin-top:0}#sde td b{font-weight:600}#sde .naj{margin-left:8px;font-size:12px;font-weight:500;color:var(--cyan);border:1px solid #3c7f8c;border-radius:99px;padding:1px 8px;white-space:nowrap}
#sde .uw{font-size:15px;color:var(--sand);margin-top:12px}.spk{color:var(--coral)}.sps2{color:var(--cyan)}
@media(min-width:1180px){#hst>div{display:flex;flex-direction:column;height:calc((100dvh - var(--sg,60px))/var(--sk) - 20px);min-height:640px}#hko{flex:1 1 0;min-height:0}}
@media(max-width:1179px){#hko{grid-template-columns:minmax(0,1fr)}.sps{flex:none}}
.shg{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:8px 16px}#ssy{border-width:1px;font-size:15px;min-height:36px;padding:4px 12px}#ssk:empty{display:none}
@media(max-width:760px){.skf{grid-template-columns:repeat(2,minmax(0,1fr))}.smi{grid-template-columns:minmax(0,1fr)}#hok{width:100%}#hok button{flex:1;padding:4px 6px}#sli :is(th,td):nth-child(n+5){display:none}#shi :is(th,td):nth-child(n+6){display:none}}`;
document.head.append(st);

const KOL=[['n','Towar'],['z','Zysk'],['zs','Na SCU'],['mr','Marża'],['sq','Sprzedane'],['k','Śr. kupno'],['s','Śr. sprzedaż']],OKR=[['all','Wszystko'],['30','30 dni'],['7','7 dni'],['1','Dziś']];
const sek=document.createElement('section');sek.className='band zk';sek.id='hst';
sek.innerHTML=`<div>
<section class="pz" aria-labelledby="sth"><div id="szg"><h1 id="sth">Statystyki handlu</h1><span class="prl" id="spr" hidden>Przykład, zniknie po zamknięciu samouczka</span><div id="hok" role="group" aria-label="Okres">${OKR.map(([k,n])=>`<button type="button" data-ok="${k}">${n}</button>`).join('')}</div></div><div class="skf" id="ssm"></div></section>
<div id="hko"><section class="pz" id="sli" aria-labelledby="slh"><h2 id="slh">Towary</h2><div class="sps" style="margin-top:10px"><table><thead><tr>${KOL.map(([k,n],i)=>`<th${i?' class="r"':' style="padding-left:12px"'}><button type="button" data-ss="${k}">${n}</button></th>`).join('')}</tr></thead><tbody id="htb"></tbody></table><p class="zpu" id="slp" hidden></p></div>
<p class="dim" style="font-size:14px;margin-top:10px">Zysk to przychód ze sprzedaży minus średni koszt zakupu z opłatami za załadunek. Liczy się w dniu sprzedaży. Towar stracony ze zniszczonym statkiem obniża zysk o swój koszt.</p></section>
<section class="pz"><div class="sps" id="sde"><h2 id="sdn"></h2><div class="skf" id="sdk"></div><p class="uw" id="sdu" hidden></p>
<div class="wyk"><section><div class="gl"><h3>Ceny za SCU</h3><div class="leg"><span><i style="background:#f0694a"></i>kupno</span><span><i style="background:#35a7b8"></i>sprzedaż</span></div></div><div class="wk" id="sw1"></div></section><section><div class="gl"><h3>Zysk z kolejnych sprzedaży</h3></div><div class="wk" id="sw2"></div></section></div>
<div class="smi"><section><h3>Gdzie kupowałeś</h3><div id="smk"></div></section><section><h3>Gdzie sprzedawałeś</h3><div id="sms"></div></section></div>
<div class="shg"><h3>Transakcje</h3><button type="button" id="ssy" data-dym="Porównuje dziennik z logiem gry i dopisuje brakujące transakcje. Po starcie panelu dzieje się to samo z siebie.">Synchronizuj z grą</button></div><p id="ssk" class="dim" role="status"></p><div id="shi"></div></div></section></div></div>`;
($('zas')||$('live')).after(sek);

let U={ok:'all',so:'z',n:null};try{U={...U,...JSON.parse(localStorage.getItem('sc-statystyki')||'{}')}}catch{}
if(!OKR.some(o=>o[0]===U.ok))U.ok='all';if(!KOL.some(o=>o[0]===U.so))U.so='z';
const zapU=()=>{try{localStorage.setItem('sc-statystyki',JSON.stringify(U))}catch{}};
let D=null,G=null,kiedy=0,trwa=false,blad='';
const aktywna=()=>document.body.dataset.tab==='statystyki';
const od=()=>PR||U.ok==='all'?0:U.ok==='1'?new Date().setHours(0,0,0,0):Date.now()-U.ok*864e5;
// na czas samouczka: wymyślone transakcje, gdy gracz nie ma żadnych, albo cały okres, gdy w wybranym nic nie ma; nic się nie zapisuje
let PR=null;const dane=()=>PR?.D||D;
function wzor(){
  const tr=[],t0=Date.now()-6*864e5,mag={};
  // [towar, skąd, dokąd, SCU, cena kupna, cena sprzedaży, godzina od początku]
  for(const [n,a,b,q,k,s,h] of [['Medical Supplies','MIC-L1','ARC-L5',96,3700,5200,0],['Laranite','HUR-L1','CRU-L1',64,7300,7900,20],['Medical Supplies','MIC-L2','HUR-L5',128,3600,5000,44],['Medical Supplies','ARC-L2','ARC-L5',96,4300,5300,70],['Laranite','HUR-L1','ARC-L5',96,7500,8300,92],['Medical Supplies','MIC-L2','CRU-L1',192,3550,5400,118]]){
    const op=q*20,kosz=q*k+op,at=t0+h*36e5;tr.push({n,m:a,at,kup:true,q,cena:k,op,z:0,zq:0,k:0},{n,m:b,at:at+54e5,kup:false,q,cena:s,op:0,z:q*s-kosz,zq:q,k:kosz})}
  return {tr,mag};
}
function przyklad(wl){
  if(!wl){if(PR){U.n=PR.n;PR=null;rysuj()}return}
  if(PR||!D||D.tr.some(e=>e.at>=od()))return;PR={n:U.n,D:D.tr.length?null:wzor()};rysuj();
}
// podsumowanie listy transakcji: zysk tylko z tej części sprzedaży, której koszt zakupu jest znany
function suma(l,str=[]){
  const w={l,str,sk:0,sn:0,kq:0,kkw:0,sq:0,skw:0,op:0,z:0,zq:0,kosz:0,at:0};
  for(const e of l){w.op+=e.op;w.at=Math.max(w.at,e.at);if(e.kup){w.kq+=e.q;w.kkw+=e.cena*e.q}else{w.sq+=e.q;w.skw+=e.cena*e.q;w.z+=e.z;w.zq+=e.zq;w.kosz+=e.k}}
  for(const e of str){w.sk+=e.k;w.sn+=e.q;w.at=Math.max(w.at,e.at)}w.z-=w.sk;w.kosz+=w.sk; // towar ze zniszczonego statku obniża zysk o swój koszt
  w.k=w.kq?w.kkw/w.kq:null;w.s=w.sq?w.skw/w.sq:null;w.ma=w.zq>0||w.sk>0;w.zs=w.zq>0?w.z/w.zq:null;w.mr=w.kosz>0?w.z/w.kosz*100:null;return w;
}
const kaf=l=>l.map(([n,w,d])=>`<div><span>${n}</span><b>${w}</b><small>${d||''}</small></div>`).join('');
const tran=n=>`${F(n)} ${odm(n,'transakcja','transakcje','transakcji')}`;
function rysuj(){
  sek.querySelectorAll('[data-ok]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ok===(PR?'all':U.ok))));$('spr').hidden=!PR?.D;
  sek.querySelectorAll('[data-ss]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ss===U.so)));
  const gr=od(),l=(dane()?.tr||[]).filter(e=>e.at>=gr),w={},ss=(dane()?.straty||[]).filter(e=>e.at>=gr);for(const e of ss)w[e.n]??=[];for(const e of l)(w[e.n]??=[]).push(e);
  const T=Object.entries(w).map(([n,x])=>({n,...suma(x,ss.filter(e=>e.n===n))})),R=suma(l,ss),naj=T.filter(x=>x.ma).sort((a,b)=>b.z-a.z)[0],mx=Math.max(1,...T.map(x=>x.z));
  set('ssm',kaf([['Zysk z handlu',R.ma?zn(R.z):'–',R.sk?`w tym straty ${zn(-R.sk)}`:l.length?tran(l.length):''],['Zysk na SCU',R.zs!=null?zn(R.zs):'–',R.mr!=null?`marża ${pr(R.mr)}`:''],['Sprzedane SCU',F(R.sq),R.op?`opłaty ${F(R.op)} aUEC`:''],['Najlepszy towar',naj?E(naj.n):'–',naj?`${zn(naj.z)} aUEC`:'']]));
  T.sort((a,b)=>U.so==='n'?a.n.localeCompare(b.n,'pl-PL'):(b[U.so]??-1e15)-(a[U.so]??-1e15));
  if(!T.some(x=>x.n===U.n))U.n=naj?.n||T[0]?.n||null;
  set('htb',T.map(x=>`<tr data-n="${E(x.n)}"${x.n===U.n?' class="on"':''}><td><button type="button"${x.n===U.n?' aria-current="true"':''}>${E(x.n)}<i style="--q:${x.ma?Math.max(0,x.z/mx*100).toFixed(1):0}%"></i></button></td><td class="r ${x.ma?kl(x.z):''}">${x.ma?zn(x.z):'–'}</td><td class="r">${x.zs!=null?zn(x.zs):'–'}</td><td class="r">${x.mr==null?'–':pr(x.mr)}</td><td class="r">${F(x.sq)}<small>SCU</small></td><td class="r">${x.k==null?'–':F(Math.round(x.k))}</td><td class="r">${x.s==null?'–':F(Math.round(x.s))}</td></tr>`).join(''));
  $('slh').textContent=`Towary (${T.length})`;$('slp').hidden=!!T.length;
  $('slp').textContent=!D?blad||'Wczytuję transakcje…':D.tr.length?'W tym okresie nie ma transakcji. Wybierz dłuższy.':'Statystyki pojawią się po pierwszym zakupie albo sprzedaży.';
  towar(T.find(x=>x.n===U.n));
}
// stacje jednego towaru; najlepsza to najniższa średnia cena kupna albo najwyższa sprzedaży
function miejsca(id,l,kup){
  const w={};for(const e of l)if(e.kup===kup){const x=w[e.m]??={m:e.m,n:0,q:0,kw:0,at:0};x.n++;x.q+=e.q;x.kw+=e.cena*e.q;x.at=Math.max(x.at,e.at)}
  const L=Object.values(w).map(x=>({...x,c:x.kw/x.q})).sort((a,b)=>kup?a.c-b.c:b.c-a.c);
  set(id,L.length?`<table><thead><tr><th>Miejsce</th><th class="r">SCU</th><th class="r">Śr. cena</th></tr></thead><tbody>${L.map((x,i)=>`<tr><td><b>${E(x.m)}</b>${L.length>1&&Math.round(x.c)===Math.round(L[0].c)&&Math.round(L.at(-1).c)!==Math.round(L[0].c)?`<span class="naj">${kup?'najtaniej':'najdrożej'}</span>`:''}<small>${tran(x.n)}, ostatnio ${data(x.at)}</small></td><td class="r">${F(x.q)}</td><td class="r">${F(Math.round(x.c))}</td></tr>`).join('')}</tbody></table>`:`<p class="dim" style="padding:12px 0">${kup?'Brak zakupów w tym okresie.':'Brak sprzedaży w tym okresie.'}</p>`);
}
function towar(x){
  $('sde').hidden=!x;if(!x)return;
  $('sdn').textContent=x.n;const mg=dane().mag[x.n]||0;
  set('sdk',kaf([['Zysk',x.ma?zn(x.z):'–',tran(x.l.length)],['Zysk na SCU',x.zs!=null?zn(x.zs):'–',x.mr!=null?`marża ${pr(x.mr)}`:''],['Kupione SCU',F(x.kq),x.k!=null?`średnio po ${F(Math.round(x.k))}`:''],['Sprzedane SCU',F(x.sq),x.s!=null?`średnio po ${F(Math.round(x.s))}`:'']]));
  const bez=x.sq-x.zq,uw=[x.sk?`Przepadło ze zniszczonym statkiem: ${F(x.sn)} SCU, koszt ${F(x.sk)} aUEC.`:'',mg?`Jeszcze niesprzedane: ${F(mg)} SCU.`:'',bez>0?`Dla ${F(bez)} sprzedanych SCU nie znam kosztu zakupu, więc nie wliczam ich do zysku.`:''].filter(Boolean).join(' ');$('sdu').hidden=!uw;$('sdu').textContent=uw;
  const sp=[...x.l.filter(e=>!e.kup&&e.zq),...x.str.map(e=>({...e,z:-e.k,m:'Statek zniszczony'}))].sort((a,b)=>a.at-b.at);
  !x.l.length?H.pusty('sw1','W tym okresie nie ma transakcji.'):H.wykres('sw1',{typ:'linia',serie:[[true,'#f0694a'],[false,'#35a7b8']],opis:'Ceny kupna i sprzedaży: '+x.n,p:x.l.map(e=>({t:e.at,y:e.cena,k:e.kup,tip:[F(Math.round(e.cena))+' aUEC za SCU',(e.kup?'Kupno':'Sprzedaż')+' '+F(e.q)+' SCU',e.m,data(e.at)]}))});
  sp.length?H.wykres('sw2',{typ:'slupki',zero:true,opis:'Zysk z kolejnych sprzedaży: '+x.n,p:sp.map(e=>({t:e.at,y:e.z,tip:[zn(e.z)+' aUEC',F(e.q)+' SCU',e.m,data(e.at)]}))}):H.pusty('sw2','Wykres pojawi się po pierwszej sprzedaży.');
  miejsca('smk',x.l,true);miejsca('sms',x.l,false);
  set('shi',`<table><thead><tr><th>Kiedy</th><th>Rodzaj</th><th>Miejsce</th><th class="r">SCU</th><th class="r">Cena za SCU</th><th class="r">Opłata</th><th class="r">Zysk</th></tr></thead><tbody>${[...x.l,...x.str.map(e=>({...e,str:1}))].sort((a,b)=>b.at-a.at).slice(0,200).map(e=>e.str?`<tr><td>${data(e.at)}</td><td class="minus">Strata</td><td>Statek zniszczony</td><td class="r">${F(e.q)}</td><td class="r">–</td><td class="r">–</td><td class="r minus">${zn(-e.k)}</td></tr>`:`<tr><td>${data(e.at)}</td><td class="${e.kup?'spk':'sps2'}">${e.kup?'Kupno':'Sprzedaż'}</td><td>${E(e.m)}</td><td class="r">${F(e.q)}</td><td class="r">${F(Math.round(e.cena))}</td><td class="r">${e.op?F(e.op):'–'}</td><td class="r ${e.zq?kl(e.z):''}">${e.zq?zn(e.z):'–'}</td></tr>`).join('')}</tbody></table>`);
}
async function pobierz(){
  if(trwa||G===H.G&&D&&Date.now()-kiedy<6e4||!D&&Date.now()-kiedy<5e3)return;trwa=true;const g=H.G;
  try{D=await C.api('/api/statystyki');G=g;blad=''}catch(e){blad=e.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':'Nie udało się wczytać statystyk. Spróbuję ponownie za chwilę.'}
  kiedy=Date.now();trwa=false;rysuj();
}
// ręczne porównanie dziennika z logiem gry
let sskT=0;
$('ssy').addEventListener('click',async()=>{const b=$('ssy'),m=(t,ms)=>{clearTimeout(sskT);$('ssk').textContent=t;if(ms)sskT=setTimeout(()=>{$('ssk').textContent=''},ms)};b.disabled=true;m('Porównuję dziennik z logiem gry…');
  try{const w=await C.api('/api/synchro',{});await C.wczytaj();
    m((w.dopisane||w.poprawione?`Z logu gry: dopisane transakcje ${w.dopisane}, poprawione ${w.poprawione}.`:'Dziennik zgadza się z logiem gry. Transakcje z ostatniej minuty panel dopisuje sam.')+(w.nieznane?` Bez nazwy towaru zostało: ${w.nieznane}. Spróbuj za minutę.`:''),2e4)}
  catch(x){m(x.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':x.message,2e4)}b.disabled=false});
$('hok').addEventListener('click',e=>{const k=e.target.dataset.ok;if(k){U.ok=k;zapU();rysuj()}});
sek.querySelector('#sli thead').addEventListener('click',e=>{const k=e.target.dataset.ss;if(k){U.so=k;zapU();rysuj()}});
$('htb').addEventListener('click',e=>{const n=e.target.closest('tr')?.dataset.n;if(!n)return;const f=e.target.closest('button');U.n=n;zapU();rysuj();$('sde').scrollTop=0;if(f)$('htb').querySelector('tr.on button')?.focus({preventScroll:true});if(innerWidth<1180)$('sde').scrollIntoView()});
new ResizeObserver(()=>{sek.style.setProperty('--sg',$('zk').getBoundingClientRect().height+'px');if(aktywna()&&D)rysuj()}).observe(sek);
const krok=()=>{if(H.gotowe&&aktywna())pobierz()};
C.statystyki={przyklad,get D(){return D}};
setInterval(krok,1000);addEventListener('hashchange',()=>{if(aktywna()&&D)rysuj();krok()});krok();
});
