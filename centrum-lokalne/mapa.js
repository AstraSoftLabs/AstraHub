// Zakładka „Mapa”: galaktyka z tunelami, układy z planetami i stacjami, a w panelu z prawej szczegóły wybranego miejsca.
// Rysuje się tylko po zmianie widoku, żeby nie zabierać mocy grze.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H)return;
const {E,F}=H,norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/ł/g,'l');
const TYP={gw:'Gwiazda',pl:'Planeta',ks:'Księżyc',la:'Punkt Lagrange’a',br:'Tunel skokowy',st:'Stacja',mi:'Miasto',pz:'Placówka',in:'Inne miejsce',pa:'Pas asteroid'};
const GRUPY=[['pl','Planety'],['mi','Miasta'],['st','Stacje'],['ks','Księżyce'],['pz','Placówki'],['br','Tunele skokowe'],['la','Punkty Lagrange’a'],['pa','Pasy asteroid'],['in','Inne miejsca']];
const RODZ={'Super-Earth':'Superziemia','Gas Giant':'Gazowy olbrzym','Terrestrial Rocky':'Planeta skalista','Smog Planet':'Planeta smogowa','Ice Giant':'Lodowy olbrzym','Protoplanet':'Protoplaneta','Mesoplanet':'Mezoplaneta','Chthonian Planet':'Planeta chtoniczna','Super Jupiter':'Superjowisz','Dwarf Planet':'Planeta karłowata','Iron Planet':'Planeta żelazna','Desert Planet':'Planeta pustynna','Ocean Planet':'Planeta oceaniczna','Puffy Planet':'Planeta rozdęta','Ice Planet':'Planeta lodowa','Lava Planet':'Planeta lawowa','Gas Dwarf':'Gazowy karzeł','Coreless Planet':'Planeta bez jądra','Artificial':'Planeta sztuczna','Rogue Planet':'Planeta samotna','Carbon Planet':'Planeta węglowa','Evaporating Planet':'Planeta parująca','Planetary Moon':'Księżyc',
 'Black Hole':'Czarna dziura','System Belt':'Pas asteroid','Planetary Ring':'Pierścień planety','System Cluster':'Gromada asteroid','Asteroid Field':'Pole asteroid','Asteroid Belt':'Pas asteroid','UGF':'Podziemny obiekt','Underground Facility (UGF)':'Podziemny obiekt','Comm Array':'Przekaźnik łączności','Skyscraper':'Wieżowiec','Distribution Center':'Centrum dystrybucji','Distribution Centre':'Centrum dystrybucji','FOB':'Wysunięta baza','Spaceport':'Port kosmiczny','Racetrack':'Tor wyścigowy','Cave':'Jaskinia','Prison':'Więzienie','Natural Landmark':'Cud natury','Outpost':'Placówka','Space Station':'Stacja','Starbase':'Baza gwiezdna','Orbital Defense':'Obrona orbitalna','Probe':'Sonda'};
const USL={refinery:'Rafineria',cargo_center:'Centrum cargo',clinic:'Klinika',food:'Jedzenie',shops:'Sklepy',refuel:'Tankowanie',repair:'Naprawa',habitation:'Kwatery',trade_terminal:'Handel towarami',loading_dock:'Dok załadunkowy',docking_port:'Port dokujący',freight_elevator:'Winda towarowa'};
const TER=[['commodity','Handel towarami'],['commodity_raw','Skup surowców'],['refinery','Rafineria'],['vehicle_buy','Zakup statków'],['vehicle_rent','Wynajem statków'],['item','Sklepy i usługi'],['fuel','Paliwo i lądowisko']];
const rodzaj=o=>{const p=o.pt||'';if(o.t==='gw'){const m=p.match(/-([OBAFGKM])$/),k=m?`klasa ${m[1]}`:'';return p==='Black Hole'?'Czarna dziura':/White Dwarf/.test(p)?'Biały karzeł':/Neutron/.test(p)?'Gwiazda neutronowa':/Giant/.test(p)?'Olbrzym':/Subgiant/.test(p)?'Podolbrzym':/Variable/.test(p)?'Gwiazda zmienna':k?`Gwiazda ciągu głównego, ${k}`:'Gwiazda'}
  if(o.t==='br')return 'Tunel skokowy';return RODZ[p]||(o.lg?'Stacja w punkcie Lagrange’a':TYP[o.t])};

const st=document.createElement('style');st.textContent=`
body:not([data-tab=mapa])>#map{display:none}#map.band{padding:0}#map.band>div{position:relative;max-width:none;margin:0;padding:0;border:0;border-radius:0;background:#050817d9;height:calc(100dvh - var(--mg,60px));min-height:420px;overflow:hidden}
#mkv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab;outline-offset:-4px}#mkv.cel{cursor:pointer}#mkv.ciag{cursor:grabbing}
.mpu{position:absolute;background:#0a1022ee;border:1px solid var(--line);border-radius:10px}
#msz{left:18px;top:16px;width:min(320px,calc(100% - 36px));z-index:2}#msz input{height:42px;font-size:16px;border:0;background:none;border-radius:10px}#mwy{list-style:none;margin:0;padding:0 6px 6px;max-height:min(420px,55dvh);overflow:auto}#mwy:empty{display:none}#mwy button{all:unset;box-sizing:border-box;display:block;width:100%;padding:7px 10px;border-radius:6px;cursor:pointer;line-height:1.25}#mwy button:hover,#mwy button:focus-visible{background:var(--up)}#mwy small{display:block;font-size:13px;color:var(--dim)}#mwy p{padding:6px 10px;font-size:15px;color:var(--dim)}
#mna{left:18px;top:70px;display:flex;gap:6px;flex-wrap:wrap;max-width:calc(100% - 36px);background:none;border:0}#mna button{min-height:36px;padding:3px 14px;font-size:15px;border-width:1px;background:#0a1022ee;border-radius:99px;font-weight:600}#mna button[aria-pressed=true]{background:var(--cyan);border-color:var(--cyan);color:var(--dark)}#mna button:hover:not([aria-pressed=true]){background:var(--up)}
#mzo{left:18px;bottom:18px;display:flex;overflow:hidden}#mzo button{border:0;border-radius:0;min-height:42px;min-width:44px;padding:4px 12px;font-size:22px;font-weight:600}#mzo button+button{border-left:1px solid var(--line)}#mzr[hidden]{display:none}#mzo{flex-wrap:wrap;max-width:calc(100% - 36px)}#mzo #mzc{font-size:15px}#mzo button:focus-visible{outline-offset:-3px}
#mle{left:18px;bottom:72px;padding:8px 14px;font-size:15px;color:#c0cbe6;display:grid;gap:3px;max-width:290px;background:#0a1022;border-color:#34456f}#mle span{display:flex;gap:9px;align-items:center}#mle i{width:18px;flex:none;text-align:center;font-style:normal}
#mst{left:50%;top:50%;transform:translate(-50%,-50%);padding:16px 22px;text-align:center;max-width:420px}#mst button{margin-top:10px}
#mpa{right:0;top:0;bottom:0;width:min(440px,100%);border-width:0 0 0 1px;border-radius:0;background:#0a1022f7;display:flex;flex-direction:column;z-index:3;transition:transform .25s cubic-bezier(.2,.8,.2,1),visibility .25s}#mpa.zam{transform:translateX(100%);visibility:hidden}
#mpg{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;padding:14px 20px 10px;border-bottom:1px solid var(--line)}#mok{flex:1}#mok ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:2px 0;font-size:15px;line-height:1.35}#mok li+li::before{content:'›';color:var(--dim);margin:0 8px}#mok button{all:unset;cursor:pointer;color:var(--cyan)}#mok button:hover{text-decoration:underline}#mok button:focus-visible{outline:3px solid var(--cyan);outline-offset:2px}#mok [aria-current]{color:var(--ink);font-weight:600}
#mza{width:36px;min-height:36px;padding:0;border-width:1px;font-size:20px;flex:none}
#mtr{overflow:auto;overscroll-behavior:contain;padding:16px 20px 26px;flex:1;scrollbar-color:var(--line) #0000}#mtr h2{font-size:28px;margin:0;overflow-wrap:anywhere}#mtr>p{line-height:1.45;font-size:15px}#mtr .rod{color:var(--dim);font-size:16px;margin-top:3px}
.mze{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}.mze span{border:1px solid var(--line);border-radius:99px;padding:2px 11px;font-size:14px;color:var(--ink)}.mze .tu{border-color:#3c7f8c;color:var(--cyan)}.mze .uw{border-color:#b98a4a;color:var(--sand)}
.mda{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 18px;margin:14px 0 0;font-size:15px;line-height:1.35}.mda dt{color:var(--dim)}.mda dd{margin:0;font-weight:600;text-align:right;overflow-wrap:anywhere}
#mtr h3{font-size:17px;margin:20px 0 6px;display:flex;justify-content:space-between;gap:10px;align-items:baseline}#mtr h3 span{color:var(--dim);font-size:14px;font-weight:400}
.mli{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:10px;overflow:hidden}.mli li+li{border-top:1px solid var(--line)}.mli button{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:9px 14px;cursor:pointer;line-height:1.25;font-weight:600}.mli button:hover{background:var(--up)}.mli button:focus-visible{outline:3px solid var(--cyan);outline-offset:-3px}.mli small{grid-column:1;font-size:13px;font-weight:400;color:var(--dim)}.mli button::after{content:'›';grid-column:2;grid-row:1/3;color:var(--cyan);font-size:20px}.mli .ty{padding:8px 14px;font-size:15px;line-height:1.3}.mli .ty small{display:block}
.mtp{list-style:none;margin:14px 0 0;padding:0}.mtp .lo{padding:5px 0 5px 40px;font-size:13px;color:var(--dim)}.mtp button{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:28px minmax(0,1fr);gap:0 12px;padding:8px 12px 8px 0;cursor:pointer;line-height:1.3;border-radius:8px}.mtp button:hover{background:var(--up)}.mtp button:focus-visible{outline:3px solid var(--cyan)}.mtp i{grid-row:1/9;width:28px;height:28px;border-radius:50%;background:#ffd166;color:#0a1022;font:700 15px/28px Saira,sans-serif;text-align:center}.mtp .got i{background:#34456f;color:var(--dim)}.mtp .ter b{color:#ffd166}.mtp small{font-size:14px;color:var(--dim);grid-column:2}.mtp b{font-weight:600}
.mze button{all:unset;cursor:pointer;border:1px solid #b89a4e;color:#ffd166;border-radius:99px;padding:2px 11px;font-size:14px}.mze button:hover{background:var(--up)}.mze button:focus-visible{outline:3px solid var(--cyan)}
.mpr{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.mpr button,.mpr a{font-size:15px;min-height:40px;padding:4px 14px;border-width:1px}
#mtr details{margin-top:18px;border-top:1px solid var(--line);padding-top:12px;font-size:15px;line-height:1.5}#mtr summary{cursor:pointer;font-weight:600}#mtr details p{margin-top:8px;color:var(--dim)}
@media(max-width:760px){#mle{display:none}#mpa{top:auto;height:62%;border-width:1px 0 0}#mpa.zam{transform:translateY(100%)}}
@media(prefers-reduced-motion:reduce){#mpa{transition:none}}`;
document.head.append(st);
const sek=document.createElement('section');sek.className='band zk';sek.id='map';sek.setAttribute('aria-label','Mapa układów');
sek.innerHTML=`<div><canvas id="mkv" tabindex="0" role="application" aria-label="Mapa. Strzałki przesuwają, plus i minus zmieniają przybliżenie. Miejsca znajdziesz też w wyszukiwarce."></canvas>
<div class="mpu" id="msz"><input id="msq" type="search" autocomplete="off" placeholder="Szukaj układu, planety, stacji…" aria-label="Szukaj na mapie"><ul id="mwy"></ul></div>
<div class="mpu" id="mna" role="group" aria-label="Widok mapy"></div>
<div class="mpu" id="mle"></div>
<div class="mpu" id="mzo"><button type="button" id="mzp" data-dym="Przybliż" aria-label="Przybliż">+</button><button type="button" id="mzm" data-dym="Oddal" aria-label="Oddal">−</button><button type="button" id="mzc" data-dym="Pokaż całość">Całość</button><button type="button" id="mzt" data-dym="Przejdź do miejsca, w którym jesteś" style="font-size:15px">Gdzie jestem</button><button type="button" id="mtb" data-dym="Pokaż trasę z zakładki Handel" style="font-size:15px">Trasa</button><button type="button" id="mzr" data-dym="Przywróć domyślny kąt patrzenia" style="font-size:15px" hidden>Resetuj obrót</button></div>
<div class="mpu" id="mst" role="status">Wczytuję mapę…</div>
<aside class="mpu zam" id="mpa" aria-label="Szczegóły miejsca"><div id="mpg"><nav id="mok" aria-label="Ścieżka"></nav><button type="button" id="mza" data-dym="Zamknij" aria-label="Zamknij szczegóły">×</button></div><div id="mtr"></div></aside></div>`;
($('hst')||$('zas')||$('live')).after(sek);
const kv=$('mkv'),g=kv.getContext('2d',{alpha:false}),aktywna=()=>document.body.dataset.tab==='mapa';

// ---------- dane
let D=null,blad=0,trwa=false,W=null; // W: {k,L,ix,dz} wczytany układ albo null, gdy widać galaktykę
const U={},SY={},pobU={};
const ulep=(k,L)=>{const ix=new Map(L.map(o=>[o.id,o])),dz=new Map();for(const o of L){o.sys=k;const p=o.p||'';(dz.get(p)||dz.set(p,[]).get(p)).push(o)}
  // orbity wokół planety: księżyce według odległości, potem stacje; rysowane schematycznie, poza skalą
  for(const o of L)if(o.t==='pl'||o.t==='ks'){const l=(dz.get(o.id)||[]).filter(x=>x.x==null&&(x.t==='ks'||x.t==='st'||x.t==='pl')).sort((a,b)=>(a.t==='st')-(b.t==='st')||(a.d??9)-(b.d??9));
    const kr=o.t==='pl'?[.13,.075]:[.035,.02],stc=l.filter(x=>x.t==='st'),ksz=l.filter(x=>x.t!=='st');
    [...stc,...ksz].forEach((x,i)=>{const a=x.k!=null&&x.t!=='st'?x.k*Math.PI/180:i*2.4+.6;x.lr=kr[0]+kr[1]*i;x.la=a;x.wok=o});o.zas=kr[0]+kr[1]*Math.max(0,l.length-1)}
  return U[k]={k,L,ix,dz}};
const poz=o=>{if(o.x!=null)return [o.x,o.y];if(o.wok){const [x,y]=poz(o.wok);return [x+o.lr*Math.cos(o.la),y+o.lr*Math.sin(o.la)]}if(o.p&&W)return poz(W.ix.get(o.p));return null};
async function wczytaj(){
  if(D||trwa)return;trwa=true;$('mst').hidden=false;$('mst').textContent='Wczytuję mapę…';
  try{const j=await C.api('/api/mapa');for(const s of j.S)SY[s.k]=s;for(const k in j.U)ulep(k,j.U[k]);
    const zywe=new Set(Object.values(U).flatMap(u=>u.L.filter(o=>o.t==='br'&&o.dz).map(o=>[u.k,o.do].sort().join())));for(const t of j.T)t.gra=zywe.has([t.a,t.b].sort().join());
    D=j;$('mst').hidden=true;blad=0;
    calosc(false);menu();legenda();doGracza(false);
  }catch(e){blad=Date.now();$('mst').innerHTML=(e.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':'Nie udało się pobrać mapy. Sprawdź połączenie z internetem.')+'<br><button type="button" id="mpw">Spróbuj ponownie</button>';$('mpw').addEventListener('click',()=>{blad=0;wczytaj()})}
  trwa=false;
}
async function dajUklad(k){
  if(U[k])return U[k];
  return pobU[k]??=C.api('/api/mapa/uklad?k='+encodeURIComponent(k)).then(j=>ulep(k,j.L)).finally(()=>{delete pobU[k]});
}

// ---------- kamera i rzut: płaszczyzna mapy pochylona jak w grze
const KAT0=-.35,POCH0=.92,K={x:0,y:0,z:1,kat:KAT0,poch:POCH0},ANIM={t:0};let SZ=0,WY=0,DPR=1,cos=1,sin=0,cp=1,sp=0;
const ust=()=>{cos=Math.cos(K.kat);sin=Math.sin(K.kat);cp=Math.sin(K.poch);sp=Math.cos(K.poch)};
const panel=()=>$('mpa').classList.contains('zam')?0:1;
const sX=()=>SZ>760&&panel()?(SZ-440)/2:SZ/2,sY=()=>SZ<=760&&panel()?WY*.19+30:WY/2;
const rzut=(x,y,h=0)=>{const a=x-K.x,b=y-K.y,u=a*cos-b*sin,v=a*sin+b*cos;return [sX()+u*K.z,sY()-(v*cp+h*sp)*K.z]};
const odRzutu=(px,py)=>{const u=(px-sX())/K.z,v=-(py-sY())/K.z/cp;return [K.x+u*cos+v*sin,K.y-u*sin+v*cos]};
const zakres=()=>W?[SZ<=760?1.1:2.2,9000]:[2,90];
const ruch=!matchMedia('(prefers-reduced-motion:reduce)').matches;
function lec(c,ms=650,po){
  cancelAnimationFrame(ANIM.t);const a={...K},[mi,ma]=zakres();c={...K,...c};c.z=Math.max(mi,Math.min(ma,c.z));
  if(!ruch||!ms||document.hidden){Object.assign(K,c);rysuj();po?.();return}
  const t0=performance.now(),lz=Math.log(c.z/a.z);
  const kr=t=>{const p=Math.min(1,(t-t0)/ms),e=p<.5?4*p*p*p:1-(-2*p+2)**3/2;K.z=a.z*Math.exp(lz*e);
    // przy dużym przybliżeniu środek dojeżdża wcześniej, żeby cel nie uciekał z ekranu
    const w=Math.abs(lz)<.01?e:(1-Math.exp(-lz*e))/(1-Math.exp(-lz));K.x=a.x+(c.x-a.x)*w;K.y=a.y+(c.y-a.y)*w;K.kat=a.kat+(c.kat-a.kat)*e;K.poch=a.poch+(c.poch-a.poch)*e;rysuj(true);if(p<1)ANIM.t=requestAnimationFrame(kr);else po?.()};
  ANIM.t=requestAnimationFrame(kr);
}
const wolna=()=>SZ>760&&panel()?SZ-462:SZ;
function calosc(anim=true){
  if(!D)return;const l=W?W.L.map(poz).filter(Boolean):D.S.map(s=>[s.x,s.y]);let c={x:0,y:0,z:1};
  if(W){
    // całe orbity planet i wszystkie miejsca, z zapasem na podpisy
    ust();let u=5,v=5;for(const o of W.L){if(o.x!=null){const r=o.t==='pl'?Math.hypot(o.x,o.y):0;u=Math.max(u,r,Math.abs(o.x*cos-o.y*sin));v=Math.max(v,r,Math.abs(o.x*sin+o.y*cos))}else if(o.r>0){u=Math.max(u,o.r);v=Math.max(v,o.r)}}
    c.z=Math.min((wolna()/2-Math.min(80,SZ*.08))/u,(WY/2-Math.min(48,WY*.08))/(v*cp))}
  else{const X=l.map(p=>p[0]),Y=l.map(p=>p[1]),a=Math.min(...X),b=Math.max(...X),d=Math.min(...Y),e=Math.max(...Y);c={x:(a+b)/2,y:(d+e)/2,z:Math.min(wolna()*.86/(b-a),WY*.8/(e-d)/cp)}}
  lec(c,anim?600:0);
}
async function wejdz(k,po,anim=true){
  try{const n=await dajUklad(k);cancelAnimationFrame(ANIM.t);W=n;Object.assign(K,{x:0,y:0,z:zakres()[0]});lista=[];menu();legenda();
    if(po)po();else calosc(anim)}
  catch(e){$('mst').hidden=false;$('mst').textContent='Nie udało się pobrać tego układu. Spróbuj ponownie za chwilę.';setTimeout(()=>{$('mst').hidden=true},4e3)}
}
function wyjdz(){const s=W&&SY[W.k];cancelAnimationFrame(ANIM.t);W=null;lista=[];if(s)Object.assign(K,{x:s.x,y:s.y,z:24});menu();legenda();if(s)calosc();else rysuj()}

// ---------- wygląd planet: jednorazowo liczona tekstura z szumu
const PAL={Hurston:['#6b4a34','#b98a5c','#d9bd8c','s'],Crusader:['#c98f6a','#f1cfa3','#f7e6cb','g'],ArcCorp:['#5a3226','#a8653f','#e0a066','m'],microTech:['#3b6f92','#a9cfdd','#f4fbff','s'],'Pyro I':['#3a2320','#8a3f2a','#d9703a','s'],Monox:['#6e4a2c','#b57a42','#dcae72','s'],Bloom:['#4a4038','#8a7a62','#c2b08a','s'],'Pyro IV':['#3d2c2a','#7a4c3c','#b57a5a','s'],'Pyro V':['#3d6b4a','#7fa86a','#c9d79a','g'],Terminus:['#4a5648','#8a9a7a','#c5cfae','s'],'Nyx I':['#4a3a3a','#7d6258','#a88c78','s'],Delamar:['#4d4a48','#7c7672','#a8a19a','s'],Earth:['#1f4f86','#3f8a5a','#e8efe6','o'],Mars:['#6e3220','#b85c36','#e0a070','s']};
const PTY={'Gas Giant':['#a87a58','#dcb88c','#f0dcbc','g'],'Super Jupiter':['#8a5442','#cf9068','#efcfa6','g'],'Gas Dwarf':['#4e7a8a','#86b3b8','#c6e0dc','g'],'Puffy Planet':['#9a7aa0','#cdb0cc','#eedcea','g'],'Ice Giant':['#3a6aa8','#6fa8d6','#b8dcf0','g'],'Ice Planet':['#7ea6c0','#c0dcea','#f6fcff','s'],'Ocean Planet':['#174a80','#2c74a8','#cfe6ee','o'],'Lava Planet':['#1f1210','#5a1f14','#ff7a30','s'],'Desert Planet':['#94683c','#cf9f64','#ecd0a0','s'],'Iron Planet':['#4a4242','#7d6c66','#aa948a','s'],'Carbon Planet':['#22242a','#444a52','#767e88','s'],'Smog Planet':['#8a7c46','#b8a862','#dccf92','g'],'Super-Earth':['#2f5a72','#6b8a5e','#d9d6bc','o'],'Terrestrial Rocky':['#5a4638','#947560','#c4a88e','s'],'Chthonian Planet':['#3a2624','#78443a','#b8705a','s']};
const GWK={O:'#9db8ff',B:'#b5caff',A:'#dbe6ff',F:'#fff6e8',G:'#ffe6b0',K:'#ffb46e',M:'#ff8a5c'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),spr=new Map();
const ziarno=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
function kula(o,duza){
  const kl=o.id+(duza?'+':'');if(spr.has(kl))return spr.get(kl);
  const [a,b,c,t]=PAL[o.n]||PTY[o.pt]||(o.t==='ks'?[['#4b4a50','#7c7a80','#b4b0b0','s'],['#5a4c40','#8d7862','#bfa88c','s'],['#4a5560','#7d8c98','#bccad2','s']][ziarno(o.n)%3]:['#4e5262','#7f8698','#b8bfcc','s']),A=rgb(a),B=rgb(b),Q=rgb(c),N=duza?640:o.t==='pl'?260:150,okt=duza?7:4,z=ziarno(o.n);
  const h=(x,y,w)=>{let n=Math.imul(x*374761393+y*668265263+w*2147483+z,1274126177);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295};
  const sz=(x,y,w)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(w),q=v=>v*v*(3-2*v),u=q(x-i),v=q(y-j),r=q(w-k),l=(m,n,e)=>m+(n-m)*e;return l(l(l(h(i,j,k),h(i+1,j,k),u),l(h(i,j+1,k),h(i+1,j+1,k),u),v),l(l(h(i,j,k+1),h(i+1,j,k+1),u),l(h(i,j+1,k+1),h(i+1,j+1,k+1),u),v),r)};
  const fb=(x,y,w)=>{let s=0,m=.5;for(let i=0;i<okt;i++){s+=m*sz(x,y,w);x*=2.1;y*=2.1;w*=2.1;m*=.5}return s/.94};
  const p=document.createElement('canvas');p.width=p.height=N;const q=p.getContext('2d'),I=q.createImageData(N,N),R=N/2-1;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i-N/2)/R,y=(j-N/2)/R,r=x*x+y*y;if(r>1.03)continue;const w=Math.sqrt(Math.max(0,1-r));
    let v;if(t==='g')v=.5+.5*Math.sin(y*11+3*fb(x*1.5+5,y*5,w*1.5));else v=Math.max(0,Math.min(1,(fb(x*2.2+9,y*2.2+9,w*2.2+9)-.28)*2.1));
    let k;if(t==='o')k=v<.52?A:v<.8?B:Q;else k=null;
    const m=n=>k?k[n]:v<.5?A[n]+(B[n]-A[n])*v*2:B[n]+(Q[n]-B[n])*(v-.5)*2,lm=.55+.45*w,e=(j*N+i)*4;let w1=0;
    if(t==='m'&&h(i>>1,j>>1,7)>.86&&v>.35)w1=70;
    I.data[e]=m(0)*lm+w1;I.data[e+1]=m(1)*lm+w1*.7;I.data[e+2]=m(2)*lm+w1*.3;I.data[e+3]=r>1?255*(1.03-r)/.03:255}
  q.putImageData(I,0,0);const wy={p,k:c};spr.set(kl,wy);return wy;
}
let duzaT=0;
function rysKule(o,x,y,r){
  const du=r*2*DPR>(o.t==='pl'?260:150)*.9,{p,k}=kula(o,du&&spr.has(o.id+'+')),[gx,gy]=W?rzut(0,0):[x-1,y-1],a=Math.atan2(gy-y,gx-x);
  if(du&&!spr.has(o.id+'+')){clearTimeout(duzaT);duzaT=setTimeout(()=>{kula(o,true);rysuj()},200)}
  if(o.t==='pl'){const q=g.createRadialGradient(x,y,r*.9,x,y,r*1.28);q.addColorStop(0,k+'66');q.addColorStop(1,k+'00');g.fillStyle=q;g.beginPath();g.arc(x,y,r*1.28,0,7);g.fill()}
  g.drawImage(p,x-r,y-r,2*r,2*r);
  const c=g.createLinearGradient(x+Math.cos(a)*r,y+Math.sin(a)*r,x-Math.cos(a)*r,y-Math.sin(a)*r);c.addColorStop(.3,'#02040c00');c.addColorStop(.62,'#02040ca0');c.addColorStop(1,'#02040cee');g.fillStyle=c;g.beginPath();g.arc(x,y,r+.6,0,7);g.fill();
}
function gwiazda(o,x,y,r){
  const cz=o.pt==='Black Hole',k=cz?'#8f7bff':/White Dwarf|Neutron/.test(o.pt||'')?'#cfe0ff':GWK[(o.pt||'').match(/-([OBAFGKM])$/)?.[1]]||'#ffe6b0';
  const q=g.createRadialGradient(x,y,r*.3,x,y,r*5);q.addColorStop(0,k+'cc');q.addColorStop(.22,k+'55');q.addColorStop(1,k+'00');g.fillStyle=q;g.beginPath();g.arc(x,y,r*5,0,7);g.fill();
  if(cz){g.fillStyle='#000';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#ffd9a0';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,r*1.9,r*.55,-.3,0,7);g.stroke();return}
  const w=g.createRadialGradient(x,y,0,x,y,r);w.addColorStop(0,'#fff');w.addColorStop(.55,'#fffdf6');w.addColorStop(1,k);g.fillStyle=w;g.beginPath();g.arc(x,y,r,0,7);g.fill();
}
// okrąg na płaszczyźnie mapy; przy dużym przybliżeniu tylko widoczny łuk
function orbita(cx,cy,r,kol,gr=1){
  const R=r*K.z;if(R<3)return;g.strokeStyle=kol;g.lineWidth=gr;g.beginPath();
  if(R<6000){const [x,y]=rzut(cx,cy);g.ellipse(x,y,R,R*cp,0,0,7)}
  else{const [mx,my]=odRzutu(SZ/2,WY/2),a=Math.atan2(my-cy,mx-cx),s=Math.min(Math.PI,2.6*Math.hypot(SZ,WY)/cp/R);for(let i=0;i<=60;i++){const b=a-s+2*s*i/60,[x,y]=rzut(cx+r*Math.cos(b),cy+r*Math.sin(b));i?g.lineTo(x,y):g.moveTo(x,y)}}
  g.stroke();
}
let gw=null,tloG=null;
function tlo(){
  if(!tloG){tloG=[g.createLinearGradient(0,0,0,WY),g.createRadialGradient(SZ*.72,WY*.3,0,SZ*.72,WY*.3,SZ*.5),g.createRadialGradient(SZ*.2,WY*.85,0,SZ*.2,WY*.85,SZ*.42)];
    for(const [i,a,b] of [[0,'#070b1c','#050816'],[1,'#1a2c5a55','#1a2c5a00'],[2,'#3a1f4a40','#3a1f4a00']]){tloG[i].addColorStop(0,a);tloG[i].addColorStop(1,b)}}
  for(const f of tloG){g.fillStyle=f;g.fillRect(0,0,SZ,WY)}
  if(!gw){gw=[];let z=7;const r=()=>(z=z*16807%2147483647)/2147483647;for(let i=0;i<420;i++)gw.push([r(),r(),r()*r()*1.3+.3,r()*.6+.15])}
  const px=-K.x*(W?.4:1.2)-K.kat*60,py=K.y*(W?.4:1.2);
  for(const [a,b,r,o] of gw){g.globalAlpha=o;g.fillStyle='#dfe8ff';const x=((a*SZ+px*r)%SZ+SZ)%SZ,y=((b*WY+py*r)%WY+WY)%WY;g.fillRect(x,y,r,r)}g.globalAlpha=1;
}

// ---------- rysowanie
let lista=[],wyb=null,nad=null,klatka=0; // lista: to, co widać i można kliknąć
const ID=o=>o.k&&!o.sys?'S:'+o.k:o.sys+':'+o.id;
const nz=x=>norm(x).replace(/[^a-z0-9]/g,''),ukladZ=x=>Object.keys(U).find(k=>D.S.find(s=>s.k===k)?.gra&&nz(x).startsWith(nz(k)));
const znajdzM=(k,x)=>{const y=nz(x);if(y.length<3)return null;const l=U[k].L.filter(o=>o.t!=='gw'&&(nz(o.n)===y||o.s&&nz(o.s)===y||(nz(o.n).length>5&&(y.startsWith(nz(o.n))||nz(o.n).startsWith(y)&&y.length>5))));return l.sort((a,b)=>(nz(b.n)===y)-(nz(a.n)===y))[0]||null};
const zLoc=h=>{if(!h?.length||!D)return null;const k=ukladZ(h[0]);if(!k)return null;for(const x of h.slice(1).reverse()){const o=znajdzM(k,x);if(o)return o}return U[k].L[0]};
const jestem=()=>{const l=C.live;return zLoc(l?.status==='ok'&&l.loc?.h)};
// W przestrzeni gra podaje sam układ, bez miejsca. Pamiętam więc ostatnie miejsce i obecny skok: skąd (h), dokąd (B), ile zostało (d) i ile było najwięcej (max).
let LT={};try{const x=JSON.parse(localStorage.getItem('centrum-lot')||'{}');if(Date.now()-x.t<36e5)LT=x}catch{}
function sledz(){
  const l=C.live,h=l?.status==='ok'&&l.loc?.h,q=l?.qt,lg=l?.lot;if(!h?.length)return;
  if(q?.state===4){
    if(!LT.s||LT.s.kon||lg&&LT.s.lot&&lg.t!==LT.s.lot.t)LT.s={h:LT.h||null,B:q.dest||(lg?null:LT.cel)||null,max:0,emax:0,pel:Date.now()-LT.t<1e4};
    const s=LT.s;if(lg){if(!s.lot&&!s.tel)s.B=null;s.lot=lg}if(q.dest){s.B=q.dest;s.tel=1}if(q.dist>0){s.d=q.dist;s.max=Math.max(s.max,q.dist)}if(q.eta>0){s.e=q.eta;s.emax=Math.max(s.emax,q.eta)}
  }else{
    if(q?.dest)LT.cel=q.dest;if(LT.s)LT.s.kon=1;
    if(!/^(stanton|pyro|nyx)( system)?$/i.test(h.at(-1))){LT.h=h;LT.s=null}
  }
  LT.t=Date.now();try{localStorage.setItem('centrum-lot',JSON.stringify(LT))}catch{}
}
const naMapie=(k,o)=>{let q=o;while(q&&q.x==null)q=U[k].ix.get(q.p)||q.wok;return q},odl=(k,a,b)=>{const x=naMapie(k,a),y=naMapie(k,b);return x&&y?Math.hypot(x.x-y.x,x.y-y.y):0};
// długość skoku w Gm z paliwa podanego w logu; ile paliwa idzie na 1 Gm, mówią wcześniejsze loty tym samym statkiem
function dlugosc(k,l){
  if(!l?.est)return 0;const w=[];
  for(const [a,b,e] of l.w){const x=znajdzM(k,a),y=znajdzM(k,b),d=x&&y?odl(k,x,y):0;if(d>10)w.push(e/d)}
  w.sort((a,b)=>a-b);return w.length?l.est/w[w.length>>1]:0;
}
// cel z samej odległości: tylko gdy pasuje jedno miejsce na mapie albo gdy jedno z pasujących jest dalej na trasie gracza
function celZOdl(k,A,d){
  if(!(d>3))return null;const m=new Map(),tol=Math.max(.4,d*.012);
  for(const o of U[k].L)if('st pl br'.includes(o.t)&&o!==A){const q=naMapie(k,o);if(q&&q.t!=='gw'&&q!==naMapie(k,A)&&Math.abs(odl(k,A,q)-d)<=tol)(m.get(q)||m.set(q,[]).get(q)).push(o)}
  const tr=typeof TRA==='undefined'?null:TRA?.W,na=tr?przyst().find(p=>p.o?.sys===k&&p.i>=(tr.teraz??0)&&m.has(naMapie(k,p.o))):null;
  if(na)return na.o;if(m.size!==1)return null;const [q,l]=[...m][0];return q.t==='la'?l.find(o=>o.s)||l[0]:q;
}
// gdzie narysować gracza, gdy gra nie podaje miejsca: w skoku między a i b (f = przebyta część) albo tam, gdzie był ostatnio
function wLocie(){
  const o=jestem(),s=LT.s,skok=s&&!s.kon&&C.live?.qt?.state===4;if(!o||o.t!=='gw'&&!skok)return null;
  const k=o.sys,l=s?.lot,a=l&&znajdzM(k,l.od)||zLoc(s?s.h:LT.h),A=a&&a.sys===k&&a.t!=='gw'?a:null;
  if(!s)return A?{sys:k,A,B:null}:null;
  const dl=dlugosc(k,l),c=l?.cel&&znajdzM(k,l.cel),B=s.B&&znajdzM(k,s.B)||(c&&(!dl||!A||Math.abs(odl(k,A,c)-dl)<=Math.max(1,dl*.04))?c:null)||(A&&!s.B?celZOdl(k,A,dl||(s.pel?s.max/1e9:0)):null);
  if(!B||!A)return skok?{sys:k,skok,A,B,cel:B?.n||s.B}:A?{sys:k,A,B:null}:null;
  // największa widziana odległość to cała droga, o ile zgadza się z paliwem albo mapą; inaczej panel zobaczył skok dopiero w trakcie
  const c0=(dl>1?dl:odl(k,A,B))*1e9,cala=s.max>.9*c0?s.max:c0>1e9?c0:s.max,z=s.d>0&&cala?s.d/cala:s.e>0&&s.emax?s.e/s.emax:.5;
  return {sys:k,skok,A,B,cel:B.n,f:Math.max(0,Math.min(1,1-z))};
}
const minS=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function rysuj(teraz){if(teraz){cancelAnimationFrame(klatka);klatka=0;maluj()}else klatka||=requestAnimationFrame(()=>{klatka=0;maluj()})}
function maluj(){
  if(!aktywna()||!D||!SZ)return;ust();g.setTransform(DPR,0,0,DPR,0,0);g.imageSmoothingQuality='high';if($('mzr').hidden===obrocona())$('mzr').hidden=!obrocona();tlo();lista=[];const N=[];
  W?ukladM(N):galaktyka(N);
  // numer przystanku staje w tym rogu, w którym nie zasłania innych miejsc
  const zaj=lista.map(q=>[q.x,q.y,q.r]);
  for(const [x,y,l,o,d] of PO){let c=[x,y];if(d){let m=-1e9;for(const [a,b] of [[1,-1],[-1,-1],[1,1],[-1,1]]){const e=[x+a*d,y+b*d],s=Math.min(30,...zaj.map(q=>q[0]===x&&q[1]===y?30:Math.hypot(q[0]-e[0],q[1]-e[1])-q[2]-10));if(s>m+1){m=s;c=e}}zaj.push([...c,10])}znacznik(c[0],c[1],l,o)}PO=[];
  // podpisy od najważniejszych; te, które by się nakładały, znikają do czasu przybliżenia
  const Z=W?lista.filter(q=>q.o.t==='pl'||q.r===NR).map(q=>[q.x-q.r+2,q.y-q.r+2,q.x+q.r-2,q.y+q.r-2]):[];N.sort((a,b)=>b.w-a.w);
  for(const n of N){const z=n.id===wyb||n.id===nad;g.font=`600 ${(n.f||13)*1.05}px Saira, "Segoe UI", sans-serif`;const s=g.measureText(n.t).width,h=(n.f||13)*1.05+3,wolne=(x,y)=>!Z.some(q=>x<q[2]+4&&x+s>q[0]-4&&y<q[3]&&y+h>q[1]);
    // pod znakiem, a gdy tam zajęte, obok albo nad nim
    const d=n.r??(W?7:0),M=[[n.x-s/2,n.y],...(d?[[n.x-s-d-5,n.y-d-h/2-2],[n.x+d+5,n.y-d-h/2-2],[n.x-s/2,n.y-2*d-h-6]]:[])],m=M.find(q=>wolne(...q))||(z?M[0]:null);if(!m)continue;const x=Math.round(m[0]*DPR)/DPR,y=Math.round(m[1]*DPR)/DPR;if(x>SZ||x+s<0||y>WY||y<-20)continue;Z.push([x,y,x+s,y+h]);
    g.textBaseline='top';g.lineWidth=3;g.lineJoin='round';g.strokeStyle='#050817';g.strokeText(n.t,x,y);g.fillStyle=z?'#fff':n.k||'#dfe6fa';g.fillText(n.t,x,y)}
}
// przycisk widać tylko po obróceniu mapy; po kliknięciu wraca krótszą drogą
const obrocona=()=>Math.abs(Math.sin((K.kat-KAT0)/2))>.01||Math.abs(K.poch-POCH0)>.01;
$('mzr').addEventListener('click',()=>{const o=2*Math.PI;K.kat=KAT0+((K.kat-KAT0+Math.PI)%o+o)%o-Math.PI;lec({kat:KAT0,poch:POCH0},450);kv.focus({preventScroll:true})});
const zazn=(x,y,r,kol)=>{g.strokeStyle=kol;g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.arc(x,y,r,i*Math.PI/2+.35,i*Math.PI/2+1.22);g.stroke()}};
const tuZnak=(x,y,r,N,byl)=>{g.save();if(byl)g.globalAlpha=.6;g.strokeStyle=g.fillStyle='#5fe3a1';g.shadowColor='#5fe3a1';g.shadowBlur=10;g.lineWidth=2;g.beginPath();g.arc(x,y,r+4,0,7);g.stroke();g.beginPath();g.moveTo(x,y-r-7);g.lineTo(x-8,y-r-20);g.lineTo(x+8,y-r-20);g.closePath();g.fill();g.restore();
  N.push({t:byl===true?'Ostatnio tutaj':byl||'Jesteś tutaj',x,y:y-r-43,w:40,f:16,k:'#5fe3a1',id:'TU'})};
// statek na łuku skoku, tym samym, po którym biegnie odcinek trasy
function lotZnak(a,b,L,N){
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,w=Math.min(60,d*.13)/d,cx=(a[0]+b[0])/2-dy*w,cy=(a[1]+b[1])/2+dx*w,f=L.f,u=1-f;
  const x=u*u*a[0]+2*u*f*cx+f*f*b[0],y=u*u*a[1]+2*u*f*cy+f*f*b[1],kat=Math.atan2(2*u*(cy-a[1])+2*f*(b[1]-cy),2*u*(cx-a[0])+2*f*(b[0]-cx));
  g.save();g.strokeStyle=g.fillStyle='#5fe3a1';g.lineWidth=2.2;g.setLineDash([4,6]);g.globalAlpha=L.skok?.9:.45;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(cx,cy,...b);g.stroke();g.setLineDash([]);g.globalAlpha=1;
  g.translate(x,y);g.rotate(kat);g.shadowColor='#5fe3a1';g.shadowBlur=12;g.strokeStyle='#050817';g.lineWidth=2;g.beginPath();g.moveTo(14,0);g.lineTo(-9,-9);g.lineTo(-4,0);g.lineTo(-9,9);g.closePath();g.fill();g.shadowBlur=0;g.stroke();g.restore();
  const e=C.live?.qt?.eta;N.push({t:L.skok?`W skoku do ${L.B.s||L.B.n}${e>0?', '+minS(e):''}`:'Ostatnio tutaj',x,y:y+15,r:14,w:40,f:16,k:'#5fe3a1',id:'TU'});
}
const ozn=(o,x,y,r)=>{const i=ID(o);lista.push({o,x,y,r:Math.max(r,9)});if(i===wyb)zazn(x,y,r+7,'#ff8f6b');else if(i===nad)zazn(x,y,r+7,'#7fe3ec')};
function galaktyka(N){
  const P={},m=K.z,tu=jestem();for(const s of D.S)P[s.k]=rzut(s.x,s.y,s.z*.6);
  const wk=wyb?.startsWith('S:')?wyb.slice(2):null;
  for(const t of D.T){const a=P[t.a],b=P[t.b],w=wk&&(t.a===wk||t.b===wk);if(!a||!b)continue;g.strokeStyle=t.gra?'#7fe3ec':w?'#ff8f6bcc':'#8199d8b0';g.lineWidth=t.gra?3:w?2.2:1.3;if(t.gra){g.shadowColor='#7fe3ec';g.shadowBlur=9}g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.shadowBlur=0}
  const tr=widTr?przyst():[];
  for(let i=1;i<tr.length;i++){const a=tr[i-1],b=tr[i];if(a.o&&b.o&&a.o.sys!==b.o.sys)odcinek(P[a.o.sys],P[b.o.sys],stanO(b.i))}
  for(const s of D.S.slice().sort((a,b)=>P[a.k][1]-P[b.k][1])){const [x,y]=P[s.k];if(x<-40||x>SZ+40||y<-40||y>WY+40)continue;
    const r=Math.min(13,(s.gra?6.5:4.2)+m*.12),k=s.kol||'#8895b8';const q=g.createRadialGradient(x,y,0,x,y,r*3.4);q.addColorStop(0,k+'aa');q.addColorStop(1,k+'00');g.fillStyle=q;g.beginPath();g.arc(x,y,r*3.4,0,7);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(x,y,r*.62,0,7);g.fill();g.strokeStyle=k;g.lineWidth=1.6;g.beginPath();g.arc(x,y,r,0,7);g.stroke();
    if(s.gra){g.strokeStyle='#7fe3ec';g.lineWidth=1.5;g.beginPath();g.arc(x,y,r+4.5,0,7);g.stroke()}
    if(tu?.sys===s.k)tuZnak(x,y,r+5,N);ozn(s,x,y,r+(s.gra?4:0));
    N.push({t:s.n,x,y:y+r+(s.gra?9:5),r:r+(s.gra?5:1),w:s.gra?10:s.k==='SOL'||s.k==='TERRA'?6:1+s.lud/10,f:s.gra?17:14,k:s.gra?'#fff':'#d3dcf5',id:'S:'+s.k});
    const nr=tr.filter(p=>p.o?.sys===s.k).map(p=>p.i);if(nr.length)PO.push([x+r+6,y-r-8,nr])}
}
const romb=(x,y,r,k,pel)=>{g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.closePath();g.fillStyle=pel?k:'#0a1022';g.fill();g.strokeStyle=k;g.lineWidth=2;g.stroke()};
function ukladM(N){
  const z=K.z,L=W.L,tu=jestem(),gra=SY[W.k]?.gra,srodki=L.filter(o=>o.t==='gw');
  if(W.k==='NYX'||gra||srodki.length)for(const o of L){
    if(o.t==='pa'&&o.r>0){const R=o.r*z,[x,y]=rzut(0,0);if(R<9e3){g.strokeStyle=ID(o)===wyb?'#ff8f6b55':'#a9b4cf26';g.lineWidth=Math.max(3,Math.min(26,R*.05));g.beginPath();g.ellipse(x,y,R,R*cp,0,0,7);g.stroke();
      let q=ziarno(o.id);g.fillStyle='#c3cce07a';const n=R<200?90:220;for(let i=0;i<n;i++){q=q*16807%2147483647||1;const a=q/2147483647*6.283;q=q*16807%2147483647;const d=R*(1+(q/2147483647-.5)*.055);g.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d*cp,1.6,1.6)}
      const a=2.2+(ziarno(o.n)%5)*.35,px=x+Math.cos(a)*R,py=y-Math.sin(a)*R*cp;ozn(o,px,py,6);N.push({t:o.n,x:px,y:py+4,w:2.5,f:13,k:'#c0cbe6',id:ID(o)})}}
    if(o.x!=null&&o.t==='pl')orbita(0,0,Math.hypot(o.x,o.y),'#7f9ae0a0',1.4);
  }
  const lok=Math.max(0,Math.min(1,(z*.13-9)/14)); // księżyce i stacje przy planecie pojawiają się po przybliżeniu
  if(lok)for(const o of L)if(o.lr&&(o.wok.t==='pl'||z>500)){const [x,y]=poz(o.wok);g.globalAlpha=lok;orbita(x,y,o.lr,o.t==='st'?'#7fe3ec70':'#9db1e29a');g.globalAlpha=1}
  const kolej=L.map(o=>[o,poz(o)]).filter(([o,p])=>p&&!(o.x==null&&!o.lr)).map(([o,p])=>[o,rzut(...p)]).sort((a,b)=>a[1][1]-b[1][1]);
  const rPl=o=>{const gaz=/Giant|Jupiter/.test(o.pt||'');return o.lr?Math.max(3,Math.min(200,z*.022)):Math.max(gaz?15:12,Math.min(330,z*(gaz?.062:.048)+6))};
  // stacja L1 albo L2 tuż przy planecie: z daleka zlewałaby się z nią, więc pokazuje się po przybliżeniu
  const EK=new Map(kolej.map(([o,q])=>[o.id,q])),ukr=new Set(kolej.filter(([o,q])=>{const p=(o.t==='st'||o.t==='la')&&o.x!=null&&W.ix.get(o.p);if(!p||p.t!=='pl'||ID(o)===wyb)return false;const c=EK.get(p.id);return c&&Math.hypot(c[0]-q[0],c[1]-q[1])<rPl(p)+9}).map(([o])=>o.id));
  // najbliższy przodek, którego teraz widać: placówka na księżycu z daleka to po prostu planeta
  const kotw=o=>{let q=o;while(q&&(ukr.has(q.id)||q.x==null&&!(q.lr&&lok&&(q.wok.t==='pl'||z>500))))q=W.ix.get(q.p);return q&&EK.has(q.id)?q:null};
  const tuK=tu&&tu.sys===W.k?kotw(tu):null,naTr=trasaU(kotw,EK,tu,N),LO=wLocie(),lo=LO?.sys===W.k?LO:null,loA=lo?.A&&kotw(lo.A),loB=lo?.B&&kotw(lo.B),lec2=loA&&loB&&loA!==loB,loK=lo&&!lec2?(lo.skok?loB||loA:loA):null;
  for(const [o,[x,y]] of kolej){if(ukr.has(o.id))continue;
    if(x<-300||x>SZ+300||y<-300||y>WY+300)continue;const i=ID(o),w=i===wyb||i===nad;
    if(o.lr){if(!lok||o.wok.t==='ks'&&z<500)continue;g.globalAlpha=lok}
    if(o.t==='gw'){const r=Math.max(7,Math.min(120,o.pt&&/Giant/.test(o.pt)?z*.9+8:z*.45+6));gwiazda(o,x,y,r);ozn(o,x,y,r);N.push({t:o.n,x,y:y+r+6,w:8,f:15,id:i})}
    else if(o.t==='pl'){const r=rPl(o);rysKule(o,x,y,r);ozn(o,x,y,r);N.push({t:o.n,x,y:y+r+6,r,w:9,f:17,id:i})}
    else if(o.t==='ks'){const r=Math.max(3.2,Math.min(150,z*.016));rysKule(o,x,y,r);ozn(o,x,y,r);N.push({t:o.n,x,y:y+r+5,w:7,f:15,id:i})}
    else if(o.t==='br'){const r=10,k=o.dz?'#b79bff':'#7d86a8';const q=g.createRadialGradient(x,y,1,x,y,r*2.4);q.addColorStop(0,k+'aa');q.addColorStop(1,k+'00');g.fillStyle=q;g.beginPath();g.arc(x,y,r*2.4,0,7);g.fill();g.strokeStyle=k;g.lineWidth=2;for(const s of [1,.55]){g.beginPath();g.ellipse(x,y,r*s,r*s*.62,.5,0,7);g.stroke()}ozn(o,x,y,r);N.push({t:gra?o.n:SY[o.do]?.n?`→ ${SY[o.do].n}`:o.n,x,y:y+r+5,w:6,f:14,k:o.dz?'#e2d8ff':'#bcc5de',id:i})}
    else if(o.t==='st'){const r=6;romb(x,y,r,'#7fe3ec',w);ozn(o,x,y,r+1);N.push({t:o.s||o.n.match(/^[A-Z]{3}-L\d/)?.[0]||o.n,x,y:y+r+4,w:5,f:14,k:'#d6f8fb',id:i})}
    else if(o.t==='la'){g.fillStyle='#a9b8dc';for(const [a,b] of [[-3,1],[1,-3],[3,2]])g.fillRect(Math.round(x+a)-1,Math.round(y+b)-1,3,3);ozn(o,x,y,6);N.push({t:o.n,x,y:y+8,w:1.5,f:13,k:'#b4c0de',id:i})}
    g.globalAlpha=1;
    if(loK?.id===o.id)tuZnak(x,y,o.t==='pl'?rPl(o):8,N,lo.skok?lo.A?!lo.B:'Lecisz tutaj':true);else if(!lo&&tuK?.id===o.id&&o.t!=='gw')tuZnak(x,y,o.t==='pl'?rPl(o):8,N);
    const nr=naTr.get(o.id);if(nr){const q=lista.at(-1),r=q?.o===o?q.r:8;PO.push([x,y,nr.map(p=>p.i),nr[0].o,r*.75+6])}
  }
  if(lec2)lotZnak(EK.get(loA.id),EK.get(loB.id),lo,N);
  for(const n of N)if(naTr.has(n.id.slice(n.id.indexOf(':')+1)))n.w+=3;
}

// ---------- trasa z zakładki Handel
let widTr=true,TRA=null,trB='',PO=[],poT=null;try{widTr=localStorage.getItem('centrum-mapa-trasa')!=='0'}catch{}
const poTerm=id=>{if(!poT){poT=new Map();for(const k in U)if(SY[k]?.gra)for(const o of U[k].L)for(const t of o.T||[])poT.set(t[2],o)}return poT.get(id)};
// przystanki z numerem jak w Handlu; o: miejsce na mapie albo nic, gdy mapa go nie zna
const przyst=()=>(TRA?.W?.p||[]).map((s,i)=>({s,i,o:s.t?poTerm(s.t):null})).filter(p=>p.s.t);
// odcinek do przystanku i: przejechany, obecny albo dopiero planowany
const stanO=i=>{if(!TRA?.od)return 'plan';const t=TRA.W.teraz;return t==null||i<t?'byl':i===t?'teraz':'plan'};
const numery=l=>{const w=[];for(const i of l){const o=w.at(-1);o&&o[1]===i-1?o[1]=i:w.push([i,i])}return w.map(([a,b])=>a===b?a+1:b===a+1?`${a+1}, ${b+1}`:`${a+1}–${b+1}`).join(', ')};
const NR=10.5; // promień numeru przystanku
function znacznik(x,y,l,o){
  x=Math.round(x);y=Math.round(y);const t=numery(l),byl=TRA?.od&&l.every(i=>TRA.W.teraz==null||i<TRA.W.teraz);g.font='700 14.7px Saira, "Segoe UI", sans-serif';const s=Math.max(20,g.measureText(t).width+12);
  g.fillStyle=byl?'#34456f':'#ffd166';g.strokeStyle='#050817';g.lineWidth=2;g.beginPath();g.roundRect(x-10,y-10,s,20,10);g.fill();g.stroke();
  g.fillStyle=byl?'#c5cfe8':'#0a1022';g.textBaseline='middle';g.textAlign='center';g.fillText(t,Math.round(x-10+s/2),y+1);g.textAlign='left';if(o)lista.push({o,x:x-10+s/2,y,r:NR});
}
function odcinek(a,b,stan){
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);if(d<6)return;
  // lekki łuk, żeby droga tam i z powrotem się nie nakładały
  const w=Math.min(60,d*.13)/d,cx=(a[0]+b[0])/2-dy*w,cy=(a[1]+b[1])/2+dx*w;g.save();
  g.strokeStyle=g.fillStyle=stan==='dolot'?'#5fe3a1':'#ffd166';g.globalAlpha=stan==='byl'?.35:stan==='teraz'?1:.8;g.lineWidth=stan==='teraz'?3.4:2.2;g.setLineDash(stan==='dolot'?[4,6]:[]);
  if(stan==='teraz'){g.shadowColor='#ffd166';g.shadowBlur=8}g.beginPath();g.moveTo(...a);g.quadraticCurveTo(cx,cy,...b);g.stroke();g.shadowBlur=0;
  if(d>34){const x=(a[0]+b[0]+2*cx)/4,y=(a[1]+b[1]+2*cy)/4;g.translate(x,y);g.rotate(Math.atan2(dy,dx));g.beginPath();g.moveTo(8,0);g.lineTo(-5,-6);g.lineTo(-5,6);g.closePath();g.fill()}g.restore();
}
// odcinki w tym układzie; lot do innego układu prowadzi przez właściwy tunel
function trasaU(kotw,EK,tu,N){
  const M=new Map();if(!widTr)return M;const k=W.k,tr=przyst(),br=c=>W.L.find(o=>o.t==='br'&&o.dz&&o.do===c),p=o=>{const q=o&&kotw(o);return q?EK.get(q.id):null};
  const rys=(a,b,s)=>{if(!a||!b)return;const x=a.sys===k?p(a):b.sys===k?p(br(a.sys)):null,y=b.sys===k?p(b):a.sys===k?p(br(b.sys)):null;if(x&&y)odcinek(x,y,s)};
  for(let i=1;i<tr.length;i++)rys(tr[i-1].o,tr[i].o,stanO(tr[i].i));
  // dolot: stąd, gdzie jest gracz, do przystanku, na który teraz pora
  const n=TRA?.od?tr.findIndex(x=>x.i===TRA.W.teraz):0;if(tu&&tu.t!=='gw'&&tr[n]?.o&&tr[n].o!==tu&&tr[n-1]?.o!==tu)rys(tu,tr[n].o,'dolot');
  for(const x of tr){const q=x.o?.sys===k&&kotw(x.o);if(q)(M.get(q.id)||M.set(q.id,[]).get(q.id)).push(x)}return M;
}
async function pokazTr(){
  if(!D)return;widTr=true;zapTr();TRA=C.zasoby?.trasaM()||null;wyb='T';nad=null;$('mpa').classList.remove('zam');szTrasy();$('mtr').scrollTop=0;
  const l=przyst().map(p=>p.o).filter(Boolean),ukl=[...new Set(l.map(o=>o.sys))];
  if(!l.length){rysuj();return}
  if(ukl.length>1){if(W)wyjdz();cancelAnimationFrame(ANIM.t);dopasuj(ukl.map(k=>[SY[k].x,SY[k].y]),30)}
  else{const po=()=>{const pp=l.map(przodek);new Set(pp.map(o=>o.wok||o)).size===1?dolec(pp[0].wok||pp[0]):dopasuj(pp.map(poz),60)};W?.k===ukl[0]?po():await wejdz(ukl[0],po)}
}
// kamera tak, żeby zmieściły się wszystkie punkty
function dopasuj(l,max){
  ust();const q=l.map(([x,y])=>[x*cos-y*sin,x*sin+y*cos]),X=q.map(p=>p[0]),Y=q.map(p=>p[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y),u=(a+b)/2,v=(c+d)/2;
  const wys=SZ<=760?WY*.34:WY,L=$('mle'),le=L.offsetWidth?L.getBoundingClientRect().width+19:0,z=Math.min(max,(wolna()-le)*.76/Math.max(b-a,.5),wys*.66/(Math.max(d-c,.5)*cp)),w=u-le/2/z;
  // środek przesunięty w prawo o pół legendy, żeby nie zasłaniała przystanków
  lec({x:w*cos+v*sin,y:v*cos-w*sin,z});
}
const zapTr=()=>{if(!MP)try{localStorage.setItem('centrum-mapa-trasa',widTr?'1':'0')}catch{}legenda()};
const czasT=s=>{const m=Math.max(1,Math.round(s/60));return m<60?m+' min':`${Math.floor(m/60)} h ${m%60} min`};
function szTrasy(){
  const T=TRA?.W;$('mok').innerHTML=sciezka([['G','Galaktyka'],['','Trasa']]);
  if(!T){$('mtr').innerHTML=`<h2>Trasa</h2><p class="rod">${TRA?.n?'Liczę trasę…':'Trasa jest pusta. Ułóż ją w zakładce Handel, a pojawi się na mapie.'}</p><div class="mpr"><a class="btn" href="#handel">Otwórz Handel</a></div>`;return}
  const l=przyst(),
    // gdy nikt nie zmierzył odległości, liczy się ją z położeń na mapie
    q=o=>{while(o&&o.x==null&&o.p)o=U[o.sys].ix.get(o.p);return o?.x!=null?o:null},obok=j=>{const a=q(l[j-1].o);return !!a&&a===q(l[j].o)},odl=j=>{const s=l[j].s,a=q(l[j-1]?.o),b=q(l[j].o);return s.dyst??(a&&b&&a!==b&&a.sys===b.sys?Math.hypot(a.x-b.x,a.y-b.y):null)},dl=l.reduce((a,p,j)=>a+(j&&odl(j)||0),0),sek=T.czas?.sek??T.sek;
  $('mtr').innerHTML=`<h2>Trasa</h2>${TRA.pr?'<span class="prl" style="display:inline-block;margin-top:8px">Przykład, zniknie po zamknięciu samouczka</span>':''}<p class="rod">${T.koniec?'Trasa skończona.':TRA.od?`W trakcie, przystanek ${(T.teraz??0)+1} / ${T.p.length}`:'Jeszcze nie rozpoczęta'}</p>
${da([[T.koniec?'Zarobek':'Zysk z trasy',`${T.zysk<0?'−':''}${F(Math.abs(Math.round(T.zysk)))} aUEC`],sek&&['Czas','ok. '+czasT(sek)],dl>0&&['Długość lotów','ok. '+Gm(dl)]])}
<ol class="mtp">${l.map((p,j)=>{const s=p.s,b=stanO(p.i);return `${j?`<li class="lo">${s.dyst===0?'To samo miejsce':odl(j)!=null?`Lot ${s.dyst==null?'ok. ':''}${Gm(odl(j))}${s.lot?`, ok. ${czasT(s.lot)}`:''}`:obok(j)?'Przy tej samej planecie':'Odległość nieznana'}</li>`:''}<li class="${b==='byl'?'got':b==='teraz'?'ter':''}"><button type="button"${p.o?` data-sz="${E(JSON.stringify([p.o.sys,p.o.id]))}"`:' disabled'}><i>${p.i+1}</i><b>${E(p.o?.n||s.n)}</b>${s.op.map(o=>`<small>${o.stan==='zrobione'?'✓ ':''}${o.cg?'Kupione':o.k==='k'?'Kup':'Sprzedaj'} ${F(Math.round(o.q||0))} SCU ${E(o.n||'')}</small>`).join('')}${p.o?'':'<small>Nie ma tego miejsca na mapie.</small>'}</button></li>`}).join('')}</ol>
<div class="mpr"><button type="button" class="main" data-tr="fit">Pokaż całą trasę</button><button type="button" data-tr="wid">${widTr?'Ukryj na mapie':'Pokaż na mapie'}</button><a class="btn" href="#handel">Zmień w Handlu</a></div>`;
}
// raz na sekundę: czy trasa się zmieniła, na przykład po transakcji w grze
function krokTr(){
  if(!D||!C.zasoby?.trasaM)return;let n=C.zasoby.trasaM();if(n.pr&&MP?.n!=='trasa')n={od:null,n:0,W:null};const b=JSON.stringify([n.od,n.n,n.W]);if(b===trB)return;trB=b;const byla=!!TRA?.W;TRA=n;if(byla!==!!n.W)legenda();if(MP?.n==='trasa'&&!byla&&n.W){pokazTr();return}
  if(wyb==='T'){const y=$('mtr').scrollTop,a=[...$('mtr').querySelectorAll('button')].indexOf(document.activeElement);szTrasy();$('mtr').scrollTop=y;if(a>=0)$('mtr').querySelectorAll('button')[a]?.focus({preventScroll:true})}rysuj();
}
$('mtb').addEventListener('click',()=>pokazTr());

// ---------- mysz, dotyk i klawiatura
const wsk=new Map();let ciag=null,szczyp=0;
const traf=(x,y)=>{let b=null,m=1e9;for(const q of lista){const d=Math.hypot(q.x-x,q.y-y)-q.r;if(d<7&&d-(q.o.t==='st'||q.o.t==='br'?3:0)<m){m=d;b=q}}return b?.o||null};
const mysz=e=>{const r=kv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
function przybliz(f,px=sX(),py=sY()){
  cancelAnimationFrame(ANIM.t);const [mi,ma]=zakres();
  // dalsze oddalanie wychodzi do galaktyki, a przybliżanie do układu wchodzi do środka
  if(W&&f<1&&K.z*f<mi){wyjdz();return}
  if(!W&&f>1&&K.z*f>ma*.62){let b=null,m=170;for(const q of lista){const d=Math.hypot(q.x-px,q.y-py);if(d<m){m=d;b=q.o}}if(b){wejdz(b.k);return}}
  ust();const [x,y]=odRzutu(px,py);K.z=Math.max(mi,Math.min(ma,K.z*f));const [u,v]=odRzutu(px,py);K.x+=x-u;K.y+=y-v;rysuj()}
kv.addEventListener('wheel',e=>{e.preventDefault();if(D&&!zamek)przybliz(Math.exp(-Math.max(-240,Math.min(240,e.deltaY*(e.deltaMode?30:1)))*.0022),...mysz(e))},{passive:false});
let zamek=false;const zamknij=()=>{zamek=true;setTimeout(()=>{zamek=false},450)};
kv.addEventListener('contextmenu',e=>e.preventDefault());
kv.addEventListener('pointerdown',e=>{kv.setPointerCapture(e.pointerId);const [x,y]=mysz(e);wsk.set(e.pointerId,[x,y]);cancelAnimationFrame(ANIM.t);if(wsk.size===1)ciag={x,y,x0:x,y0:y,obr:e.button===2||e.shiftKey,ile:0};else{ciag=null;const [a,b]=[...wsk.values()];szczyp=Math.hypot(a[0]-b[0],a[1]-b[1])}});
kv.addEventListener('pointermove',e=>{const [x,y]=mysz(e);if(wsk.has(e.pointerId))wsk.set(e.pointerId,[x,y]);
  if(wsk.size===2){const [a,b]=[...wsk.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(szczyp&&!zamek)przybliz(d/szczyp,(a[0]+b[0])/2,(a[1]+b[1])/2);szczyp=d;return}
  if(ciag){const dx=x-ciag.x,dy=y-ciag.y;ciag.ile=Math.max(ciag.ile,Math.hypot(x-ciag.x0,y-ciag.y0));if(ciag.ile<4)return;kv.classList.add('ciag');
    if(ciag.obr){K.kat-=dx*.006;K.poch=Math.max(.35,Math.min(Math.PI/2,K.poch+dy*.005))}else{ust();const a=odRzutu(ciag.x,ciag.y),b=odRzutu(x,y);K.x+=a[0]-b[0];K.y+=a[1]-b[1];const m=W?90:70;K.x=Math.max(-m*1.6,Math.min(m*1.6,K.x));K.y=Math.max(-m*1.6,Math.min(m*1.6,K.y))}
    ciag.x=x;ciag.y=y;rysuj();return}
  const o=traf(x,y),n=o?ID(o):null;kv.classList.toggle('cel',!!o);if(n!==nad){nad=n;rysuj()}});
const pusc=e=>{const c=ciag;wsk.delete(e.pointerId);ciag=null;szczyp=0;kv.classList.remove('ciag');if(e.type!=='pointerup'||!c||c.ile>=4||c.obr)return;const o=traf(...mysz(e));if(o)wybierz(o)};
kv.addEventListener('pointerup',pusc);kv.addEventListener('pointercancel',pusc);kv.addEventListener('pointerleave',()=>{if(nad&&!ciag){nad=null;rysuj()}});
kv.addEventListener('dblclick',e=>{const o=traf(...mysz(e));if(o&&o.k&&!o.sys)wejdz(o.k);else if(o)dolec(o);else przybliz(2,...mysz(e))});
kv.addEventListener('keydown',e=>{const p={ArrowLeft:[-60,0],ArrowRight:[60,0],ArrowUp:[0,-60],ArrowDown:[0,60]}[e.key];if(p){e.preventDefault();ust();const a=odRzutu(sX()+p[0],sY()+p[1]);K.x=a[0];K.y=a[1];rysuj()}else if(e.key==='+'||e.key==='=')przybliz(1.4);else if(e.key==='-')przybliz(1/1.4);else if(e.key==='Escape')zamknijP()});
$('mzp').addEventListener('click',()=>przybliz(1.6));$('mzm').addEventListener('click',()=>przybliz(1/1.6));$('mzc').addEventListener('click',()=>calosc());
$('mzt').addEventListener('click',()=>{const l=wLocie();if(l?.B){zamknijP();return doGracza()}const o=l?.A||jestem();if(o)idz(o.sys,o.id)});

// ---------- wybór miejsca
const przodek=o=>{let q=o;while(q&&q.x==null&&!q.lr&&q.p)q=W.ix.get(q.p);return q};
function dolec(o){
  const q=przodek(o),p=q&&(q.x!=null||q.lr)?poz(q):null;if(!p){calosc();return}
  const m=Math.min(wolna(),WY);let z=q.t==='gw'?null:q.t==='pl'||q.t==='ks'?m*.36/Math.max(q.zas||0,q.t==='ks'?.03:.14):q.lr?Math.max(K.z,m*.36/(q.wok.zas||.2)):Math.max(K.z,12);
  if(z==null){calosc();return}lec({x:p[0],y:p[1],z});
}
function wybierz(o,ruszaj=o.t==='pl'){
  const byl=panel();wyb=ID(o);nad=null;$('mpa').classList.remove('zam');szczegoly(o);
  if(ruszaj)dolec(o);else if(!byl){const [x,y]=o.k&&!o.sys?[o.x,o.y]:poz(przodek(o))||[K.x,K.y];
    // panel zasłania prawą stronę: przesuń mapę, jeśli wybrane miejsce by pod nim zniknęło
    ust();const [px,py]=rzut(x,y,o.sys?0:o.z*.6);if(px<30||px>wolna()-30||SZ<=760&&py>WY*.36)lec({x,y},400);else rysuj()}else rysuj();
}
async function idz(k,id){
  const po=()=>{const o=id&&W.ix.get(id);if(o)wybierz(o,true);else{wybierz(SY[k],false);calosc()}};
  if(W?.k===k)po();else await wejdz(k,po);
}
function doGalaktyki(){if(W)wyjdz();else calosc();zamknijP()}
function zamknijP(){$('mpa').classList.add('zam');wyb=null;rysuj()}
$('mza').addEventListener('click',()=>{zamknijP();kv.focus({preventScroll:true})});

// ---------- panel szczegółów
const odm=(n,a,b,c)=>n===1?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
const gleb=(u,o)=>(u.dz.get(o.id)||[]).reduce((a,x)=>a+1+gleb(u,x),0);
const Gm=x=>x.toLocaleString('pl-PL',{maximumFractionDigits:1})+' Gm',da=l=>`<dl class="mda">${l.filter(Boolean).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
const wiersz=(id,n,op,uk)=>`<li><button type="button" data-${uk?'uk':'id'}="${E(id)}"><span>${E(n)}</span>${op?`<small>${op}</small>`:''}</button></li>`;
const opisM=(u,o)=>{const n=gleb(u,o),t=[o.oz&&E(o.oz),rodzaj(o)];if(n&&(o.t==='pl'||o.t==='ks'||o.t==='la'))t.push(`${n} ${odm(n,'miejsce','miejsca','miejsc')}`);if(o.t==='pz'||o.t==='st')t.push(...(o.u||[]).filter(k=>k==='trade_terminal'||k==='refinery').map(k=>USL[k]));if(o.nie)t.push('nieczynne');return t.filter(Boolean).join(' · ')};
const grupy=(u,l)=>GRUPY.map(([t,n])=>{const x=l.filter(o=>o.t===t).sort((a,b)=>t==='pl'?Math.hypot(a.x||0,a.y||0)-Math.hypot(b.x||0,b.y||0):a.n.localeCompare(b.n,'pl-PL',{numeric:true}));return x.length?`<h3>${n}<span>${x.length}</span></h3><ul class="mli">${x.map(o=>wiersz(o.id,o.n,opisM(u,o))).join('')}</ul>`:''}).join('');
const opisR=t=>t?`<details><summary>Opis ze świata gry</summary><p lang="en">${E(t)}</p><p>Źródło: ARK Starmap, Roberts Space Industries. Tekst jest tylko po angielsku.</p></details>`:'';
const sciezka=l=>`<ol>${l.map(([a,n],i)=>`<li>${i<l.length-1?`<button type="button" data-ok="${E(a)}">${E(n)}</button>`:`<span aria-current="page">${E(n)}</span>`}</li>`).join('')}</ol>`;
function szczegoly(o){$('mtr').scrollTop=0;o.k&&!o.sys?szUkladu(o):szMiejsca(o)}
function szUkladu(s){
  $('mok').innerHTML=sciezka([['G','Galaktyka'],['',s.n]]);const u=U[s.k],tu=jestem()?.sys===s.k;
  const so=[...new Map(D.T.filter(t=>t.a===s.k||t.b===s.k).map(t=>[t.a===s.k?t.b:t.a,t])).entries()].sort((a,b)=>b[1].gra-a[1].gra||SY[a[0]].n.localeCompare(SY[b[0]].n));
  const sk=n=>`${n.toLocaleString('pl-PL',{maximumFractionDigits:1})} / 10`,WL={UEE:'UEE, ludzie',Banu:'Banu',Vanduul:'Vanduul','Xi\'an':'Xi’an',Developing:'Układ rozwijający się',Unclaimed:'Niczyj'};
  $('mtr').innerHTML=`<h2>${E(s.n)}</h2><p class="rod">${s.bin?'Układ podwójny':'Układ gwiezdny'}</p><div class="mze">${s.gra?'<span class="tu">Dostępny w grze</span>':'<span>Jeszcze niedostępny w grze</span>'}${tu?'<span class="tu">Jesteś tutaj</span>':''}</div>
${da([s.wl&&['Przynależność',E(WL[s.wl]||s.wl)],s.au>0&&['Rozmiar',s.au.toLocaleString('pl-PL',{maximumFractionDigits:1})+' AU'],['Zaludnienie',sk(s.lud)],['Gospodarka',sk(s.eko)]])}
${W?.k===s.k?'':`<div class="mpr"><button type="button" class="main" data-we="${E(s.k)}">Wejdź do układu</button></div>`}
${u?grupy(u,(u.dz.get('')||[]).filter(o=>o.t!=='gw'&&(s.gra||o.t!=='br'))):'<p class="dim" style="margin-top:16px">Wczytuję planety…</p>'}
${so.length?`<h3>Tunele do układów<span>${so.length}</span></h3><ul class="mli">${so.map(([k,t])=>wiersz(k,SY[k].n,t.gra?'Działa w grze':'Jeszcze nie działa w grze',1)).join('')}</ul>`:''}${opisR(s.op)}`;
  if(!u)dajUklad(s.k).then(()=>{if(wyb==='S:'+s.k)szczegoly(s)},()=>{if(wyb==='S:'+s.k)$('mtr').querySelector('p.dim').textContent='Nie udało się pobrać planet. Spróbuj ponownie za chwilę.'});
}
function szMiejsca(o){
  const u=U[o.sys],s=SY[o.sys],l=[];for(let q=o;q;q=q.p&&u.ix.get(q.p))l.unshift([q.id,q.n]);
  $('mok').innerHTML=sciezka([['G','Galaktyka'],['S',s.n],...l]);
  const tu=jestem(),dz=u.dz.get(o.id)||[];let jt=false;for(let q=tu;q;q=q.p&&u.ix.get(q.p))if(q.sys===o.sys&&q.id===o.id)jt=true;
  const pt=x=>{let q=x;while(q&&q.x==null&&q.p)q=u.ix.get(q.p);return q?.x!=null?q:null},a=pt(o),b=tu&&tu.sys===o.sys&&tu.t!=='gw'?pt(tu):null,odl=a&&b&&a!==b?Math.hypot(a.x-b.x,a.y-b.y):0;
  const naT=przyst().filter(p=>p.o===o).map(p=>p.i),cel=o.do&&SY[o.do],T=TER.map(([k,n])=>[n,(o.T||[]).filter(t=>t[0]===k)]).filter(x=>x[1].length),han=(o.T||[]).filter(t=>t[0]==='commodity');
  const og=n=>n.split(' - ').map(x=>x.trim()).filter((x,i,l)=>l.length<2||norm(x)!==norm(o.n)&&norm(x)!==norm(o.s||'')&&!norm(x).startsWith(norm(o.n))&&!(i&&norm(o.n).startsWith(norm(x)))).join(', ')||n;
  const uw=[o.pr&&(o.t==='pl'||o.r)?'Położenie na mapie jest orientacyjne.':'',!s.gra&&o.x!=null&&o.t!=='gw'?'Odległości na mapie tego układu są ściśnięte, żeby zmieścić wszystkie planety.':'',a==null&&o.t!=='pa'||o.t==='pa'&&!o.r?'Nie znam położenia tego miejsca w układzie, więc nie ma go na mapie.':'',o.t==='la'&&!dz.length?'Nie ma tu stacji.':''].filter(Boolean);
  $('mtr').innerHTML=`<h2>${E(o.n)}</h2><p class="rod">${rodzaj(o)}</p><div class="mze">${naT.length?`<button type="button" data-tr="fit">Przystanek ${numery(naT)} na trasie</button>`:''}${jt?'<span class="tu">Jesteś tutaj</span>':''}${o.t==='br'?o.dz?'<span class="tu">Działa w grze</span>':'<span>Jeszcze nie działa w grze</span>':''}${o.nie?'<span class="uw">Nieczynne</span>':''}${o.arm?'<span>Strefa bez broni</span>':''}${(o.u||[]).map(k=>`<span>${USL[k]}</span>`).join('')}</div>
${da([o.oz&&['Oznaczenie',E(o.oz)],o.lg&&['Położenie',E(o.lg)],cel&&['Prowadzi do',E(cel.n)],o.fr&&['Przynależność',E(o.fr)],o.ju&&['Jurysdykcja',E(o.ju)],o.hab&&['Warunki','Nadaje się do życia'],s.gra&&o.x!=null&&o.t!=='gw'&&['Odległość od gwiazdy',(o.pr?'ok. ':'')+Gm(Math.hypot(o.x,o.y))],!s.gra&&o.au&&['Odległość od gwiazdy',o.au.toLocaleString('pl-PL',{maximumFractionDigits:2})+' AU'],o.t==='pa'&&s.gra&&o.r&&['Odległość od gwiazdy','ok. '+Gm(o.r)],odl>0&&['Odległość od Ciebie','ok. '+Gm(odl)],o.pad&&['Lądowiska',E(o.pad.split(',').join(', '))]])}
<div class="mpr">${han.length?`<button type="button" class="main" data-han="${han.map(t=>t[2]).join()}">Co tu kupić?</button>`:''}${cel?`<button type="button"${han.length?'':' class="main"'} data-we="${E(cel.k)}">Przejdź do układu ${E(cel.n)}</button>`:''}${o.w?`<a class="btn" href="${E(o.w)}" target="_blank" rel="noopener noreferrer">Star Citizen Wiki</a>`:''}</div>
${uw.map(x=>`<p class="dim" style="margin-top:12px">${x}</p>`).join('')}${o.t==='gw'?grupy(u,(u.dz.get('')||[]).filter(x=>x!==o)):grupy(u,dz)}
${T.map(([n,l])=>`<h3>${n}<span>${l.length}</span></h3><ul class="mli">${l.map(t=>`<li class="ty">${E(og(t[1]))}</li>`).join('')}</ul>`).join('')}${opisR(o.op)}`;
}
sek.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,k=wyb?.startsWith('S:')?wyb.slice(2):W?.k;
  if(d.id!=null)idz(k,d.id);else if(d.uk){if(W){wyjdz()}wybierz(SY[d.uk],false);if(SY[d.uk])lec({x:SY[d.uk].x,y:SY[d.uk].y,z:Math.max(K.z,14)},500)}
  else if(d.tr==='wid'){widTr=!widTr;zapTr();szTrasy();rysuj()}else if(d.tr)pokazTr();
  else if(d.we)idz(d.we);else if(d.ok==='G')doGalaktyki();else if(d.ok==='S')idz(k);else if(d.ok)idz(k,d.ok);
  else if(d.wi!=null)d.wi?idz(d.wi):doGalaktyki();
  else if(d.sz){const [q,i]=JSON.parse(d.sz);$('msq').value='';szukaj();idz(q,i||undefined)}
  else if(d.han){const Z=C.zasoby;(async()=>{b.disabled=true;if(!Z?.D)await Z?.pobierz(true);if(!d.han.split(',').some(i=>Z?.pokazT(+i))){b.textContent='Brak cen z tego miejsca'}else b.disabled=false})()}});

// ---------- przełącznik układów, legenda i wyszukiwarka
function menu(){const G=Object.keys(U).map(k=>SY[k]).filter(s=>s?.gra);$('mna').innerHTML=[['','Galaktyka'],...G.map(s=>[s.k,s.n]),...(W&&!SY[W.k].gra?[[W.k,SY[W.k].n]]:[])].map(([k,n])=>`<button type="button" data-wi="${E(k)}" aria-pressed="${(W?.k||'')===k}">${E(n)}</button>`).join('')}
// co wiadomo o miejscu gracza: dokładne miejsce, sam układ albo nic
function gdzieT(p){const o=jestem(),l=wLocie();return l?.skok?p('#5fe3a1','➤',l.B||l.cel?`w skoku do ${E(l.B?.n||l.cel)}`:'w skoku, cel nieznany'):l?.A&&!l.B?p('#5fe3a1','▼',`ostatnio: ${E(l.A.n)}`):!o?p('#5fe3a1','▼','nie wiem, gdzie jesteś'):o.t==='gw'?p('#5fe3a1','▼',`jesteś w układzie ${E(SY[o.sys].n)}`):p('#5fe3a1','▼',`jesteś tutaj: ${E(o.n)}`)}
function legenda(){const p=(k,z,t)=>`<span><i style="color:${k}">${z}</i>${t}</span>`;$('mle').innerHTML=(W?p('#7fe3ec','◆','stacja')+p('#b79bff','◎','tunel skokowy')+(SY[W.k].gra?p('#8fa0c8','∴','punkt bez stacji'):''):p('#7fe3ec','◉','układ dostępny w grze')+p('#7fe3ec','━','tunel działający w grze')+p('#7288c2','━','tunel zapowiedziany'))+(widTr&&TRA?.W?p('#ffd166','━','trasa z Handlu'):'')+gdzieT(p)+'<span>Prawy przycisk myszy obraca mapę.</span>'}
function szukaj(){
  const q=norm($('msq').value.trim());if(!D||q.length<2){$('mwy').innerHTML='';return}
  const l=[];for(const s of D.S)l.push({n:s.n,s:norm(s.n),op:'Układ gwiezdny',id:[s.k,''],w:s.gra?2:1});
  for(const k in U){const u=U[k];for(const o of u.L)if(o.t!=='gw'){const r=[];for(let x=o.p&&u.ix.get(o.p);x;x=x.p&&u.ix.get(x.p))r.unshift(x.n);l.push({n:o.n,s:norm(o.n+' '+(o.s||'')+' '+(o.oz||'')),op:`${rodzaj(o)} · ${E([SY[k].n,...r].join(' › '))}`,id:[k,o.id],w:{pl:1.8,mi:1.7,st:1.6,ks:1.5}[o.t]||1})}}
  const w=l.map(x=>[x,x.s.startsWith(q)?3:x.s.split(/[\s-]/).some(y=>y.startsWith(q))?2:x.s.includes(q)||q.length>3&&x.s.replace(/[^a-z0-9]/g,'').includes(q.replace(/[^a-z0-9]/g,'')||'?')?1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||b[0].w-a[0].w||a[0].n.localeCompare(b[0].n)).slice(0,14);
  $('mwy').innerHTML=w.length?w.map(([x])=>`<li><button type="button" data-sz="${E(JSON.stringify(x.id))}">${E(x.n)}<small>${x.op}</small></button></li>`).join(''):'<li><p>Nie ma takiego miejsca na mapie.</p></li>';
}
$('msq').addEventListener('input',szukaj);$('msq').addEventListener('keydown',e=>{if(e.key==='Enter')$('mwy').querySelector('button')?.click();if(e.key==='Escape'){e.target.value='';szukaj()}});

// ---------- samouczek: na czas kroku pokazuje galaktykę, przykładowe miejsce albo trasę, a potem przywraca widok gracza
let MP=null;
function przyklad(wl){
  if(wl){if(MP||!D)return;MP={k:W?.k||'',K:{...K},wyb:panel()?wyb:null,tr:widTr,n:null,zm:false};if(!C.zasoby?.trasaM().n)C.zasoby?.przyklad(true,true);return}
  if(!MP)return;const m=MP;MP=null;widTr=m.tr;zapTr();krokTr();if(!m.zm)return;zamknijP();
  const po=()=>{cancelAnimationFrame(ANIM.t);Object.assign(K,m.K);ust();const [k,...r]=(m.wyb||'').split(':'),o=k==='S'?SY[r[0]]:U[k]?.ix.get(r.join(':'));if(m.wyb==='T')pokazTr();else if(o)wybierz(o,false);rysuj()};
  if(m.k)wejdz(m.k,po,false);else{wyjdz();po()}
}
function widok(n){
  if(!MP||MP.n===n)return;MP.n=n;MP.zm=true;krokTr();
  if(n==='trasa')return pokazTr();
  const tu=jestem(),skl=o=>o?.t==='st'&&o.T?.some(t=>t[0]==='commodity'),k=MP.k||tu?.sys||'STANTON';
  if(n==='miejsce'){const o=skl(tu)?tu:U.STANTON?.L.find(skl);if(o)idz(o.sys,o.id);return}
  zamknijP();if(n==='galaktyka')W?wyjdz():calosc();else if(W?.k===k)calosc();else wejdz(k);
}

// ---------- rozmiar i start
function rozmiar(){const n=document.querySelector('#zk').getBoundingClientRect().height;sek.style.setProperty('--mg',n+'px');const r=kv.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(!r.width||r.width===SZ&&r.height===WY&&d===DPR)return;const pierw=!SZ;SZ=r.width;WY=r.height;DPR=d;kv.width=Math.round(SZ*d);kv.height=Math.round(WY*d);tloG=null;if(pierw&&D)calosc(false);else rysuj(true)}
new ResizeObserver(rozmiar).observe(kv);
let tuB='',czekaTr=false,czekaSt=null,wszedl=true,autoK='',ruchT=0;
// Mapa otwiera się na całym układzie, w którym jest gracz, a gdy tego nie wiadomo, na Stanton. Zmienia układ także po skoku przez tunel,
// ale nie zabiera widoku komuś, kto właśnie ogląda mapę albo ma otwarte szczegóły.
function doGracza(anim=true){const k=jestem()?.sys||'STANTON';wszedl=false;autoK=k;if(W?.k===k)calosc(anim);else if(U[k])wejdz(k,null,anim)}
for(const z of ['pointerdown','wheel','keydown'])sek.addEventListener(z,()=>{ruchT=Date.now()},{passive:true,capture:true});
const krok=()=>{if(!H.gotowe||!aktywna())return;rozmiar();if(!D){if(!blad)wczytaj();return}const o=jestem(),lt=wLocie(),k=(o?ID(o):'')+(lt?[lt.skok,lt.cel,lt.A?.id,lt.B?.id]:'');if(lt?.skok)rysuj();$('mzt').disabled=!o;$('mzt').dataset.dym=o?`Pokaż na mapie: ${o.n}`:'Nie wiem, gdzie jesteś. Uruchom grę i poczekaj, aż panel się połączy.';if(k!==tuB){tuB=k;legenda();rysuj()}krokTr();
  if(czekaSt){const {sys,t}=czekaSt,k=sys?D.S.find(s=>s.n===sys)?.k:Object.keys(U).find(q=>U[q].L.some(o=>o.T?.some(x=>x[2]===t)));czekaSt=null;wszedl=false;if(k)dajUklad(k).then(u=>idz(k,u.L.find(o=>o.T?.some(x=>x[2]===t))?.id),()=>idz(k))}
  else if(czekaTr){czekaTr=wszedl=false;pokazTr()}else if(MP||panel())wszedl=false;else if(wszedl||o&&o.sys!==autoK&&Date.now()-ruchT>2e4)doGracza()};
setInterval(()=>{sledz();krok()},1000);sledz();addEventListener('hashchange',()=>{wszedl=aktywna();krok();rysuj()});krok();document.fonts?.ready.then(()=>rysuj());
C.mapa={przyklad,widok,get zajeta(){return !D||wszedl||czekaTr||!!czekaSt||!!panel()},stacja(sys,t){czekaSt={sys,t};krok()},trasa(){czekaTr=true;krok()},K,idz,get W(){return W},get wyb(){return wyb},get lista(){return lista},get D(){return D},get U(){return U},jestem,wLocie};
});
