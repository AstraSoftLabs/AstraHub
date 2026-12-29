// Części wspólne zakładek: wysuwane panele, wykresy, powiadomienia i ich dźwięki.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H)return;
const {E}=H;
const st=document.createElement('style');st.textContent=`
#dym{position:fixed;inset:auto;margin:0;box-sizing:border-box;zoom:var(--pw);pointer-events:none;width:max-content;max-width:330px;padding:10px 14px;border:1px solid var(--cyan);border-radius:12px;background:linear-gradient(180deg,#1b2850,#0b1228);box-shadow:0 10px 30px #000b;color:var(--ink);font-size:15px;line-height:1.4;font-weight:400;white-space:pre-line;overflow-wrap:break-word;font-variant-numeric:tabular-nums}
.plk{display:inline-flex;gap:6px;align-items:center;border-radius:99px;padding:3px 11px;font-size:14px;line-height:1.35;border:1px solid var(--line);color:var(--dim)}.plk svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.plk.ok{color:#8ce6ba;border-color:#3b8566;background:#10302b}.plk.zle{color:#1d1200;background:#ffb52e;border-color:#ffb52e;font-weight:700}.plk.tu{color:var(--cyan);border-color:#3c7f8c}
.szuf{width:min(calc(var(--w)*var(--pw)),100vw);max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:var(--deep);color:var(--ink);overscroll-behavior:contain}
.szuf.p{margin-left:auto}.szuf::backdrop{background:#02040cc8}.szuf>div{container:szuf/inline-size;padding:0 24px 32px}
.szuf[open]{animation:zl .28s cubic-bezier(.2,.8,.2,1)}.szuf.p[open]{animation-name:zp}@keyframes zl{from{transform:translateX(-100%)}}@keyframes zp{from{transform:translateX(100%)}}
.szuf header{position:sticky;top:0;z-index:3;display:flex;justify-content:space-between;align-items:center;gap:16px;background:var(--deep);padding:16px 0 12px;border-bottom:2px solid var(--line);margin-bottom:14px}.szuf header h2{margin:0;font-size:28px}
html:has(.szuf[open]){overflow:hidden}
.uch{position:fixed;top:50%;z-index:5;writing-mode:vertical-rl;min-height:0;padding:20px 9px;background:var(--coral);border-color:var(--coral);color:var(--dark);font-weight:700}.uch:hover{background:#ffab8d}
.uch.l{left:0;transform:translateY(-50%) rotate(180deg);border-radius:4px 0 0 4px}.uch.pr{right:0;transform:translateY(-50%);border-radius:4px 0 0 4px}
.wyk{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:14px;margin-top:14px}.wyk section{border:1px solid var(--line);border-radius:12px;background:linear-gradient(180deg,#121c3d,#0c1430);padding:16px 18px 12px}
.wyk h3{margin:0;font-size:19px}.wyk .gl{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:space-between;align-items:center;min-height:46px}.wyk .gl select{width:auto;flex:0 1 auto;max-width:100%}.wyk select{height:44px}
.wk{position:relative;margin-top:8px}.wk svg{display:block;width:100%;height:210px;outline-offset:2px}.wk text{fill:var(--dim);font-size:13px;font-family:inherit}
.wk .tip{position:absolute;top:0;left:0;pointer-events:none;background:linear-gradient(180deg,#1b2850,#0b1228);color:var(--dim);border:1px solid var(--cyan);border-radius:12px;box-shadow:0 10px 30px #000b;padding:10px 14px;font-size:14px;line-height:1.4;max-width:250px;z-index:2;font-variant-numeric:tabular-nums}.wk .tip b{display:block;font-size:19px;line-height:1.2;margin-bottom:3px;color:var(--ink)}
.leg{display:flex;gap:18px;font-size:14px;color:var(--dim)}.leg i{display:inline-block;width:16px;height:3px;margin-right:7px;vertical-align:middle}
body:not([data-tab=zasoby]) .uch:not([data-na]),body:not([data-tab=hangar]) .uch[data-na]{display:none}@media(max-width:1180px){.uch{padding:16px 5px;font-size:15px;line-height:1.3}}
@media(prefers-reduced-motion:reduce){.szuf[open]{animation:none}}
@media(max-width:560px){.szuf>div{padding-inline:16px}}
#pow{position:relative;display:grid;place-items:center;width:40px;min-height:36px;padding:0;border:1px solid var(--line);border-radius:8px;background:none;color:var(--dim)}#pow:hover{color:var(--ink);background:var(--up)}#pow svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
#zk #pow:has(i:not([hidden])){display:flex;align-items:center;gap:6px;width:auto;padding:0 8px}#zk #pow i{display:grid;place-items:center;width:auto;min-width:19px;height:19px;padding:0 5px;margin:0;border-radius:99px;background:var(--coral);color:var(--dark);font:700 12px/1 inherit;font-family:inherit;font-style:normal}#zk #pow i[hidden]{display:none}
#dzb{min-height:32px;padding:3px 12px;font-size:14px;border-radius:99px;background:#ffb52e;border-color:#ffb52e;color:#1d1200;font-weight:700;white-space:nowrap}#dzb[hidden]{display:none}
#powl{list-style:none;margin:0;padding:0}#powl li{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:2px 12px;align-items:start;padding:11px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.35}#powl li.pu{display:block;color:var(--dim)}#powl svg{width:22px;height:22px;fill:none;stroke:var(--dim);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}#powl b{display:block}#powl span,#powl time{font-size:14px;color:var(--dim)}#powl .no svg{stroke:var(--coral)}#powl .no time{color:var(--coral);font-weight:600}
#powu{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 12px}#powu button{min-height:38px;padding:4px 14px;font-size:15px}#powp p{font-size:14px;line-height:1.4}
.ust.pod{padding:6px 0 6px 18px}.ust.pod b{font-weight:500}.ust.pod input{grid-row:1}.ust:has(input:disabled){cursor:default}.ust:has(input:disabled) b{color:var(--dim)}.ust input:disabled{opacity:.45;cursor:default}
/* skala zakładek Handel i Statystyki; pasek zakładek zostaje w pełnym rozmiarze */
:root{--sk:.7875}`;
document.head.append(st);
// ---------- powiadomienia: pięć zdarzeń, każde z własnym dźwiękiem; wspólny przełącznik i po jednym na zdarzenie są w ustawieniach
const ZD=[['lot','Koniec lotu'],['ladunek','Koniec załadunku'],['kiosk1','Start skanowania kiosku'],['kiosk3','Kiosk: przewiń listę'],['kiosk2','Koniec skanowania kiosku']];
let dzA=null,dzOn=localStorage.getItem('sc-dzwonek')!=='0',dzL=0,dzQ=0,dzP=0,dzK,dzS=0,dzN=-1,dzB=false,dzD=null,dzE=null,dzNie=[];
try{const o=JSON.parse(localStorage.getItem('sc-dzwieki-bez')||'[]');if(Array.isArray(o))dzNie=o}catch{}
$('uhf').insertAdjacentHTML('beforebegin',`<div role="group" aria-label="Dźwięki" id="dzg"><label class="ust"><b>Wszystkie dźwięki</b><input type="checkbox" role="switch" id="dzw" aria-describedby="dzwd"><small id="dzwd">Gdy przeglądarka zablokuje dźwięk, na górnym pasku pojawi się przycisk „Włącz dźwięk”.</small></label>${ZD.map(([k,n])=>`<label class="ust pod"><b>${n}</b><input type="checkbox" role="switch" data-dz="${k}"></label>`).join('')}</div>`);
const dzUst=()=>{$('dzw').checked=dzOn;for(const i of $('dzg').querySelectorAll('[data-dz]')){i.checked=!dzNie.includes(i.dataset.dz);i.disabled=!dzOn}};dzUst();
// Część przeglądarek pozwala na dźwięk dopiero po kliknięciu na stronie, a inne od razu. Próbuję więc przy starcie, a gdy się nie uda, pasek pokazuje przycisk.
$('czas').insertAdjacentHTML('beforebegin','<button type="button" id="dzb" hidden>Włącz dźwięk</button>');
const dzStan=()=>{$('dzb').hidden=!dzOn||dzA?.state==='running'},dzNowy=()=>{if(!dzA){dzA=new AudioContext();dzA.addEventListener('statechange',dzStan)}return dzA};
const dzBudz=async()=>{try{const a=dzNowy();if(a.state!=='running')await a.resume()}catch{}dzStan()};
if(dzOn)try{dzNowy().resume().catch(()=>{})}catch{}setTimeout(dzStan,1500);
$('dzb').addEventListener('click',async()=>{await dzBudz();dzwon(ZD.find(z=>!dzNie.includes(z[0]))?.[0])});
// lot: komputer pokładowy (dwa krótkie sygnały i trzeci wyższy); kiosk: te same dwie nuty w górę na start i w dół na koniec, a prośba o przewinięcie to pytanie: druga nuta podjeżdża w górę i zostaje bez rozwiązania; ładunek: miękki akord. Wszystkie z cichym echem.
C.sygnal=(c,t,k='lot')=>{
  const o=c.createGain(),d=c.createDelay(1),l=c.createBiquadFilter(),r=c.createGain();o.gain.value=1.6;d.delayTime.value=.12;l.frequency.value=3000;r.gain.value=.2;
  o.connect(c.destination);o.connect(d);d.connect(l).connect(r);r.connect(d);r.connect(c.destination);
  const ton=(typ,f,f2,g,s,dl,na=.003)=>{s+=t;const x=c.createOscillator(),v=c.createGain();x.type=typ;x.frequency.setValueAtTime(f,s);if(f2)x.frequency.exponentialRampToValueAtTime(f2,s+dl*.8);v.gain.setValueAtTime(.0001,s);v.gain.linearRampToValueAtTime(g,s+na);v.gain.exponentialRampToValueAtTime(.0001,s+dl);x.connect(v).connect(o);x.start(s);x.stop(s+dl+.05)};
  const dwie=(a,b,n)=>{ton('sine',a,0,.2,0,.24,.01);ton('sine',b,0,.2,.15,.5,.01);ton('triangle',n,0,.07,.15,.4,.01)};
  if(k==='kiosk1')dwie(988,1480,740);
  else if(k==='kiosk2')dwie(1480,988,494);
  else if(k==='kiosk3'){ton('sine',784,0,.2,0,.2,.01);ton('sine',880,1174.7,.2,.17,.5,.02);ton('triangle',440,587.3,.06,.17,.42,.02)}
  else if(k==='ladunek')[[440,.13],[554.4,.1],[659.3,.08]].forEach(([f,g])=>ton('sine',f,0,g,0,.55,.02));
  else [[0,880,.08,.06],[.1,880,.08,.06],[.2,1318.5,.32,.2]].forEach(([p,f,a,b])=>{ton('triangle',f,f*1.02,.22,p,a);ton('square',f*2,0,.018,p,b)});
  setTimeout(()=>[o,d,l,r].forEach(x=>x.disconnect()),3e3);
};
function dzwon(k){
  if(!k||!dzOn||dzNie.includes(k)||!dzA)return false;
  const graj=()=>{C.sygnal(dzA,dzA.currentTime+.03,k);C.dzwonki=(C.dzwonki||0)+1;return true};if(dzA.state==='running')return graj();
  // dźwięk uśpiony, na przykład po zmianie słuchawek: budzę go, ale spóźnionego sygnału już nie gram
  const t=Date.now();dzA.resume().then(()=>{if(Date.now()-t<2e3)graj()},()=>{});dzStan();return false;
}
// lista zostaje w przeglądarce; zapisane są same dane, a tekst powstaje przy rysowaniu, więc działa też po zmianie języka
// sama nazwa układu niczego nie mówi: gra podaje ją, gdy statek jest w otwartym kosmosie
const dokl=n=>n&&!/^(Stanton|Pyro|Nyx)( System)?$/.test(n)?n:'';
const POW='sc-powiadomienia',powL=()=>{try{const l=JSON.parse(localStorage.getItem(POW)||'[]');return Array.isArray(l)?l.filter(z=>z.k!=='lot'||dokl(z.m)):[]}catch{return []}},powN=()=>+localStorage.getItem(POW+'-t')||0,powW=()=>localStorage.getItem(POW+'-bez')==='1'; // powW: gracz nie chce liczby przy dzwonku, wpisy zbierają się dalej
const IK={lot:'M3 12h13M11 6l6 6-6 6M21 5v14',ladunek:'M4 8l8-4 8 4v8l-8 4-8-4ZM4 8l8 4 8-4M12 12v8',kiosk1:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16',kiosk3:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M12 7v10M8.500 13.500 12 17l3.500-3.500',kiosk2:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 12l3 3 5-6'};
$('ust').insertAdjacentHTML('beforebegin','<button type="button" id="pow" data-dym="Powiadomienia" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15ZM10 21h4"/></svg><i hidden></i></button>');
function powRys(){
  const l=powL(),d=$('powp');if(d.open)localStorage.setItem(POW+'-t',Date.now());
  const n=powW()?0:l.filter(z=>z.t>powN()).length,b=$('pow'),i=b.querySelector('i');i.hidden=!n;i.textContent=n>9?'9+':n;b.setAttribute('aria-label',n?`Powiadomienia, nowe: ${n}`:'Powiadomienia');
  $('powc').hidden=!l.length;
  $('powl').innerHTML=l.length?l.map(z=>{const dzis=new Date(z.t).toDateString()===new Date().toDateString(),op=[z.m,z.k==='kiosk2'&&z.n&&`zapisane towary: ${z.n}`,z.br?.length&&`brakuje: ${z.br.join(', ')}`].filter(Boolean);
    return `<li${z.t>powOd?' class="no"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[z.k]||IK.lot}"/></svg><div><b>${z.k==='ladunek'?z.b?'Koniec załadunku':'Koniec rozładunku':ZD.find(x=>x[0]===z.k)?.[1]||''}</b>${op.length?`<span>${op.map(E).join(', ')}</span>`:''}</div><time datetime="${new Date(z.t).toISOString()}">${new Date(z.t).toLocaleString('pl-PL',dzis?{hour:'2-digit',minute:'2-digit'}:{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}</time></li>`}).join('')
    :'<li class="pu">Nie ma jeszcze powiadomień. Pojawi się tu koniec lotu, koniec załadunku i kolejne etapy skanowania kiosku.</li>';
}
let powOd=0; // co było nowe w chwili otwarcia, zostaje wyróżnione do zamknięcia
function zdarzenie(k,x={}){wpis(k,Date.now(),x);dzwon(k)}
function wpis(k,t,x={}){
  const l=powL();if(!l.some(z=>z.k===k&&Math.abs(t-z.t)<5e3)){l.unshift({k,t,...x});l.sort((a,b)=>b.t-a.t);try{localStorage.setItem(POW,JSON.stringify(l.slice(0,50)))}catch{}} // druga otwarta karta widzi to samo zdarzenie
  powRys();
}
// Gdzie skończył się skok: cel z telemetrii, cel z logu gry (dopiero gdy log potwierdzi dolot, bo przystanek po drodze to nie cel),
// a bez nich miejsce, w którym statek potem jest. Zwraca nazwę, '' = jeszcze nie wiadomo, null = już się nie dowiem.
function dolot(d,l,teraz){
  if(l.qt?.state===4)return null;
  if(dokl(d.dest))return d.dest;
  if(dokl(d.cel)&&l.lot?.t!==d.lt)return d.cel;
  const m=dokl(l.loc?.h?.at(-1));if(m&&(/ station| gateway|^[A-Z]{3}-L\d/i.test(m)||teraz-d.t>2e4))return m;
  return teraz-d.t>6e5?null:'';
}
// włączony przełącznik od razu daje próbkę swojego dźwięku
$('dzg').addEventListener('change',async e=>{const k=e.target.dataset.dz,wl=e.target.checked;
  if(k){dzNie=dzNie.filter(x=>x!==k);if(!wl)dzNie.push(k);localStorage.setItem('sc-dzwieki-bez',JSON.stringify(dzNie))}else{dzOn=wl;localStorage.setItem('sc-dzwonek',dzOn?'1':'0')}
  dzUst();dzStan();if(wl){await dzBudz();dzwon(k||ZD.find(z=>!dzNie.includes(z[0]))?.[0])}});
['pointerdown','keydown'].forEach(n=>document.addEventListener(n,e=>{if(dzOn&&e.target.id!=='dzb')dzBudz()}));
C.tyk=()=>{
  const k=H.S.lad?.do||0,t=Date.now(),l=C.live;
  const tu=l?.status==='ok'&&l.loc?.h?.at(-1)||'';
  if(dzL&&k===dzL&&t>=k){dzL=0;zdarzenie('ladunek',{b:dzB,m:tu})}else if(dzL=k>t?k:0)dzB=!!H.S.lad.buy;
  // koniec skoku: co najmniej 3 odczyty w skoku, potem 2 kolejne poza nim; utrata połączenia niczego nie kończy
  if(l?.status==='ok'){
    if(dzE){const m=dolot(dzE,l,t);if(m)wpis('lot',dzE.t,{m});if(m!=='')dzE=null}
    if(l.qt?.state===4){dzQ++;dzP=0;dzD={dest:l.qt.dest||dzD?.dest,...(l.lot?{cel:l.lot.cel,lt:l.lot.t}:{cel:dzD?.cel,lt:dzD?.lt})}}
    // dźwięk od razu, a wpis dopiero wtedy, gdy wiadomo, gdzie statek doleciał
    else if(dzQ&&++dzP>1){if(dzQ>2){dzE={...dzD,t};dzwon('lot')}dzQ=dzP=0;dzD=null}}
  // Skanowanie: start na otwarcie kiosku, prośba o przewinięcie, gdy to, co widać, jest zapisane, a czegoś jeszcze brakuje, i koniec, gdy zapisane jest wszystko
  // albo gracz zamknął kiosk. Prośba wraca dopiero, gdy przybyło towarów. Nieudany odczyt jest bez dźwięku.
  const s=C.kiosk;if(s){
    const od=s.od||0,br=(s.tow||[]).filter(x=>x.q==null).map(x=>x.n),widac=s.st==='ok'&&s.faza==='zapisane',cale=widac&&!br.length;
    if(dzK===undefined){dzK=od;if(s.czyta&&!cale)dzS=od} // strona otwarta w trakcie skanowania: bez startu, ale z dalszym ciągiem
    if(od!==dzK){dzK=od;dzS=0;dzN=-1;if(s.czyta){dzS=od;zdarzenie('kiosk1',{m:tu})}}
    else if(dzS&&s.st==='ok'&&(cale||!s.czyta&&s.n)){dzS=0;zdarzenie('kiosk2',{m:tu,n:s.n,...(br.length?{br}:{})})}
    else if(dzS&&widac&&s.czyta&&s.n!==dzN){dzN=s.n;zdarzenie('kiosk3',{m:tu,br})}
  }
};

// ---------- wysuwane panele
// Jedyny dymek podpowiedzi w panelu. Element dostaje data-dym="tekst"; nigdy title, bo to włącza dymek przeglądarki.
// H.dymki[id elementu] = funkcja zwracająca HTML, gdy sam tekst nie wystarczy.
H.dymki={};
{const d=document.createElement('div');d.id='dym';d.popover='manual';d.setAttribute('role','tooltip');document.body.append(d);let el=null,cel=null,blok=null,tim=0,mx=-1,my=-1,html='';
const tresc=e=>H.dymki[e.id]?.()||(e.dataset.dym===e.textContent&&e.scrollWidth<=e.clientWidth?'':E(e.dataset.dym||''));
const schowaj=()=>{clearTimeout(tim);cel=null;if(!el)return;if(el.getAttribute('aria-describedby')==='dym')el.removeAttribute('aria-describedby');el=null;html='';if(d.matches(':popover-open'))d.hidePopover()};
const poloz=()=>{const a=el.getBoundingClientRect(),b=d.getBoundingClientRect(),m=8,s=parseFloat(getComputedStyle(d).zoom)||1,x=Math.max(m,Math.min(innerWidth-b.width-m,a.left+a.width/2-b.width/2)),y=a.bottom+m+b.height<=innerHeight-m?a.bottom+m:Math.max(m,a.top-b.height-m);d.style.left=x/s+'px';d.style.top=y/s+'px'};
const pokaz=e=>{const h=tresc(e);schowaj();if(!h||!e.isConnected)return;el=cel=e;html=h;d.innerHTML=h;if(!e.hasAttribute('aria-describedby')&&e.getAttribute('aria-label')!==e.dataset.dym)e.setAttribute('aria-describedby','dym');d.showPopover();poloz()};
const nad=e=>{if(e===cel)return;if(e!==blok)blok=null;const byl=!!el;if(!e||e===blok){schowaj();return}if(byl){pokaz(e);return}schowaj();cel=e;tim=setTimeout(()=>pokaz(e),150)};
const pod=()=>document.elementFromPoint(mx,my)?.closest('[data-dym]')||null;
// elementFromPoint, bo wyłączone przyciski nie są celem zdarzeń myszy
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;nad(e.buttons?null:pod())},true);
document.addEventListener('pointerdown',()=>{blok=mx<0?null:pod();schowaj()},true);
document.documentElement.addEventListener('pointerleave',()=>{mx=my=-1;schowaj()});
document.addEventListener('focusin',e=>{const t=e.target.closest?.('[data-dym]');if(t&&e.target.matches(':focus-visible'))pokaz(t)});
document.addEventListener('focusout',()=>schowaj());addEventListener('keydown',e=>{if(e.key==='Escape')schowaj()});
for(const n of ['scroll','resize','hashchange','blur'])addEventListener(n,()=>schowaj(),true);
// panel odświeża się sam: dymek nadąża za treścią i za elementem narysowanym od nowa
setInterval(()=>{if(!el)return;if(!el.isConnected){const n=mx<0?null:pod();n?pokaz(n):schowaj();return}if(!el.getClientRects().length)return schowaj();const h=tresc(el);if(h!==html){if(!h)return schowaj();html=h;d.innerHTML=h}poloz()},250)}
const szuflada=(id,cls,w,tyt,html)=>{const d=document.createElement('dialog');d.id=id;d.className='szuf '+cls;d.style.setProperty('--w',w);d.setAttribute('aria-labelledby',id+'-h');
  d.innerHTML=`<div><header><h2 id="${id}-h">${tyt}</h2><button type="button" data-zam>Zamknij</button></header>${html}</div>`;
  d.addEventListener('click',e=>{if(e.target===d||'zam' in e.target.dataset)d.close()});document.body.append(d);
  const u=document.createElement('button');u.type='button';u.className='uch '+(cls?'pr':'l');u.dataset.szuf=id;u.textContent=tyt;document.body.append(u);return d};
document.addEventListener('click',e=>{const id=e.target.dataset?.szuf;if(id)$(id).showModal()});
H.szuflada=szuflada;
const powp=szuflada('powp','p','400px','Powiadomienia','<ul id="powl"></ul><div id="powu"><button type="button" id="powc">Wyczyść</button><button type="button" id="powd">Ustawienia dźwięków</button></div><p class="dim">Panel zapisuje zdarzenia tylko wtedy, gdy ta strona jest otwarta. Zostaje 50 ostatnich.</p>');document.querySelector('.uch[data-szuf=powp]').remove();
$('dzg').insertAdjacentHTML('beforebegin','<label class="ust"><b>Liczba nowych powiadomień</b><input type="checkbox" role="switch" id="pws" aria-describedby="pwsd"><small id="pwsd">Pokazuje się przy dzwonku. Po wyłączeniu wpisy nadal trafiają na listę.</small></label>');$('pws').checked=!powW();
// po włączeniu liczą się tylko wpisy od tej chwili
$('pws').addEventListener('change',e=>{localStorage.setItem(POW+'-bez',e.target.checked?'0':'1');if(e.target.checked)localStorage.setItem(POW+'-t',Date.now());powRys()});
$('pow').addEventListener('click',()=>{powOd=powN();powp.showModal();powRys()});powp.addEventListener('close',powRys);
$('powc').addEventListener('click',()=>{localStorage.removeItem(POW);powRys();powp.querySelector('[data-zam]').focus()});
$('powd').addEventListener('click',()=>{powp.close();$('ust').click();$('dzw').focus()});
addEventListener('storage',e=>{if(e.key?.startsWith(POW))powRys()});powRys();
addEventListener('hashchange',()=>document.querySelectorAll('.szuf[open]').forEach(d=>d.close()));

// ---------- wykresy: jedna seria w jednym kolorze; ceny kupna i sprzedaży w dwóch, z legendą
const K1='#f0694a',K2='#35a7b8',data=t=>new Date(t).toLocaleString('pl-PL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
const skr=n=>{const a=Math.abs(n),f=(x,d)=>x.toLocaleString('pl-PL',{maximumFractionDigits:d});return a>=1e6?f(n/1e6,2)+' mln':a>=1e4?f(n/1e3,0)+' tys.':a>=1e3?f(n/1e3,1)+' tys.':f(n,0)};
function skala(a,b){if(a===b){a=Math.min(0,a);b=Math.max(b,a+1)}const s0=(b-a)/4,p=10**Math.floor(Math.log10(s0)),s=[1,2,2.5,5,10].find(k=>k*p>=s0)*p,l=Math.floor(a/s)*s,w=[];for(let v=l;v<b+s*.999;v+=s)w.push(+v.toPrecision(12));return w}
const wykresy={};
// o: {typ:'linia'|'slupki', p:[{y,t,k?,tip}], zero, opis}
function wykres(id,o){
  const el=$(id),W=Math.round(el.clientWidth);if(!W)return;
  const klucz=JSON.stringify([W,o]);if(wykresy[id]?.klucz===klucz)return;
  const P=o.p,Hh=210,ys=P.map(p=>p.y),sk=skala(o.zero?Math.min(0,...ys):Math.min(...ys),o.zero?Math.max(0,...ys):Math.max(...ys)),lo=sk[0],hi=sk.at(-1);
  const L=Math.max(...sk.map(v=>skr(v).length))*7+10,Rr=10,T=12,D=26,w=W-L-Rr,h=Hh-T-D,Y=v=>T+h*(1-(v-lo)/(hi-lo)),n=P.length;
  const X=i=>o.typ==='slupki'?L+w*(i+.5)/Math.max(n,4):L+(n>1?w*i/(n-1):w/2);
  let g=sk.map(v=>`<line x1="${L}" x2="${W-Rr}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v===0?'#6177ab':'#22304f'}"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${skr(v)}</text>`).join('');
  if(o.typ==='slupki'){const b=Math.min(24,w/Math.max(n,4)-2);
    P.forEach((p,i)=>{const y0=Y(0),y1=Y(p.y),hh=Math.max(1,Math.abs(y1-y0)),x=X(i)-b/2,r=Math.min(4,hh,b/2);
      g+=`<path data-i="${i}" fill="${K1}" d="${p.y>=0?`M${x} ${y0}V${y0-hh+r}q0 ${-r} ${r} ${-r}h${b-2*r}q${r} 0 ${r} ${r}V${y0}Z`:`M${x} ${y0}V${y0+hh-r}q0 ${r} ${r} ${r}h${b-2*r}q${r} 0 ${r} ${-r}V${y0}Z`}"/>`});
  }else for(const [k,kol] of o.serie||[[undefined,K1]]){
    const q=P.map((p,i)=>[X(i),Y(p.y),p.k]).filter(p=>p[2]===k);if(!q.length)continue;
    if(!o.serie&&q.length>1)g+=`<path fill="url(#${id}g)" d="M${q[0][0]} ${Y(Math.max(lo,Math.min(hi,0)))}L${q.map(a=>a[0]+' '+a[1]).join('L')}V${Y(Math.max(lo,Math.min(hi,0)))}Z"/>`;
    g+=`<path fill="none" stroke="${kol}" stroke-width="2" stroke-linejoin="round" d="M${q.map(a=>a[0]+' '+a[1]).join('L')}"/>`;
    for(const a of q.length<=16?q:q.slice(-1))g+=`<circle cx="${a[0]}" cy="${a[1]}" r="4.5" fill="${kol}" stroke="#0e1735" stroke-width="2"/>`;
  }
  const dz=t=>new Date(t).toLocaleDateString('pl-PL',{day:'numeric',month:'numeric'}),jeden=dz(P[0].t)===dz(P[n-1].t),kr=t=>jeden?new Date(t).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'}):dz(t),ta=kr(P[0].t),tb=kr(P[n-1].t);
  g+=o.typ==='slupki'?P.map((p,i)=>n<=10||i%Math.ceil(n/8)===0?`<text x="${X(i)}" y="${Hh-6}" text-anchor="middle">${i+1+(o.od||0)}</text>`:'').join(''):`<text x="${n>1?L:X(0)}" y="${Hh-6}"${n>1?'':' text-anchor="middle"'}>${ta}</text>${n>1?`<text x="${W-Rr}" y="${Hh-6}" text-anchor="end">${tb}</text>`:''}`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${Hh}" role="img" tabindex="0" aria-label="${E(o.opis)}"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K1}" stop-opacity=".34"/><stop offset="1" stop-color="${K1}" stop-opacity=".03"/></linearGradient></defs>${g}<line class="kr" y1="${T}" y2="${T+h}" stroke="#b3c0e0" stroke-width="1" visibility="hidden"/></svg><div class="tip" role="status" hidden></div>`;
  const svg=el.firstChild,tip=el.lastChild,li=svg.querySelector('.kr');let ak=-1;
  const pokaz=i=>{ak=i;const p=P[i],x=X(i);tip.hidden=false;tip.innerHTML=`<b>${E(p.tip[0])}</b>${p.tip.slice(1).map(E).join('<br>')}`;
    tip.style.transform=`translate(${Math.max(0,Math.min(W-tip.offsetWidth,x>W/2?x-tip.offsetWidth-12:x+12))}px,${Math.max(0,Math.min(Hh-tip.offsetHeight,Y(p.y)-tip.offsetHeight/2))}px)`;
    li.setAttribute('x1',x);li.setAttribute('x2',x);li.setAttribute('visibility',o.typ==='slupki'?'hidden':'visible');svg.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('opacity',b.dataset.i==i?1:.55))};
  const schowaj=()=>{ak=-1;tip.hidden=true;li.setAttribute('visibility','hidden');svg.querySelectorAll('[data-i]').forEach(b=>b.removeAttribute('opacity'))};
  svg.addEventListener('pointermove',e=>{const g=svg.getBoundingClientRect(),x=(e.clientX-g.left)*W/g.width;let b=0;for(let i=1;i<n;i++)if(Math.abs(X(i)-x)<Math.abs(X(b)-x))b=i;pokaz(b)});
  svg.addEventListener('pointerleave',schowaj);svg.addEventListener('blur',schowaj);
  svg.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pokaz(Math.max(0,Math.min(n-1,ak<0?(d>0?0:n-1):ak+d)))}});
  wykresy[id]={klucz};
}
const pusty=(id,t)=>{const h=`<p class="dim" style="padding:20px 0">${t}</p>`;if(wykresy[id]?.klucz!==h){$(id).innerHTML=h;wykresy[id]={klucz:h}}};
H.wykres=wykres;H.pusty=pusty;
});
