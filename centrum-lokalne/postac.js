// Zakładka „Postać”: stan postaci, historia salda, zlecenia i reputacja w układzie takim jak Handel.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C?.H,$=i=>document.getElementById(i);if(!H||!$('han'))return;
const {E,F}=H,last={},set=(id,h)=>{if(last[id]!==h){last[id]=h;$(id).innerHTML=h}};
const N=(x,d=0)=>x==null?'–':Number(x).toLocaleString('pl-PL',{maximumFractionDigits:d,useGrouping:'always'});
const zn=n=>(n>0?'+':n<0?'−':'')+F(Math.abs(Math.round(n)));
const kiedy=t=>new Date(t).toLocaleString('pl-PL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'}),godz=t=>new Date(t).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'}),dzien=t=>new Date(t).toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'numeric'});
const czasGry=ms=>{const m=Math.round(ms/6e4);return m<60?m+' min':Math.floor(m/60)+' h '+m%60+' min'};

const st=document.createElement('style');st.textContent=`
#pos{zoom:var(--sk)}body:not([data-tab=postac])>#pos{display:none}#pos.band>div{max-width:2260px;background:none;border:0;padding:0;border-radius:0}
#ppa{display:flex;flex-wrap:wrap;align-items:center;gap:8px 28px;padding:12px 20px;margin-bottom:14px;font-size:16px;color:var(--dim);min-height:64px}#ppa b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}#ppa .kr{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:600}#ppa .kr::before{content:'';width:11px;height:11px;border-radius:50%;background:#ffb52e}#ppa .kr.ok::before{background:#5fe3a1;box-shadow:0 0 0 4px #5fe3a130}#pos .zl,#ppa .zl b{color:#ffb52e}#ppa span:empty{display:none}
#pos button{border-width:1px;font-size:15px;min-height:38px;padding:4px 14px}#pos h2{margin:0;font-size:26px}#pos h3{margin:22px 0 0;font-size:19px;line-height:1.25}
#pkl{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.3fr) minmax(0,1fr);gap:14px;align-items:start}#pkl>section{padding:18px 20px;display:flex;flex-direction:column}
@media(min-width:1180px){#pkl>section{height:calc((100dvh - var(--hg,140px))/var(--sk));min-height:480px}}
@media(max-width:1179px){#pkl{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#ps2{grid-column:1/-1;grid-row:2}}@media(max-width:760px){#pkl{grid-template-columns:minmax(0,1fr)}#ps2{grid-row:auto}}
#pid{display:grid;grid-template-columns:96px minmax(0,1fr);gap:16px;align-items:center;border:1px solid var(--line);border-radius:12px;background:linear-gradient(180deg,#18244a,#0c1430);padding:14px 16px 0;overflow:hidden}#pid svg{display:block;width:96px;height:auto}#pid>div{padding-bottom:14px}#pid h2{overflow-wrap:anywhere;line-height:1.15}#pid p{font-size:15px;line-height:1.4;color:var(--dim);margin-top:4px}
#pos .hdl{margin-top:8px}#pos .hdl.je{grid-template-columns:minmax(0,1fr)}
#ptb{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--line);margin-bottom:14px}#ptb button{border:0;border-radius:6px 6px 0 0;color:var(--dim);font-weight:600;font-size:17px;min-height:42px}#ptb button[aria-selected=true]{color:var(--ink);box-shadow:inset 0 -3px var(--coral)}#ptb button:focus-visible{outline-offset:-3px}
#pok{display:flex;border:1px solid var(--line);border-radius:8px;overflow:hidden;width:max-content;max-width:100%}#pok button{border:0;border-radius:0;color:var(--dim);font-weight:600}#pok button[aria-pressed=true]{background:var(--cyan);color:var(--dark)}#pok button:focus-visible{outline-offset:-3px}
#pos table{margin:0;font-variant-numeric:tabular-nums}#pos th{font-size:14px;padding:6px 10px 6px 0}#pos td{padding:8px 10px 8px 0;font-size:16px;line-height:1.25}#pos td small{display:block;font-size:13px;color:var(--dim)}#pos :is(td,th):last-child{padding-right:0}#pos td:first-child{white-space:nowrap}#ptr :is(td,th):first-child{width:1%;padding-right:20px}#pos tr.dz td{padding-top:18px;font-size:14px;font-weight:600;color:var(--dim)}#pos #jobs td:first-child{white-space:normal}
#pos .wyk{grid-template-columns:minmax(0,1fr)}#pos .wyk h3{margin:0}#pun{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-top:16px;font-size:14px;color:var(--dim)}
@media(min-width:1561px){#ptr #psk{grid-template-columns:1fr 1.7fr .8fr 1fr}}.proz{display:flex;justify-content:space-between;flex-wrap:wrap;gap:0 10px;margin-top:2px;font-size:13px;font-variant-numeric:tabular-nums}.proz.pi{margin-top:6px;padding-top:6px;border-top:1px solid var(--line)}.proz span+span{color:var(--ink);font-weight:600;margin-left:auto}#ps3 .hz4{grid-template-columns:1fr 1fr}.pfr{border:1px solid var(--line);border-radius:10px;background:linear-gradient(180deg,#18244a,#0c1430);margin-top:8px}.pfr.ot{border-color:var(--coral)}#pos .pfr>button{all:unset;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 12px;width:100%;padding:9px 14px;cursor:pointer;font-size:16px;line-height:1.3;border-radius:10px}#pos .pfr>button:hover{background:#22305c}#pos .pfr>button:focus-visible{outline:3px solid var(--cyan);outline-offset:-3px}.pfr span{color:var(--dim);font-size:14px;text-align:right}.pfr>button b+span b{color:var(--ink);font-size:16px}.pfr .hpa{grid-column:1/-1;height:6px}.pfd{padding:2px 14px 14px}.pfd p{font-size:15px;line-height:1.4;color:var(--dim);margin-top:6px}
.pfd ol{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:6px 4px;margin:12px 0 0;padding:0}.pfd li{border-top:6px solid var(--line);padding-top:4px;font-size:14px;line-height:1.2}.pfd li.h{border-color:var(--cyan)}.pfd li.n{font-weight:700}.pfd li small{display:block;font-size:12px;color:var(--dim);font-weight:400}
.pfd form{display:flex;flex-wrap:wrap;gap:8px;align-items:end;margin-top:12px}.pfd label{flex:1 1 150px;font-size:14px;color:var(--dim)}#pos .pfd select{width:100%;height:38px;font-size:16px;border-width:1px;padding:0 8px}#prw{margin-top:10px}#kfi{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:end;margin-bottom:12px}#kfi label{font-size:14px;color:var(--dim);flex:1 1 150px}#pos #kfi select{width:100%;height:40px;font-size:16px;border-width:1px;padding:0 8px}#kfi .kch{flex:0 0 auto;display:flex;align-items:center;gap:8px;min-height:40px;font-size:15px;color:var(--ink);white-space:nowrap}#pos #kfi input{width:20px;height:20px;min-height:0;flex:none;margin:0}#ptr .kt :is(td,th):first-child{width:auto;white-space:normal;padding-right:12px}#pfw{margin-top:12px}
.hka ul{margin:8px 0 0;padding-left:18px;font-size:15px;line-height:1.4;color:var(--dim)}
/* wąskie trzy kolumny: kwoty i nazwy rang potrzebują więcej miejsca */
@media(min-width:1180px) and (max-width:1560px){#ptr .hz4{grid-template-columns:1fr 1fr}#ps1 .hdl{grid-template-columns:minmax(0,1fr)}}
@media(max-width:480px){#pos .hst2{grid-template-columns:minmax(0,1fr)}#pok{width:100%}#pok button{flex:1;padding:4px 6px}#ptb button{padding:4px 10px;font-size:16px}#pos .ch{display:none}}`;
document.head.append(st);

const HELM='<svg viewBox="0 0 220 210" aria-hidden="true"><path d="M20 210q0-62 58-72h64q58 10 58 72Z" fill="#e9d5cf"/><path d="M142 138q58 10 58 72h-62q18-36 4-72Z" fill="#a98792"/><path d="M74 210v-34h72v34Z" fill="#ff7a59"/><path d="M86 188h48v8H86Z" fill="#0a0f1f"/><rect x="72" y="122" width="76" height="24" rx="10" fill="#34456f"/><path d="M50 76q0-62 60-62t60 62q0 54-60 54T50 76Z" fill="#fff4ef"/><path d="M134 18q36 14 36 58 0 40-34 50 18-52-2-108Z" fill="#8fa0c8"/><path d="M66 74q0-32 44-32t44 32q0 34-44 34T66 74Z" fill="#1d0712"/><path d="M74 72q0-22 32-24-18 14-16 48-16-6-16-24Z" fill="#9be7ee"/></svg>';
const TABY=[['saldo','Saldo'],['zlec','Moje zlecenia'],['kon','Możliwe kontrakty'],['zak','Zakupy'],['zdarz','Zdarzenia']],OKR=[['all','Wszystko'],['30','30 dni'],['7','7 dni'],['1','Dziś']];
const sek=document.createElement('section');sek.className='band zk';sek.id='pos';
sek.innerHTML=`<div><div class="pz" id="ppa"><span class="kr" id="pp0"></span><span id="pp1"></span><span id="pp2"></span><span id="pp3" class="zl"></span></div>
<div id="pkl"><section class="pz" id="ps1" aria-label="Twoja postać"><div class="hsc"><div id="pid">${HELM}<div><h2 id="pn"></h2><p id="pst"></p></div></div><div id="pz1"></div><div id="pst2"></div></div></section>
<section class="pz" id="ps2" aria-label="Historia"><div id="ptb" role="tablist" aria-label="Historia">${TABY.map(([k,n])=>`<button type="button" role="tab" id="pt-${k}" data-t="${k}" aria-controls="ptr">${n}</button>`).join('')}</div><div class="hsc" id="ptr" role="tabpanel">
<div id="psa"><div id="pok" role="group" aria-label="Okres">${OKR.map(([k,n])=>`<button type="button" data-ok="${k}">${n}</button>`).join('')}</div><div class="hz4" id="psk"></div><div class="wyk"><section><div class="gl"><h3>Saldo w czasie</h3></div><div class="wk" id="pwy"></div></section></div><div id="phi" style="margin-top:14px"></div><div id="pun"></div></div>
<div id="pin"></div></div></section>
<section class="pz" id="ps3" aria-label="Reputacja i statystyki gry"><div class="hsc"><div id="pko"></div><h2>Reputacja</h2><p class="hmu dim" id="pro" style="margin-top:4px"></p><div id="prf"></div><div id="pgr"></div></div></section></div></div>`;
$('han').after(sek);
// zlecenia Red Wind dla rangi rysuje strona główna, więc tabela jest tu tylko przeniesiona; zwinięta wraca do ukrytej sekcji, bo strona dalej ją wypełnia
const zlecRW=document.createElement('div');{const tb=$('jobs').closest('table'),op=tb.nextElementSibling;op.className='hmu dim';op.style.marginTop='10px';tb.style.marginTop='14px';zlecRW.append(tb,op);$('wind').append(zlecRW);$('pun').append($('undo'));$('undo').insertAdjacentHTML('afterend','<span id="puo"></span>')}

let U={t:'saldo',ok:'all'};try{U={...U,...JSON.parse(localStorage.getItem('sc-postac')||'{}')}}catch{}
if(!TABY.some(t=>t[0]===U.t))U.t='saldo';if(!OKR.some(o=>o[0]===U.ok))U.ok='all';
const zapU=()=>{try{localStorage.setItem('sc-postac',JSON.stringify(U))}catch{}};
let ile=40;const aktywna=()=>document.body.dataset.tab==='postac';

// ---------- lewa kolumna: postać na żywo
const dl=(a,k='')=>`<dl class="hdl ${k}">${a.filter(Boolean).map(([n,v])=>`<div><dt>${E(n)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>`;
const LOCO={1:'Pieszo',2:'W przestrzeni kosmicznej',3:'Siedzisz'},ROLE={1:'pilot',2:'strzelec',3:'członek załogi'};
const OP={2:'lot',3:'walka',4:'wieżyczka',5:'rakiety',6:'skanowanie',7:'wydobycie',8:'nawigacja kwantowa',9:'tankowanie',11:'salvage'};
const TOX=['Trzeźwość','Lekkie odurzenie','Odurzenie','Przedawkowanie'];
const PORTY={Armor_Helmet:'Hełm',Armor_Torso:'Tułów',Armor_Arms:'Ręce',Armor_Legs:'Nogi',Armor_Undersuit:'Kombinezon',backpack:'Plecak',wep_sidearm:'Broń boczna',wep_stocked_2:'Broń na plecach',wep_stocked_3:'Broń na plecach'};
const pas=(n,g)=>{if(!(g?.max>0))return '';const x=Math.max(0,Math.min(1,g.cur/g.max));return `<div>${n}<b${x<.3?' class="zl"':''}>${Math.round(x*100)}%</b><i class="hpa" style="--q:${Math.round(x*100)}%${x<.3?';--k:#ffb52e':''}"></i></div>`};
function lewa(l,a,g){
  const nazwa=a?.name||'Postać';if($('pn').textContent!==nazwa)$('pn').textContent=nazwa;
  set('pst',!a?(l.status==='ok'?'Wejdź postacią do gry, żeby zobaczyć jej stan na żywo.':'Stan postaci pojawi się, gdy panel połączy się z grą.')
    :[LOCO[a.loco],a.loco===3&&ROLE[a.role],OP[a.op]&&'tryb: '+OP[a.op],l.veh?.name].filter(Boolean).map(E).join(' · '));
  set('pz1',!a?'':`<h3>Stan zdrowia</h3><div class="hst2">${pas('Zdrowie',a.health)}${pas('Tlen we krwi',a.oxygen)}${pas('Najedzenie',a.hunger)}${pas('Nawodnienie',a.thirst)}</div>${dl([['Tętno',N(a.heart)+' / min'],a.temp&&['Temperatura ciała',N(a.temp.cur,1)+' °C'],['Odurzenie',TOX[a.tox]||a.tox]])}
<h3>Otoczenie</h3>${dl([['Jurysdykcja',l.loc?.jur||'Brak, bezprawie'],['Broń',l.loc?.arm?'Strefa bez broni':'Można używać'],a.env&&['Powietrze',a.env.air?'Można oddychać':'Nie zdejmuj hełmu'],a.env&&['Temperatura',N(a.env.temp)+' °C'],a.env&&['Promieniowanie',a.env.rad>0?N(a.env.rad,2):'Brak'],['Ciśnienie',N(a.press,2)+' atm'],['Grawitacja',N(a.grav,2)+' G']])}`);
  set('pst2',`<h3>Wyposażenie</h3>${g?.stroj.length?dl(g.stroj.map(s=>[PORTY[s.p]||(/^medPen|^oxyPen/.test(s.p)?'Apteczka':/^utility/.test(s.p)?'Narzędzie':'Inne'),s.x]),'je')+'<p class="hmu dim" style="margin-top:8px">Ostatnio założone, według logu gry. Zdjęte rzeczy mogą tu jeszcze zostać.</p>':`<p class="hmu dim" style="margin-top:8px">${g?'Pojawi się po wejściu do gry.':'Nie znaleziono logu gry.'}</p>`}`);
}

// ---------- środek: saldo, zlecenia, zakupy, zdarzenia
const tab=(gl,w)=>`<table><thead><tr>${gl}</tr></thead><tbody>${w.join('')}</tbody></table>`,brak=t=>`<p class="hmu dim">${t}</p>`;
const STM={ok:'ukończone',zle:'nieudane',porzucone:'porzucone',trwa:'w trakcie',brak:'bez zakończenia w logu'};
const PRZEW={'Trespassing (Second Degree)':'wtargnięcie na zamknięty teren'};
// Saldo z handlu to nie zysk: zakup odejmuje pieniądze od razu, a zysk liczy się dopiero po sprzedaży. Rozbicie pokazuje, skąd różnica.
let ST=null,stG=null,stT=0,stTr=false;
async function wezST(){if(stTr||stG===H.G||Date.now()-stT<3e3)return;stTr=true;stT=Date.now();const g=H.G;try{ST=await C.api('/api/statystyki');stG=g}catch{}stTr=false;if(stG===g&&aktywna()&&U.t==='saldo')saldo()}
function rozbicie(tr,od,hn){
  let z=0,tow=0,bez=0;for(const e of tr)if(e.at>=od){if(e.kup)tow+=e.cena*e.q+e.op;else{z+=e.z;tow-=e.k;bez+=(e.cena*e.q-e.op)*(e.q-e.zq)/e.q}}
  if(Math.abs(z-tow+bez-hn)>=2)return [];const w=[['Zysk ze sprzedaży',z]];
  if(tow>=1)w.push(['Niesprzedany towar',-tow]);else if(tow<=-1)w.push(['Koszt towaru kupionego wcześniej',-tow]);
  if(bez>=1)w.push(['Sprzedaż bez znanego kosztu',bez]);return w.length>1?w:[];
}
function saldo(){
  wezST();
  const od=U.ok==='all'?0:U.ok==='1'?new Date().setHours(0,0,0,0):Date.now()-U.ok*864e5;
  $('pok').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ok===U.ok)));
  // zmiany trasy i pominięte kroki nie ruszają salda, więc nie ma ich na liście
  const w=H.G.filter(e=>e.k!=='skip'&&e.v&&e.t>=od).sort((a,b)=>b.t-a.t),su=f=>w.filter(f).reduce((a,e)=>a+e.v,0),raz=su(()=>true),hn=su(e=>e.k==='trade'),zl=su(e=>e.k==='job'),kaf=(n,v,o,k='')=>`<div class="${k}">${n}<b>${w.length?zn(v)||'0':'–'}</b>${o}</div>`;
  set('psk',kaf('Zmiana salda',raz,'w tym okresie','sp')+kaf('Handel',hn,'sprzedaż minus zakupy'+rozbicie(ST?.tr||[],od,hn).map(([n,v],i)=>`<span class="proz${i?'':' pi'}"><span>${n}</span><span>${zn(v)||'0'}</span></span>`).join(''))+kaf('Zlecenia',zl,'nagrody')+kaf('Pozostałe',raz-hn-zl,'opłaty, zakupy, inne'));
  const p=w.filter(e=>e.b!=null).reverse();
  if(p.length>1)H.wykres('pwy',{typ:'linia',opis:'Saldo po kolejnych transakcjach',p:p.map(e=>({y:e.b,t:e.t,tip:[F(e.b)+' aUEC',e.x,zn(e.v)+' · '+kiedy(e.t)]}))});else H.pusty('pwy','Wykres pojawi się po dwóch zmianach salda.');
  const dni=new Map();for(const e of w){const d=new Date(e.t).setHours(0,0,0,0);dni.set(d,(dni.get(d)||0)+e.v)}let d0=0;
  set('phi',w.length?tab('<th>Kiedy</th><th>Co</th><th class="r">Kwota</th><th class="r ch">Saldo po</th>',w.slice(0,ile).map(e=>{const d=new Date(e.t).setHours(0,0,0,0),n=d===d0?'':`<tr class="dz"><td colspan="2">${dzien(d)}</td><td class="r">${zn(dni.get(d))||'0'}</td><td class="ch"></td></tr>`;d0=d;
    return `${n}<tr><td class="dim">${godz(e.t)}</td><td>${E(e.x)}</td><td class="r ${e.v<0?'':'plus'}"><b>${zn(e.v)}</b></td><td class="r ch dim">${e.b==null?'–':F(e.b)}</td></tr>`}))+(w.length>ile?`<button type="button" data-w="1" style="margin-top:12px">Pokaż starsze: ${w.length-ile}</button>`:''):brak(H.G.length?'W tym okresie saldo się nie zmieniło.':'Historia zacznie się od pierwszej zmiany salda w grze.'));
  const o=H.G.reduce((a,e)=>!a||e.t>a.t?e:a,null);$('pun').hidden=!o;if(o)set('puo','Cofnie: '+E(o.x)+', '+kiedy(o.t));
}
function srodek(g){
  for(const [k] of TABY){const b=$('pt-'+k),o=k===U.t;b.setAttribute('aria-selected',String(o));b.tabIndex=o?0:-1}
  $('ptr').setAttribute('aria-labelledby','pt-'+U.t);$('psa').hidden=U.t!=='saldo';$('pin').hidden=U.t==='saldo';
  if(U.t==='saldo')return saldo();
  if(U.t==='kon')return kontrakty();
  if(!g)return set('pin',brak('Nie znaleziono logu gry.'));
  if(U.t==='zlec'){
    const tr=g.misje.filter(m=>m.st==='trwa'),in_=g.misje.filter(m=>m.st!=='trwa'),u=Object.entries(g.ukonczone).sort((a,b)=>b[1]-a[1]);
    set('pin',`<div class="hz4"><div class="sp">Ukończone<b>${u.reduce((a,x)=>a+x[1],0)}</b>${g.wersja?'w wersji '+E(g.wersja):''}</div>${u.slice(0,3).map(([f,n])=>`<div>${E(f)}<b>${n}</b>ukończone</div>`).join('')}</div>
${tr.map(m=>`<div class="hka"><h3 style="margin:0">${E(m.x)}</h3><p class="dim">W trakcie, ${E(m.firma)}, przyjęte ${kiedy(m.t)}</p>${m.cele.length?`<ul>${m.cele.map(c=>`<li>${E(c)}</li>`).join('')}</ul>`:''}</div>`).join('')}
<h3>Ostatnie zlecenia</h3>${in_.length?tab('<th>Przyjęte</th><th>Zlecenie</th><th>Wynik</th><th class="r ch">Czas</th>',in_.map(m=>`<tr><td class="dim">${kiedy(m.t)}</td><td><b>${E(m.x)}</b><small>${E(m.firma)}</small></td><td class="${m.st==='ok'?'plus':m.st==='brak'?'dim':'zl'}">${STM[m.st]}</td><td class="r ch">${m.kon?czasGry(m.kon-m.t):'–'}</td></tr>`)):brak('Brak zleceń w logu gry.')}<p class="hmu dim" style="margin-top:12px">Log gry nie podaje nagród. Znajdziesz je w zakładce Saldo.</p>`);
  }else if(U.t==='zak'){
    const r=[],wy=g.najem||0;
    // kilka takich samych sztuk kupionych jedna po drugiej to jeden wiersz
    for(const z of g.rzeczy||[]){const o=r.at(-1);if(o&&o.x===z.x&&o.sklep===z.sklep&&o.typ===z.typ&&z.typ!=='rent'&&Math.abs(o.t-z.t)<3e5){o.q+=z.q||1;o.kw+=z.kw}else r.push({...z,q:z.q||1})}
    set('pin',`<div class="hz4"><div class="sp">Wydane razem<b>${N(g.wydane)}</b>aUEC</div><div>Wynajmy<b>${N(wy)}</b>aUEC</div><div>Zakupy<b>${N(g.wydane-wy)}</b>aUEC</div></div>
<h3>Statki, wynajmy i wyposażenie</h3>${r.length?tab('<th>Kiedy</th><th>Co</th><th class="r">Kwota</th>',r.map(z=>`<tr><td class="dim">${kiedy(z.t)}</td><td><b>${E((z.typ==='rent'?'Wynajem: ':'')+z.x)}</b>${z.q>1?' × '+z.q:''}<small>${E(z.sklep)}</small></td><td class="r"><b>−${N(z.kw)}</b></td></tr>`)):brak('Brak zakupów w logu gry.')}<p class="hmu dim" style="margin-top:12px">Towary kupione na handel są w zakładce Statystyki.</p>`);
  }else set('pin',g.zdarzenia.length?tab('<th>Kiedy</th><th>Zdarzenie</th>',g.zdarzenia.map(z=>`<tr><td class="dim">${kiedy(z.t)}</td><td><b>${E(z.n)}</b>${z.x?`<small>${E(z.n===/*pl*/'Grzywna'?N(z.x)+' aUEC':PRZEW[z.x]||z.x)}</small>`:''}</td></tr>`)):brak('Brak zdarzeń w logu gry.'));
}

// ---------- reputacja u frakcji: punkty liczy serwer ze zleceń w logu gry
let R=null,rKiedy=0,rTrwa=false,rBlad=false,rKl='',otw='',wsz=false;
async function frakcje(g){
  const kl=JSON.stringify([g?.ukonczone,C.docs['state/frakcje']]);
  if(rTrwa||kl===rKl&&Date.now()-rKiedy<(R?.trwa||rBlad?5e3:6e4))return;rTrwa=true;rKl=kl;
  try{R=await C.api('/api/frakcje');rBlad=false;if(!otw&&!rKiedy)otw=moje()[0]?.id||'-'}catch{rBlad=true}
  rKiedy=Date.now();rTrwa=false;reput();if(U.t==='kon')srodek(C.log);
}
const moje=()=>(R?.frakcje||[]).filter(f=>f.zl||f.kor||f.pkt||f.ost).sort((a,b)=>b.pkt-a.pkt||b.ost-a.ost);
const TORY={Courier:'Kurier',Hauling:'Transport',Security:'Ochrona',BountyHunter:'Łowca nagród',FactionReputation:'Ogólna',HiredMuscle:'Najemnik',Assassination:'Zabójstwa',Emergency:'Pomoc doraźna'};
function wiersz(f){
  const zn_=f.kor||f.pkt||f.zl||f.ost,i=f.progi.findLastIndex(p=>f.pkt>=p[1]),ra=f.progi[Math.max(0,i)],nx=f.progi[i+1],o=otw===f.id,q=!nx?100:Math.max(0,Math.min(100,(f.pkt-ra[1])/(nx[1]-ra[1])*100));
  const inne=Object.entries(f.inne);
  return `<div class="pfr${o?' ot':''}"><button type="button" data-f="${f.id}" aria-expanded="${o}"><b>${E(f.n)}</b><span>${zn_?`<b>${E(ra[0])}</b>`:f.zle?'poza prawem':'legalna'}</span>${zn_?`<i class="hpa" style="--q:${q}%"></i>`:''}</button>${!o?'':`<div class="pfd"><p>${zn_?`Masz ${f.min?'co najmniej ':'około '}${N(f.pkt)} pkt.${nx?` Do rangi ${E(nx[0])} brakuje jeszcze ${N(nx[1]-f.pkt)}.`:' To najwyższa ranga.'}`:'Panel nie widział jeszcze Twoich zleceń dla tej frakcji.'}${f.zl?` Ukończone zlecenia w logu: ${f.zl}.`:''}${f.bez?` W tym bez znanych punktów: ${f.bez}.`:''}</p>
${inne.length?`<p>Osobne liczniki: ${inne.map(([k,v])=>`${E(TORY[k]||k)} ${zn(v)}`).join(', ')}.</p>`:''}
<ol>${f.progi.filter(p=>p[1]>=0||f.pkt<0).map(p=>`<li class="${zn_&&f.pkt>=p[1]?'h':''}${zn_&&p===ra?' n':''}">${E(p[0])}<small>od ${N(p[1])}</small></li>`).join('')}</ol>
<button type="button" data-ko="${f.id}" style="margin-top:12px">Możliwe kontrakty</button>
<form data-k="${f.id}"><label>Inna ranga w mobiGlas?<select name="v"><option value="">Wybierz rangę</option>${f.progi.map(p=>`<option value="${p[1]}">${E(p[0])}</option>`).join('')}</select></label><button type="submit">Zapisz</button>${f.kor?'<button type="button" data-us="1">Usuń poprawkę</button>':''}</form>${f.kor?`<p>Poprawione ${kiedy(f.kor.t)}. Panel dolicza późniejsze zlecenia.</p>`:''}${/^Red Wind/.test(f.n)?'<div id="prw"></div>':''}</div>`}</div>`;
}
function reput(){
  if($('prf').contains(document.activeElement)&&document.activeElement.tagName==='SELECT')return;
  set('pro',R?.frakcje.length?'Gra nie podaje reputacji. Panel sumuje punkty za zlecenia z logu gry, według Star Citizen Wiki. Rangę zdobytą wcześniej ustaw we frakcji.'+(R.brak&&!R.trwa?` Bez danych o punktach: ${R.brak}.`:''):rBlad||R&&!R.trwa?'Nie udało się pobrać listy frakcji. Panel spróbuje ponownie.':'Pobieram listę frakcji…');
  if(!R)return;const m=moje(),r=R.frakcje.filter(f=>!m.includes(f)),fo=$('prf').contains(document.activeElement)?document.activeElement.dataset.f||(document.activeElement.id==='pfw'?'pfw':''):'';
  const h=m.map(wiersz).join('')+(r.length?`<button type="button" id="pfw" aria-expanded="${wsz}">${wsz?'Ukryj pozostałe frakcje':`Pozostałe frakcje: ${r.length}`}</button>${wsz?r.map(wiersz).join(''):''}`:'');
  if(last.prf===h)return;$('wind').append(zlecRW);set('prf',h);$('prw')?.append(zlecRW);
  if(fo)(fo==='pfw'?$('pfw'):$('prf').querySelector(`[data-f="${fo}"]`))?.focus();
}
const popraw=async(id,v)=>{const d={...C.docs['state/frakcje']};if(v==null)delete d[id];else d[id]={pkt:v,t:Date.now()};document.activeElement?.blur();
  try{await C.put([['state/frakcje',d]]);await C.wczytaj()}catch(e){$('pro').textContent=e.message;last.pro=''}rKl='';C.postac()};
$('prf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ko){U.fr=b.dataset.ko;U.sys='';idz('kon');if(innerWidth<1180)$('ps2').scrollIntoView();$('pt-kon').focus({preventScroll:true})}
  else if(b.dataset.f){otw=otw===b.dataset.f?'-':b.dataset.f;reput()}else if(b.id==='pfw'){wsz=!wsz;reput()}else if(b.dataset.us)popraw(b.form.dataset.k,null)});
$('prf').addEventListener('submit',e=>{e.preventDefault();const s=e.target.elements.v;if(s.value==='')return s.focus();popraw(e.target.dataset.k,+s.value)});

// ---------- możliwe kontrakty: rodzaje zleceń z plików gry, według Star Citizen Wiki
const KON={};let kTrwa='',kBlad={};
async function wezKon(id){if(kTrwa===id||Date.now()-(kBlad[id]||0)<3e4)return;kTrwa=id;try{KON[id]=await C.api('/api/kontrakty?f='+encodeURIComponent(id))}catch{kBlad[id]=Date.now()}if(kTrwa===id)kTrwa='';C.postac()}
const zakr=(z,j='')=>z?(z[0]===z[1]?N(z[0]):N(z[0])+'–'+N(z[1]))+j:'';
function kontrakty(){
  if(!R?.frakcje.length)return set('pin',brak(rBlad||R&&!R.trwa?'Nie udało się pobrać listy frakcji. Panel spróbuje ponownie.':'Pobieram listę frakcji…'));
  const m=moje(),f=R.frakcje.find(x=>x.id===U.fr)||m[0]||R.frakcje[0],k=KON[f.id],opt=l=>l.map(x=>`<option value="${x.id}"${x===f?' selected':''}>${E(x.n)}</option>`).join('');
  if(!k)wezKon(f.id);
  const uk=[...new Set((k?.l||[]).flatMap(x=>x.sys))].sort(),sy=uk.includes(U.sys)?U.sys:'';
  // ranga z innego licznika (np. kurierskiego) nie da się porównać z punktami tej frakcji
  const zna=p=>f.progi.some(q=>q[0]===p[0]&&q[1]===p[1]),gr={t:[],p:[],i:[]};
  for(const x of k?.l||[]){
    if(sy&&x.sys.length&&!x.sys.includes(sy))continue;
    if(x.do&&zna(x.do)){const nx=f.progi.find(q=>q[1]>x.do[1]);if(nx&&f.pkt>=nx[1])continue}
    (!x.od||x.od[1]<=0||zna(x.od)&&f.pkt>=x.od[1]?gr.t:zna(x.od)?gr.p:gr.i).push(x);
  }
  gr.t.sort((a,b)=>(b.od?.[1]||0)-(a.od?.[1]||0));
  const wi=x=>`<tr><td><b>${E(x.t)}</b><small>${[x.sys.map(E).join(', '),x.min&&'ok. '+zakr(x.min,' min'),x.walka&&'możliwa walka',x.zle&&'nielegalne',x.raz&&'jednorazowe'].filter(Boolean).join(' · ')}</small>${x.tow.length?`<small>Ładunek: ${x.tow.slice(0,4).map(E).join(', ')}${x.tow.length>4?` i ${x.tow.length-4} innych`:''}</small>`:''}</td><td>${x.od?E(x.od[0]):'dowolna'}</td><td class="r">${zakr(x.pkt)||'–'}${x.pkt&&x.tor!==f.tor?`<small>${E(TORY[x.tor]||x.tor)}</small>`:''}</td><td class="r ch">${zakr(x.kw)||'–'}</td></tr>`;
  const se=(n,l)=>l.length?`<tr class="dz"><td colspan="4">${n}: ${l.length}</td></tr>`+l.map(wi).join(''):'';
  const h=`<div id="kfi"><label>Frakcja<select id="kfr">${m.length?`<optgroup label="Twoje">${opt(m)}</optgroup><optgroup label="Pozostałe">${opt(R.frakcje.filter(x=>!m.includes(x)))}</optgroup>`:opt(R.frakcje)}</select></label><label>Układ<select id="ksy"><option value="">Wszystkie</option>${uk.map(s=>`<option${s===sy?' selected':''}>${E(s)}</option>`).join('')}</select></label><label class="kch"><input type="checkbox" id="kdo"${U.tylko?' checked':''}>Tylko dla mojej rangi</label></div>
${!k?brak(kBlad[f.id]?'Nie udało się pobrać listy kontraktów. Spróbuję ponownie za pół minuty.':'Pobieram listę kontraktów…'):!k.l.length?brak('Baza nie ma kontraktów tej frakcji.'):`<table class="kt"><thead><tr><th>Kontrakt</th><th>Od rangi</th><th class="r">Punkty</th><th class="r ch">Nagroda</th></tr></thead><tbody>${se('Dla Twojej rangi',gr.t)||`<tr><td colspan="4">Brak kontraktów dla Twojej rangi.</td></tr>`}${U.tylko?'':se('Po awansie',gr.p)+se('Ranga z osobnego licznika, np. kurierskiego',gr.i)}</tbody></table>
<p class="hmu dim" style="margin-top:12px">Rodzaje kontraktów z plików gry${k.wer?' '+E(k.wer):''}, według Star Citizen Wiki. W mobiGlas nie wszystkie muszą być widoczne naraz. Nagrody „–” baza nie podaje.</p>`}`;
  if(last.pin===h)return;const a=document.activeElement?.id;set('pin',h);if(/^k(fr|sy|do)$/.test(a))$(a)?.focus();
}
$('pin').addEventListener('change',e=>{const i=e.target.id;if(i==='kfr'){U.fr=e.target.value;U.sys=''}else if(i==='ksy')U.sys=e.target.value;else if(i==='kdo')U.tylko=e.target.checked;else return;zapU();C.postac();$('ptr').scrollTop=0});

// ---------- prawa kolumna: kontrakt i statystyki gry
function prawa(l,a,g,s){
  const c=a&&l.con;
  set('pko',c?`<div class="hka" style="margin:0 0 22px;border-color:var(--coral)"><p class="dim">Śledzony kontrakt</p><h3 style="margin:2px 0 0">${E(c.title)}</h3>${c.obj?`<p>${E(c.obj)}</p>`:''}${c.total?`<i class="hpa" style="--q:${Math.round(c.done/c.total*100)}%;--k:var(--coral)"></i>`:''}<p class="dim" style="margin-top:6px">${[c.giver&&E(c.giver),c.total&&`${c.done} z ${c.total} celów`,c.ends&&'do '+kiedy(c.ends)].filter(Boolean).join(' · ')}</p></div>`:'');
  const z=g?.licz||{},p=Math.max(z[/*pl*/'Powalenie']||0,s?.powalenia||0);
  set('pgr',`<h2 style="margin-top:26px">Twoja gra${g?.wersja?' w '+E(g.wersja):''}</h2>${g?`<div class="hz4"><div class="sp">Czas w grze<b>${czasGry(g.czas)}</b></div><div>Skoki kwantowe<b>${N(g.skoki)}</b></div><div>Uruchomienia gry<b>${N(g.sesje)}</b></div><div>Odbiory z ubezpieczenia<b>${N(g.zgloszenia)}</b></div></div>`:brak('Nie znaleziono logu gry.')}
${dl([['Powalenia',N(p)],g&&['Przestępstwa',N(z[/*pl*/'Przestępstwo']||0)],s&&['Śmierci',N(s.smierci)],s&&['Odrodzenia',N(s.odrodzenia)]])}${s?`<p class="hmu dim" style="margin-top:8px">Śmierci i odrodzenia liczą się od ${kiedy(s.od)}, tylko przy włączonym panelu.</p>`:''}`);
}

C.postac=()=>{
  if(!aktywna())return;const l=C.live||{},ok=l.status==='ok',a=ok?l.act:null,g=C.log,b=(ok?l.bal:null)??H.S.bal,m=a&&l.loc?.h.at(-1);
  $('pp0').className='kr '+(ok?'ok':'');set('pp0',ok?'Połączono z grą':'Brak połączenia z grą');
  set('pp1',b==null?'':`Saldo <b>${F(b)} aUEC</b>`);set('pp2',m?`Miejsce <b>${E(m)}</b>`:'');set('pp3',a&&l.crime?`Poziom przestępstw <b>${E(l.crime)}</b>`:'');
  lewa(l,a,g);prawa(l,a,g,C.stan);srodek(g);frakcje(g);
};
const idz=k=>{U.t=k;zapU();C.postac();$('ptr').scrollTop=0};
$('ptb').addEventListener('click',e=>{if(e.target.dataset.t)idz(e.target.dataset.t)});
$('ptb').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const i=TABY.findIndex(t=>t[0]===U.t);idz(TABY[(i+d+TABY.length)%TABY.length][0]);$('pt-'+U.t).focus()});
$('psa').addEventListener('click',e=>{const d=e.target.dataset;if(d.ok){U.ok=d.ok;ile=40;zapU();C.postac()}else if(d.w){ile+=100;C.postac()}});
$('undo').addEventListener('click',()=>setTimeout(C.postac));
// kolumny sięgają do dołu okna, tak jak w Handlu
const mierz=()=>{const o=$('pkl'),r=o.getBoundingClientRect();if(!r.width)return;const v=Math.ceil(r.top+scrollY+14)+'px';if(o.style.getPropertyValue('--hg')!==v)o.style.setProperty('--hg',v)};
{const ro=new ResizeObserver(()=>{mierz();C.postac()});for(const e of [$('ppa'),$('zk')])ro.observe(e);addEventListener('resize',()=>{mierz();C.postac()});addEventListener('hashchange',()=>setTimeout(()=>{mierz();C.postac()}))}
C.postac();
});
