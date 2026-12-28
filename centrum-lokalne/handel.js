// Części wspólne zakładek: wysuwane panele, wykresy i sygnał na koniec odliczania.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H)return;
const {E}=H;
const st=document.createElement('style');st.textContent=`
.plk{display:inline-flex;gap:6px;align-items:center;border-radius:99px;padding:3px 11px;font-size:14px;line-height:1.35;border:1px solid var(--line);color:var(--dim)}.plk svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.plk.ok{color:#8ce6ba;border-color:#3b8566;background:#10302b}.plk.zle{color:#1d1200;background:#ffb52e;border-color:#ffb52e;font-weight:700}.plk.tu{color:var(--cyan);border-color:#3c7f8c}
.szuf{width:min(var(--w),100vw);max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:var(--deep);color:var(--ink);overscroll-behavior:contain}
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
/* skala zakładek Handel i Statystyki; pasek zakładek zostaje w pełnym rozmiarze */
:root{--sk:.75}`;
document.head.append(st);
// cofanie zostaje przy dzienniku, na wypadek błędnego wpisu
$('logh').querySelector('h2').after($('undo'));$('undo').style.margin='0 0 14px';

// ---------- sygnał, gdy kończy się skok, załadunek albo rozładunek; przełącznik jest w ustawieniach
let dzA=null,dzOn=localStorage.getItem('sc-dzwonek')!=='0',dzL=0,dzQ=0,dzP=0;
$('uhf').insertAdjacentHTML('beforebegin','<label class="ust"><b>Sygnał dźwiękowy</b><input type="checkbox" role="switch" id="dzw" aria-describedby="dzwd"><small id="dzwd">Koniec skoku, załadunku lub rozładunku. Po otwarciu panelu kliknij raz na stronie, żeby odblokować dźwięk.</small></label>');$('dzw').checked=dzOn;
// przeglądarka pozwala na dźwięk dopiero po pierwszym kliknięciu na stronie
const dzBudz=async()=>{try{dzA??=new AudioContext();if(dzA.state!=='running')await dzA.resume()}catch{}};
// komputer pokładowy: dwa krótkie sygnały i trzeci wyższy, z cichym echem
C.sygnal=(c,t)=>{
  const o=c.createGain(),d=c.createDelay(1),l=c.createBiquadFilter(),r=c.createGain();o.gain.value=1.6;d.delayTime.value=.12;l.frequency.value=3000;r.gain.value=.2;
  o.connect(c.destination);o.connect(d);d.connect(l).connect(r);r.connect(d);r.connect(c.destination);
  const ton=(typ,f,f2,g,s,dl)=>{const x=c.createOscillator(),v=c.createGain();x.type=typ;x.frequency.setValueAtTime(f,s);if(f2)x.frequency.exponentialRampToValueAtTime(f2,s+dl*.8);v.gain.setValueAtTime(.0001,s);v.gain.linearRampToValueAtTime(g,s+.003);v.gain.exponentialRampToValueAtTime(.0001,s+dl);x.connect(v).connect(o);x.start(s);x.stop(s+dl+.05)};
  [[0,880,.08,.06],[.1,880,.08,.06],[.2,1318.5,.32,.2]].forEach(([p,f,a,b])=>{ton('triangle',f,f*1.02,.22,t+p,a);ton('square',f*2,0,.018,t+p,b)});
  setTimeout(()=>[o,d,l,r].forEach(x=>x.disconnect()),3e3);
};
function dzwon(){
  if(!dzOn||dzA?.state!=='running')return false;const t=dzA.currentTime+.03;
C.sygnal(dzA,t);
  C.dzwonki=(C.dzwonki||0)+1;return true;
}
$('dzw').addEventListener('change',async e=>{dzOn=e.target.checked;localStorage.setItem('sc-dzwonek',dzOn?'1':'0');if(dzOn){await dzBudz();dzwon()}});
['pointerdown','keydown'].forEach(n=>document.addEventListener(n,()=>{if(dzOn)dzBudz()}));
C.tyk=()=>{
  const k=H.S.lad?.do||0,t=Date.now(),l=C.live;
  if(dzL&&k===dzL&&t>=k){dzL=0;dzwon()}else dzL=k>t?k:0;
  // koniec skoku: co najmniej 3 odczyty w skoku, potem 2 kolejne poza nim; utrata połączenia niczego nie kończy
  if(l?.status==='ok'){if(l.qt?.state===4){dzQ++;dzP=0}else if(dzQ){if(++dzP>1){if(dzQ>2)dzwon();dzQ=dzP=0}}}
};

// ---------- wysuwane panele
const szuflada=(id,cls,w,tyt,html)=>{const d=document.createElement('dialog');d.id=id;d.className='szuf '+cls;d.style.setProperty('--w',w);d.setAttribute('aria-labelledby',id+'-h');
  d.innerHTML=`<div><header><h2 id="${id}-h">${tyt}</h2><button type="button" data-zam>Zamknij</button></header>${html}</div>`;
  d.addEventListener('click',e=>{if(e.target===d||'zam' in e.target.dataset)d.close()});document.body.append(d);
  const u=document.createElement('button');u.type='button';u.className='uch '+(cls?'pr':'l');u.dataset.szuf=id;u.textContent=tyt;document.body.append(u);return d};
document.addEventListener('click',e=>{const id=e.target.dataset?.szuf;if(id)$(id).showModal()});
H.szuflada=szuflada;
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
