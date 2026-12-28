// Pasek zakładek, ustawienia i zakładka „Postać”.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,$=i=>document.getElementById(i);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const N=(x,d=0)=>x==null?'–':Number(x).toLocaleString('pl-PL',{maximumFractionDigits:d,useGrouping:'always'});
const pc=x=>x==null?'–':Math.round(x*100)+'%',cl=x=>Math.max(0,Math.min(100,x));
const kiedy=t=>new Date(t).toLocaleString('pl-PL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
const last={};const set=(id,h)=>{if(last[id]!==h){last[id]=h;$(id).innerHTML=h}};

const st=document.createElement('style');st.textContent=`
html{scroll-padding-top:76px}#sygnet{height:36px;width:auto;align-self:center;margin-right:10px}#rog{margin-left:auto;display:flex;align-items:center;align-self:center;gap:8px}#czas{display:flex;align-items:center;gap:8px;margin-right:6px;font-size:15px;color:var(--dim);white-space:nowrap;min-width:0}#czas:empty{display:none}#czas span{overflow:hidden;text-overflow:ellipsis;max-width:230px}#czas b{color:var(--coral);font-size:21px;line-height:1;font-variant-numeric:tabular-nums}@media(max-width:900px){#czas span{display:none}#czas{margin-right:2px}#czas b{font-size:18px}}#ust{display:grid;place-items:center;width:40px;min-height:36px;padding:0;border:1px solid var(--line);border-radius:8px;background:none;color:var(--dim)}#ust:hover{color:var(--ink);background:var(--up)}#ust svg{width:22px;height:22px;fill:currentColor;fill-rule:evenodd}#uhf{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;align-items:end;padding:10px 0}#uhf b{font-size:15px;line-height:1.3}#uhf b,#uhf small,#uhf p{grid-column:1/-1}#uhf small{font-size:13px;line-height:1.35;color:var(--dim)}#uhf p{margin:0;font-size:13px;line-height:1.35;color:var(--sand);min-height:18px}#uhf label{font-size:13px}#uhf input,#uhf button{min-height:34px;height:34px;padding:2px 10px;font-size:14px;border-width:1px}#ustaw header{padding:10px 0 8px;margin-bottom:0;border-bottom-width:1px}#ustaw header h2{font-size:20px}#ustaw header button{min-height:32px;padding:2px 12px;font-size:14px;border-width:1px}#ustaw>div{padding-inline:18px}#uhf input{width:100%}.ust{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 16px;align-items:center;border-bottom:1px solid var(--line);padding:9px 0;cursor:pointer}.ust b{font-size:15px;line-height:1.3;color:var(--ink)}.ust small{grid-column:1;font-size:13px;line-height:1.35;color:var(--dim);font-weight:400}.ust input{appearance:none;grid-column:2;grid-row:1/3;width:38px;height:22px;min-height:0;padding:0;margin:0;border:2px solid var(--line);border-radius:99px;background:var(--deep);cursor:pointer;position:relative}.ust input::before{content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:var(--dim);transition:transform .15s}.ust input:checked{background:var(--cyan);border-color:var(--cyan)}.ust input:checked::before{background:var(--dark);transform:translateX(16px)}.ust input:focus-visible{outline:3px solid var(--coral);outline-offset:3px}#jez{display:flex;border:1px solid var(--line);border-radius:8px;overflow:hidden}#jez button{border:0;border-radius:0;background:none;color:var(--dim);min-height:34px;padding:4px 12px;font-size:15px;font-weight:600}#jez button[aria-pressed=true]{background:var(--cyan);color:var(--dark)}#jez button:focus-visible{outline:3px solid var(--coral);outline-offset:-3px}#zk{position:sticky;top:0;z-index:4;padding:12px 0 0;background:#080e20;box-shadow:0 6px 18px #0006}#zk#zk>div{max-width:none;margin:0;padding-inline:clamp(12px,1.6vw,22px)}#zk div{display:flex;flex-wrap:wrap;gap:6px;border-bottom:2px solid var(--line)}
#zk a{padding:10px 18px;min-height:46px;color:var(--dim);text-decoration:none;font-weight:600;border-radius:4px 4px 0 0}
#zk a[aria-current]{background:var(--ink);color:var(--dark)}#zk i{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--coral);margin-left:8px}
body>.band:not(.zk){display:none}
body:not([data-tab=postac])>.p1{display:none}
.p1 .two{align-items:start}.p1 h1{overflow-wrap:anywhere}
.pasek{display:grid;grid-template-columns:120px minmax(0,1fr) 92px;gap:12px;align-items:center;padding:7px 0}
.pasek span+span{height:18px;background:var(--up);border-radius:2px;overflow:hidden}.pasek i{display:block;height:100%;background:var(--cyan);transition:width .5s}
.pasek.zle i{background:var(--coral)}.pasek b{text-align:right;white-space:nowrap}
.dane{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px 28px;margin:14px 0 0}.dane div{border-top:2px solid var(--line);padding-top:8px}
.dane dt{color:var(--dim);font-size:15px}.dane dd{margin:0;font-size:19px;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.jasna .dim,.jasna .dane dt{color:var(--dim)}.jasna .dane div{border-color:var(--line)}.jasna a{color:var(--cyan)}
.hero{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:32px;align-items:end}.hero svg{display:block;width:100%;height:auto}
.jasna button{border-color:#6177ab}.jasna button:hover{background:var(--up)}.jasna td,.jasna th{border-color:var(--line)}.jasna th{color:var(--dim)}
@media(max-width:760px){.hero{grid-template-columns:minmax(0,1fr) 110px;gap:16px}}
@media(max-width:480px){#zk div{gap:2px}#zk a{padding:10px 9px}}@media(max-width:420px){.pasek{grid-template-columns:92px minmax(0,1fr) 76px}}
@media(prefers-reduced-motion:reduce){.pasek i{transition:none}}`;
document.head.append(st);

const mk=(cls,html,id)=>{const s=document.createElement('section');s.className='band zk '+cls;if(id)s.id=id;s.innerHTML='<div>'+html+'</div>';return s};
const nav=document.createElement('nav');nav.className='band zk';nav.id='zk';nav.setAttribute('aria-label','Zakładki');
nav.innerHTML='<div><svg id="sygnet" viewBox="126 171 545 367" role="img" aria-label="AstraSoft"><title>AstraSoft</title><path fill="#7fe3ec" d="M132 532L199 411 270 378 186 532ZM204 532L312 335 386 297 258 532ZM276 532L427 253 503 213 330 532Z"/><path fill="#fff4ef" fill-rule="evenodd" d="M348 532L541 177 665 532H591L568 464H442L407 532ZM469 412H551L519 320Z"/></svg><a href="#handel">Handel</a><a href="#statystyki">Statystyki</a><a href="#mapa">Mapa</a><a href="#hangar">Hangar<span id="zn"></span></a><a href="#postac">Postać</a><a href="#narzedzia">Narzędzia</a><span id="rog"><span id="czas" role="timer"></span><span id="jez" role="group" aria-label="Język panelu"><button type="button" data-jezyk="pl" title="Polski">PL</button><button type="button" data-jezyk="en" title="English">EN</button></span><button type="button" id="ust" title="Ustawienia" aria-label="Ustawienia" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.4 5.0L10.6 2.1L13.4 2.1L13.6 5.0L15.8 5.9L18.0 4.0L20.0 6.0L18.1 8.2L19.0 10.4L21.9 10.6L21.9 13.4L19.0 13.6L18.1 15.8L20.0 18.0L18.0 20.0L15.8 18.1L13.6 19.0L13.4 21.9L10.6 21.9L10.4 19.0L8.2 18.1L6.0 20.0L4.0 18.0L5.9 15.8L5.0 13.6L2.1 13.4L2.1 10.6L5.0 10.4L5.9 8.2L4.0 6.0L6.0 4.0L8.2 5.9ZM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z"/></svg></button></span></div>';
$('msg').after(nav);
for(const b of nav.querySelectorAll('[data-jezyk]'))b.setAttribute('aria-pressed',(b.dataset.jezyk==='en')===!!window.naJezyk);
const skaf='<svg viewBox="0 0 220 210" aria-hidden="true"><path d="M20 210q0-62 58-72h64q58 10 58 72Z" fill="#e9d5cf"/><path d="M142 138q58 10 58 72h-62q18-36 4-72Z" fill="#a98792"/><path d="M74 210v-34h72v34Z" fill="#ff7a59"/><path d="M86 188h48v8H86Z" fill="#0a0f1f"/><rect x="72" y="122" width="76" height="24" rx="10" fill="#34456f"/><path d="M50 76q0-62 60-62t60 62q0 54-60 54T50 76Z" fill="#fff4ef"/><path d="M134 18q36 14 36 58 0 40-34 50 18-52-2-108Z" fill="#8fa0c8"/><path d="M66 74q0-32 44-32t44 32q0 34-44 34T66 74Z" fill="#1d0712"/><path d="M74 72q0-22 32-24-18 14-16 48-16-6-16-24Z" fill="#9be7ee"/></svg>';
const wst=[
 mk('p1',`<div class="hero"><div><h1 id="pn">Postać</h1><p id="pp" class="dim" style="margin-top:10px;font-size:18px"></p><dl class="dane" id="pf"></dl></div>${skaf}</div>`),
 mk('p1 jasna','<h2>Otoczenie</h2><dl class="dane" id="po"></dl>'),
 mk('p1','<div class="two"><section><h2>Stan zdrowia</h2><div id="pz" style="margin-top:12px"></div></section><section><h2>Śledzony kontrakt</h2><div id="pk"></div><h2 style="margin-top:32px">Śmierci i odrodzenia</h2><div id="ph"></div></section></div>'),
 mk('p1 jasna','<div class="two"><section><h2>Wyposażenie</h2><div id="lw"></div></section><section><h2>Dziennik zdarzeń</h2><div id="lz"></div></section></div><h2 id="lsh" style="margin-top:32px">Twoja gra</h2><dl class="dane" id="lst"></dl><p class="dim" style="margin-top:20px">Te dane pochodzą z logu gry. Reputacji gra nie zapisuje.</p>')];
wst.forEach(s=>document.querySelector('body>script:last-of-type').before(s));

// Red Wind, zlecenia z logu i dziennik zarobków są w zakładce Postać
const lh=document.createElement('section');lh.className='band zk p1 jasna';lh.id='logh';lh.hidden=true;
lh.innerHTML='<div><h2>Zlecenia transportowe</h2><p id="lmi" style="font-size:18px"></p><div id="lma"></div><div id="lml"></div><h2 style="margin-top:36px">Zakupy i wynajmy</h2><p id="lwy" style="font-size:18px"></p><div id="lza"></div><p class="dim" style="margin-top:14px">Z logu gry. Nagród i reputacji log nie podaje, dlatego nagrody znajdziesz w dzienniku zarobków.</p></div>';
const rw=$('wind'),dz=$('log').closest('section');[rw,dz].forEach(x=>x.classList.add('zk','p1'));
document.querySelector('body>script:last-of-type').before(rw,lh,dz);
$('rank').closest('div').hidden=true;
// wspólny formularz poprawek pojawia się przy przycisku, który go otwiera
$('repb').addEventListener('click',()=>$('repb').after($('edit')),true);
$('balb').addEventListener('click',()=>document.querySelector('.figs').after($('edit')),true);
$('addl').addEventListener('submit',()=>$('addl').after($('edit')),true);

// zakładka „Handel” nazywa się w kodzie „zasoby”
const TABS={handel:'zasoby',statystyki:'statystyki',mapa:'mapa',postac:'postac',hangar:'hangar',narzedzia:'narzedzia'};
// wszystko poza handlem, statystykami, mapą i hangarem jest na razie eksperymentalne i ukryte, dopóki gracz tego nie włączy w ustawieniach
const GOT=['handel',/*pl*/'statystyki','mapa',/*pl*/'hangar'];const EKS='centrum-eksperymenty';let eks=false;try{eks=localStorage.getItem(EKS)==='1'}catch{}
const tab=()=>{const h=location.hash.slice(1),t=TABS[h]&&(eks||GOT.includes(h))?h:'handel';if(TABS[h]&&t!==h)history.replaceState(null,'','#handel');nav.querySelectorAll('a').forEach(a=>{a.hidden=!eks&&!GOT.includes(a.hash.slice(1))});document.body.dataset.tab=TABS[t];nav.querySelectorAll('a').forEach(a=>a.hash==='#'+t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)};
addEventListener('hashchange',tab);tab();
const du=document.createElement('dialog');du.id='ustaw';du.className='szuf p';du.style.setProperty('--w','400px');du.setAttribute('aria-labelledby','ustaw-h');
du.innerHTML='<div><header><h2 id="ustaw-h">Ustawienia</h2><button type="button" data-zam>Zamknij</button></header><label class="ust"><b>Funkcje eksperymentalne</b><input type="checkbox" role="switch" id="uek" aria-describedby="uekd"><small id="uekd">Zakładki Postać i Narzędzia. Mogą działać niedokładnie.</small></label><form id="uhf"><b>Hasło telemetrii</b><small id="uhd">Skopiujesz je w grze: Options, Comms, FOIP, VR &amp; Head Tracking, Game Telemetry Passphrase. Zostaje na tym komputerze.</small><label for="uhp">Nowe hasło<input id="uhp" type="password" autocomplete="off" maxlength="128" aria-describedby="uhd"></label><button class="main">Zapisz</button><p id="uhs" role="status"></p></form></div>';
document.body.append(du);$('uek').checked=eks;
// hasło telemetrii: zapis i wynik połączenia; pierwsze połączenie zostaje w sekcji „Połącz panel z grą”
const UH={ok:'Hasło działa. Panel jest połączony z grą.',haslo:'Hasło nie jest jeszcze zapisane.','zle-haslo':'Hasło nie pasuje. Skopiuj je z gry jeszcze raz.','brak-gry':'Hasło jest zapisane. Panel sprawdzi je, gdy uruchomisz grę.',cisza:'Gra na razie nie wysyła danych.'};
let uhT=0,uhB='';const uhs=()=>{const t=uhB||(Date.now()<uhT?'Łączę z grą…':UH[C.live?.status]||'Łączę z grą…');if($('uhs').textContent!==t)$('uhs').textContent=t};
$('ust').addEventListener('click',()=>{uhB='';uhs();du.showModal();const i=setInterval(uhs,500);du.addEventListener('close',()=>{clearInterval(i);$('uhp').value=''},{once:true})});
$('uhf').addEventListener('submit',async e=>{e.preventDefault();const v=$('uhp').value.trim();if(!v)return;const b=e.submitter;if(b)b.disabled=true;
  try{await C.api('/api/haslo',{haslo:v});$('uhp').value='';uhB='';uhT=Date.now()+2500}catch(x){uhB=x.message||'Nie udało się zapisać hasła.'}uhs();if(b)b.disabled=false});
du.addEventListener('click',e=>{if(e.target===du||'zam' in e.target.dataset)du.close()});
$('uek').addEventListener('change',e=>{eks=e.target.checked;try{localStorage.setItem(EKS,eks?'1':'0')}catch{}tab()});

// ---------- postać
const dl=a=>a.filter(Boolean).map(([k,v])=>`<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('');
const LOCO={1:'Pieszo',2:'W przestrzeni kosmicznej',3:'Siedzisz'},ROLE={1:'pilot',2:'strzelec',3:'członek załogi'};
const OP={2:'lot',3:'walka',4:'wieżyczka',5:'rakiety',6:'skanowanie',7:'wydobycie',8:'nawigacja kwantowa',9:'tankowanie',11:'salvage'};
const TOX=['Trzeźwość','Lekkie odurzenie','Odurzenie','Przedawkowanie'];
const pasek=(n,g,j='%')=>g&&g.max>0?`<div class="pasek ${g.cur/g.max<.3?'zle':''}"><span>${n}</span><span><i style="width:${cl(g.cur/g.max*100)}%"></i></span><b>${Math.round(g.cur/g.max*100)}${j}</b></div>`:'';
function postac(){
  const l=C.live,a=l.status==='ok'?l.act:null,s=C.stan;
  $('pn').textContent=a?.name||'Postać';
  $('pp').textContent=!a?(l.status==='ok'?'Wejdź postacią do gry, żeby zobaczyć dane.':'Brak połączenia z grą. Stan połączenia jest w zakładce Handel.')
   :[LOCO[a.loco],a.loco===3&&ROLE[a.role],OP[a.op]&&'tryb: '+OP[a.op],l.veh?.name].filter(Boolean).join(' · ');
  set('pf',a?dl([['Saldo',N(l.bal)+' aUEC'],['Miejsce',l.loc?.h.at(-1)||'Nieznane'],['Poziom przestępstw',l.crime||'Brak']]):'');
  set('po',a?dl([['Jurysdykcja',l.loc?.jur||'Brak, bezprawie'],['Broń',l.loc?.arm?'Strefa bez broni':'Można używać broni'],a.env&&['Powietrze',a.env.air?'Można oddychać':'Nie zdejmuj hełmu'],a.env&&['Temperatura',N(a.env.temp)+' °C'],a.env&&['Promieniowanie',a.env.rad>0?N(a.env.rad,2):'Brak'],['Ciśnienie',N(a.press,2)+' atm'],['Grawitacja',N(a.grav,2)+' G'],l.loc&&['Układ i ciało',l.loc.h.slice(0,-1).filter((n,i)=>n!==l.loc.h[i+1]+' System').join(', ')||'–']]):'<p class="dim">Pojawi się po połączeniu z grą.</p>');
  set('pz',a?pasek('Zdrowie',a.health)+pasek('Tlen we krwi',a.oxygen)+pasek('Najedzenie',a.hunger)+pasek('Nawodnienie',a.thirst)+`<dl class="dane">${dl([['Tętno',N(a.heart)+' / min'],a.temp&&['Temperatura ciała',N(a.temp.cur,1)+' °C'],['Odurzenie',TOX[a.tox]||a.tox]])}</dl>`:'<p class="dim">Pojawi się po połączeniu z grą.</p>');
  set('pk',l.con&&a?`<b style="font-size:19px">${E(l.con.title)}</b><p>${E(l.con.obj)}</p><p class="dim">${[l.con.giver&&E(l.con.giver),l.con.total&&`${l.con.done} z ${l.con.total} celów`,l.con.ends&&'do '+kiedy(l.con.ends)].filter(Boolean).join(' · ')}</p>`:'<p class="dim">Nie śledzisz teraz kontraktu.</p>');
  const K={smierci:'Śmierć',odrodzenia:'Odrodzenie',powalenia:'Powalenie'};
  set('ph',s?`<dl class="dane">${dl([['Śmierci',s.smierci],['Powalenia',s.powalenia],['Odrodzenia',s.odrodzenia]])}</dl><p class="dim" style="margin-top:10px">Liczone od ${kiedy(s.od)}, gdy panel jest włączony.</p>${s.ev.length?'<ul class="list">'+s.ev.slice(0,8).map(e=>`<li><span>${kiedy(e.t)}</span><span>${K[e.k]||''}${e.m?', '+E(e.m):''}</span></li>`).join('')+'</ul>':''}`:'');
}

// ---------- dane z logu
const PORTY={Armor_Helmet:'Hełm',Armor_Torso:'Tułów',Armor_Arms:'Ręce',Armor_Legs:'Nogi',Armor_Undersuit:'Kombinezon',backpack:'Plecak',wep_sidearm:'Broń boczna',wep_stocked_2:'Broń na plecach',wep_stocked_3:'Broń na plecach'};
const PRZEW={'Trespassing (Second Degree)':'wtargnięcie na zamknięty teren'};
const STM={ok:'ukończone',zle:'nieudane',porzucone:'porzucone',trwa:'w trakcie',brak:'bez zakończenia w logu'};
const czasGry=ms=>{const m=Math.round(ms/6e4);return m<60?m+' min':Math.floor(m/60)+' h '+m%60+' min'};
let wiecej={};
const tabela=(id,gl,w,ile)=>{const c=wiecej[id]?w:w.slice(0,ile);set(id,w.length?`<table><thead><tr>${gl}</tr></thead><tbody>${c.join('')}</tbody></table>${w.length>ile?`<button data-wiecej="${id}" style="margin-top:12px">${wiecej[id]?'Pokaż mniej':'Pokaż wszystkie: '+w.length}</button>`:''}`:'<p class="dim">Brak wpisów.</p>')};
function zlogu(){
  const g=C.log;
  lh.hidden=!g;if(!g){['lw','lz'].forEach(i=>set(i,'<p class="dim">Nie znaleziono logu gry.</p>'));return}
  const tr=g.misje.filter(m=>m.st==='trwa'),u=Object.entries(g.ukonczone);
  set('lmi','Ukończone'+(g.wersja?' w '+E(g.wersja):'')+': '+(u.map(([f,n])=>`${E(f)} <b>${n}</b>`).join(', ')||'<b>0</b>'));
  set('lma',tr.map(m=>`<div style="border:2px solid var(--line);border-radius:4px;padding:14px 16px;margin-top:14px"><b style="font-size:19px">${E(m.x)}</b><p class="dim">W trakcie, ${E(m.firma)}, przyjęte ${kiedy(m.t)}</p><ul class="list">${m.cele.map(c=>`<li>${E(c)}</li>`).join('')}</ul></div>`).join(''));
  tabela('lml','<th>Przyjęte</th><th>Zlecenie</th><th>Wynik</th><th class="r">Czas</th>',g.misje.filter(m=>m.st!=='trwa').map(m=>`<tr><td>${kiedy(m.t)}</td><td>${E(m.x)}<br><span class="dim">${E(m.firma)}</span></td><td>${STM[m.st]}</td><td class="r">${m.kon?czasGry(m.kon-m.t):'–'}</td></tr>`),5);
  const TY={buy:'Towar, kupno',sell:'Towar, sprzedaż',rent:'Wynajem'};
  set('lwy',`Statki, wynajmy i wyposażenie razem: <b>${N(g.wydane)}</b> aUEC`);
  tabela('lza','<th>Kiedy</th><th>Co</th><th class="r">Kwota</th>',g.zakupy.map(z=>`<tr><td>${kiedy(z.t)}</td><td>${E([TY[z.typ],z.x].filter(Boolean).join(': '))}${z.typ==='buy'||z.typ==='sell'?`, ${N(z.q)} SCU`:z.q>1?' × '+z.q:''}<br><span class="dim">${E(z.sklep)}</span></td><td class="r">${z.typ==='sell'?'+':'−'}${N(z.kw)}</td></tr>`),6);
  set('lw',g.stroj.length?'<ul class="list">'+g.stroj.map(s=>`<li><span class="dim" style="flex:0 0 125px">${PORTY[s.p]||(/^medPen|^oxyPen/.test(s.p)?'Apteczka':/^utility/.test(s.p)?'Narzędzie':'Inne')}</span><span>${E(s.x)}</span></li>`).join('')+'</ul><p class="dim" style="margin-top:8px">Ostatnio założone. Zdjęte rzeczy mogą tu jeszcze zostać.</p>':'<p class="dim">Pojawi się po wejściu do gry.</p>');
  set('lz',g.zdarzenia.length?'<ul class="list">'+g.zdarzenia.slice(0,10).map(z=>`<li><span class="dim" style="flex:0 0 105px">${kiedy(z.t)}</span><span>${E(z.n)}${z.x?': '+E(z.n===/*pl*/'Grzywna'?N(z.x)+' aUEC':PRZEW[z.x]||z.x):''}</span></li>`).join('')+'</ul>':'<p class="dim">Brak zdarzeń.</p>');
  $('lsh').textContent='Twoja gra'+(g.wersja?' w '+g.wersja:'');
  set('lst',dl([['Czas w grze',czasGry(g.czas)],['Uruchomienia gry',g.sesje],['Skoki kwantowe',g.skoki],['Zgłoszenia statku do ubezpieczenia',g.zgloszenia]]));
}
document.addEventListener('click',e=>{const k=e.target.dataset?.wiecej;if(k){wiecej[k]=!wiecej[k];zlogu()}});

C.odswiez=()=>{postac();zlogu();C.hangar?.()};addEventListener('hashchange',C.odswiez);C.odswiez();
});
