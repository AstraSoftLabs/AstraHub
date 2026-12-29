// Rysunek ładowni w panelu cargo: siatka statku i skrzynie w 3D, każdy towar w swoim kolorze. Rozkład liczy uklad.mjs.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H?.dymki||!$('zcg'))return;const {E,F}=H;
const st=document.createElement('style');st.textContent=`
#lwr{margin-top:12px;border:1px solid var(--line);border-radius:10px;background:radial-gradient(ellipse at 50% 60%,#1a2752,#0b1228 75%);overflow:hidden}#lwr[hidden]{display:none}#lwk{display:block;width:100%;cursor:grab;touch-action:pan-y;outline-offset:-3px}#lwk:active{cursor:grabbing}
#lws{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;padding:5px 12px;border-top:1px solid var(--line);font-size:14px;line-height:1.3;color:var(--dim)}#lws b{color:var(--ink)}#lws button{min-height:32px;padding:0 10px;font-size:13px;white-space:nowrap}#lws button[hidden]{display:none}
.kk{display:inline-block;width:12px;height:12px;margin-right:8px;border-radius:3px;background:var(--k)}#zcg tbody tr[data-n]:hover td{background:#ffffff0d}`;document.head.append(st);
$('zcg').insertAdjacentHTML('beforebegin','<div id="lwr" hidden><canvas id="lwk" tabindex="0" role="img"></canvas><div id="lws"><span id="lwt"></span><button type="button" id="lwo" hidden>Wyprostuj widok</button></div></div>');
const kan=$('lwk'),ctx=kan.getContext('2d');
// kolejność kolorów jest stała, a towar zachowuje swój, dopóki jest na statku; dziewiąty i nieznany są szare
const KOL=['#338ced','#e76624','#00a888','#d28e05','#e24d8b','#0aac23','#9887ef','#eb6263'],SZARY='#8895b8',kol=new Map();
H.kolorTow=(n,l)=>{if(!n)return SZARY;if(!kol.has(n)){const sa=new Set(l.map(x=>x.n)),zaj=new Set([...kol].filter(([k])=>sa.has(k)).map(([,v])=>v));for(const [k] of kol)if(!sa.has(k))kol.delete(k);kol.set(n,KOL.find(k=>!zaj.has(k))||SZARY)}return kol.get(n)};
const KAT0=-.62,NACH=.56,sN=Math.sin(NACH),cN=Math.cos(NACH);let kat=KAT0,U=null,L=[],klucz='',wzor='',nad=-1,wyr=null,frakcja=1,ani=0,cisza=matchMedia('(prefers-reduced-motion:reduce)'),bryly=[],scena=null,kolej={},plan=0,pros=0;
const odcien=(h,m)=>{const n=parseInt(h.slice(1),16),f=x=>Math.round(m<1?x*m:x+(255-x)*(m-1));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
// kilka siatek stoi obok siebie na wspólnej podłodze
function zbuduj(){
  const g=U.g,cel=Math.max(...g.map(s=>s[0]),Math.sqrt(g.reduce((a,[w,l])=>a+(w+1)*(l+1),0))*1.1);let x=0,y=0,rz=0;const G=[];for(const i of g.map((_,i)=>i).sort((a,b)=>g[b][1]-g[a][1]||g[b][0]-g[a][0])){const [w,l,h]=g[i];if(x&&x+w>cel){x=0;y+=rz+1;rz=0}G[i]={x,y,w,l,h};x+=w+1;rz=Math.max(rz,l)}
  const X=Math.max(...G.map(s=>s.x+s.w)),Y=Math.max(...G.map(s=>s.y+s.l)),Z=Math.max(...G.map(s=>s.h));
  scena={G,cx:X/2,cy:Y/2,R:Math.hypot(X,Y),Z};bryly=U.b.map((b,n)=>{const s=G[b.g];return {...b,n,x0:b.x+s.x,y0:b.y+s.y,z0:b.z,x1:b.x+s.x+b.w,y1:b.y+s.y+b.l,z1:b.z+b.h}});kolej={};
}
// od najdalszej do najbliższej; zależy tylko od ćwiartki, w której stoi widok
function kolejnosc(sx,sy){
  const k=sx+''+sy;if(kolej[k])return kolej[k];const n=bryly.length;
  if(n>900)return kolej[k]=[...bryly].sort((a,b)=>a.z0-b.z0||(a.x0+a.x1-b.x0-b.x1)*sx+(a.y0+a.y1-b.y0-b.y1)*sy);
  const zas=(a,b)=>!((sx>0?a.x1<=b.x0:a.x0>=b.x1)||(sy>0?a.y1<=b.y0:a.y0>=b.y1)||a.z1<=b.z0),byl=new Uint8Array(n),w=[];
  const idz=a=>{byl[a.n]=1;for(const b of bryly)if(!byl[b.n]&&zas(a,b))idz(b);w.push(a)};for(const b of bryly)if(!byl[b.n])idz(b);return kolej[k]=w;
}
function rysuj(){
  plan=0;if(!U||!scena||$('lwr').hidden)return;const r=kan.getBoundingClientRect();if(!r.width)return;
  const w=kan.clientWidth,s=w/(scena.R+1),wys=Math.round(Math.min(400,Math.max(150,(scena.R*sN+scena.Z*cN+1.2)*s))),u=Math.min(s,wys/(scena.R*sN+scena.Z*cN+1.2)),d=devicePixelRatio*r.width/w;
  if(kan.style.height!==wys+'px')kan.style.height=wys+'px';const pw=Math.round(w*d),ph=Math.round(wys*d);if(kan.width!==pw||kan.height!==ph){kan.width=pw;kan.height=ph}
  const c=Math.cos(kat),v=Math.sin(kat),ox=w/2,oy=(wys+scena.Z*cN*u)/2,P=(x,y,z)=>{const a=x-scena.cx,b=y-scena.cy;return [ox+(a*c-b*v)*u,oy+((a*v+b*c)*sN-z*cN)*u]},sciezka=p=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath()};
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,wys);ctx.lineJoin='round';
  for(const g of scena.G){
    sciezka([P(g.x,g.y,0),P(g.x+g.w,g.y,0),P(g.x+g.w,g.y+g.l,0),P(g.x,g.y+g.l,0)]);ctx.fillStyle='#22305e';ctx.fill();ctx.strokeStyle='#7fe3ec';ctx.lineWidth=1.2;ctx.stroke();
    ctx.beginPath();for(let i=1;i<g.w;i++){ctx.moveTo(...P(g.x+i,g.y,0));ctx.lineTo(...P(g.x+i,g.y+g.l,0))}for(let i=1;i<g.l;i++){ctx.moveTo(...P(g.x,g.y+i,0));ctx.lineTo(...P(g.x+g.w,g.y+i,0))}ctx.strokeStyle='#4a5c96';ctx.lineWidth=.6;ctx.stroke();
  }
  const sx=v>0?1:-1,sy=c>0?1:-1,t=ani?performance.now()-ani:1e9,ile=bryly.length,ladowane=Math.floor(ile*frakcja+1e-6),o=.05;pros=0;
  for(const b of kolejnosc(sx,sy)){
    const p=Math.min(1,Math.max(0,(t-(ile>1?b.n/(ile-1):0)*450)/380)),e=1-(1-p)**3,dz=(1-e)*5,duch=b.n>=ladowane;if(p<1)pros=1;if(p<=0)continue;
    const x0=b.x0+o,x1=b.x1-o,y0=b.y0+o,y1=b.y1-o,z0=b.z0+dz,z1=b.z1-o+dz,X=sx>0?x1:x0,Y=sy>0?y1:y0,k=H.kolorTow(L[b.i]?.n,L),bl=wyr!=null&&wyr!==b.i,naj=nad===b.n;
    const A=[[P(X,y0,z0),P(X,y1,z0),P(X,y1,z1),P(X,y0,z1)],[P(x0,Y,z0),P(x1,Y,z0),P(x1,Y,z1),P(x0,Y,z1)],[P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)]];b.A=A;
    ctx.globalAlpha=e*(bl?.25:1);
    A.forEach((f,i)=>{sciezka(f);if(duch){ctx.setLineDash([3,3]);ctx.strokeStyle=k;ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([]);return}
      ctx.fillStyle=odcien(k,(i===0?.52:i===1?.72:1)*(naj?1.18:1));ctx.fill();ctx.strokeStyle=naj?'#fff':odcien(k,.36);ctx.lineWidth=naj?1.6:.9;ctx.stroke();
      // rama kontenera
      const m=[0,1,2,3].reduce((a,j)=>[a[0]+f[j][0]/4,a[1]+f[j][1]/4],[0,0]),R=f.map(q=>[q[0]+(m[0]-q[0])*.16,q[1]+(m[1]-q[1])*.16]);if(u>9){sciezka(R);ctx.strokeStyle=i===2?'#ffffff55':'#0000003d';ctx.lineWidth=.8;ctx.stroke()}});
    if(!duch){ // rozmiar na wieku, wzdłuż skrzyni
      const dl=b.l>=b.w,fs=Math.min(b.w,b.l)*u*.62;if(fs>=8){let a=dl?[-v,c*sN]:[c,v*sN],q=dl?[-c,-v*sN]:[-v,c*sN];if(a[0]<0){a=a.map(x=>-x);q=q.map(x=>-x)}const [mx,my]=P((x0+x1)/2,(y0+y1)/2,z1);ctx.save();ctx.transform(a[0],a[1],q[0],q[1],mx,my);ctx.font=`700 ${fs}px Saira,"Segoe UI",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(F(b.q),0,fs*.05);ctx.restore()}
    }
    ctx.globalAlpha=1;
  }
  if(pros)odswiez();else if(ani&&t>900)ani=0;
}
const odswiez=()=>{plan||=requestAnimationFrame(rysuj)};
const wSrodku=(p,x,y)=>{let w=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>y!==p[j][1]>y&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])w=!w;return w};
function podKursorem(e){const r=kan.getBoundingClientRect(),k=kan.clientWidth/r.width,x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k,l=kolejnosc(Math.sin(kat)>0?1:-1,Math.cos(kat)>0?1:-1);for(let i=l.length-1;i>=0;i--)if(l[i].A?.some(f=>wSrodku(f,x,y)))return l[i].n;return -1}
function opis(){
  const b=bryly[nad],x=b&&L[b.i],h=b?`<b>${x?.n?E(x.n):'Nieznany towar'}</b>, skrzynia ${F(b.q)} SCU`:!U?'':U.reszta?`Na rysunku brakuje skrzyń: ${U.reszta}`:bryly.length?frakcja<1?'Załadunek trwa. Przerywane skrzynie są jeszcze w drodze.':'Przeciągnij, żeby obrócić.':'Ładownia jest pusta.';
  if($('lwt').innerHTML!==h)$('lwt').innerHTML=h;$('lwo').hidden=Math.abs(kat-KAT0)<.02;
}
const wskaz=n=>{if(n===nad)return;nad=n;wyr=n<0?null:bryly[n].i;opis();odswiez()};
let ciag=null;
kan.addEventListener('pointerdown',e=>{if(e.button)return;ciag={x:e.clientX,k:kat};kan.setPointerCapture(e.pointerId);wskaz(-1)});
kan.addEventListener('pointermove',e=>{if(ciag){kat=ciag.k-(e.clientX-ciag.x)*.011;opis();odswiez()}else wskaz(podKursorem(e))});
for(const n of ['pointerup','pointercancel'])kan.addEventListener(n,()=>{ciag=null});kan.addEventListener('pointerleave',()=>{if(!ciag)wskaz(-1)});
kan.addEventListener('keydown',e=>{const k={ArrowLeft:.2,ArrowRight:-.2}[e.key];if(!k)return;e.preventDefault();kat+=k;opis();odswiez()});
$('lwo').addEventListener('click',()=>{kat=KAT0;opis();odswiez();kan.focus()});
$('zcg').addEventListener('pointerover',e=>{const n=e.target.closest('tr[data-n]')?.dataset.n,i=n==null?null:+n;if(i!==wyr){wyr=i;odswiez()}});$('zcg').addEventListener('pointerleave',()=>{wyr=null;odswiez()});
new ResizeObserver(odswiez).observe($('lwr'));
// Wywoływane co sekundę z zasoby.js, gdy panel cargo jest otwarty. lad = {od, do} trwającego załadunku. Zwraca opis skrzyń dla wierszy tabeli.
H.rysLad=(id,k,lad)=>{
  const n=id+JSON.stringify([k.l,k.kiedy]);L=k.l;
  if(n!==klucz){const nowy=!klucz.startsWith(id);klucz=n;if(nowy){U=null;$('lwr').hidden=true}
    C.api('/api/ladownia?id='+encodeURIComponent(id)).then(j=>{if(klucz!==n)return;const z=JSON.stringify([id,j.g,j.b]);U=j;$('lwr').hidden=!j.g.length;if(!j.g.length)return;zbuduj();nad=-1;wyr=null;if(z!==wzor&&!cisza.matches)ani=performance.now();wzor=z;H.odsLad?.();opis();rysuj()},()=>{if(klucz===n)klucz=''})}
  const f=lad?Math.min(1,Math.max(0,(Date.now()-lad.od)/(lad.do-lad.od))):1;if(f!==frakcja){frakcja=f;opis();odswiez()}
  if(U&&kan.dataset.o!==klucz){kan.dataset.o=klucz;kan.setAttribute('aria-label',U.t?.length?U.t.map(t=>(L[t.i]?.n||'?')+' '+t.sk.map(([r,n])=>n+' × '+r+' SCU').join(', ')).join('; '):'Ładownia jest pusta.')}
  return U;
};
H.otworzLad=()=>{if(!cisza.matches)ani=performance.now();odswiez()};
});
