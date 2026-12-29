// Stan towarów w kiosku, odczytany z okna gry. Log mówi tylko, że kiosk się otworzył i co sprzedaje; ilości są wyłącznie na ekranie.
// Zrzut trafia na chwilę do dane/zrzuty i jest kasowany zaraz po odczycie. Rozpoznaje go Windows na tym komputerze, nic nie jest wysyłane.
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
const nrm=x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,'');
// litery mylone przez OCR w czcionce kiosku sprowadzone do wspólnej postaci
const lit=x=>nrm(x).replace(/0/g,'o').replace(/[1!]/g,'i').replace(/5/g,'s').replace(/8/g,'b').replace(/vv|v|u/g,'w').replace(/l/g,'i');
function rozni(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(p[j]+1,n[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=n}return p[b.length]}
// Nazwy różniące się tylko numerem („Ship Ammunition - Size 1”…„7”) porównuje się osobno: rdzeń w przybliżeniu, numer dokładnie
const CYFRY={I:'1',L:'1','!':'1',Z:'2',S:'5',B:'8',O:'0'},numer=x=>{const m=String(x).trim().match(/^(.*[^\d])(\d)$/);return m?[m[1],m[2]]:[x,'']};
export function dopasuj(t,lista){
  if(lit(t).length<3)return null;const grupy=new Map();
  for(const n of lista){const [rd,nu]=numer(n),k=lit(rd)+(nu?'#':'');(grupy.get(k)||grupy.set(k,{b:lit(rd),nu:!!nu,l:[]}).get(k)).l.push([nu,n])}
  const m=String(t).trim().match(/^(.*\S)\s*([\dILZSBO!])$/i),a=lit(t),a1=m&&lit(m[1]);let w=null,drugi=9;
  for(const g of grupy.values()){const x=g.nu&&a1||a,r=rozni(x,g.b)/Math.max(x.length,g.b.length);if(!w||r<w.r){if(w)drugi=w.r;w={g,r}}else drugi=Math.min(drugi,r)}
  if(!w||w.r>.25||drugi-w.r<.1)return null;
  if(!w.g.nu)return w.g.l[0][1];
  if(!m)return null;const c=CYFRY[m[2].toUpperCase()]||m[2];return w.g.l.find(x=>x[0]===c)?.[1]||null;
}
// Log kiosku podaje skróty („ShipAmmoSize1”, „RMC”), a ekran pełne nazwy. Zamiana na nazwy z cennika.
const slowa=x=>String(x).replace(/([a-z])([A-Z\d])/g,'$1 $2').toLowerCase().replace(/\bammo\b/g,'ammunition').match(/[a-z]+|\d+/g)||[];
export function pelna(n,lista){
  const d=lista.find(x=>nrm(x)===nrm(n));if(d)return d;
  const w=slowa(n).sort().join(' '),t=lista.filter(x=>slowa(x).sort().join(' ')===w);if(t.length===1)return t[0];
  if(/^[A-Z]{3,5}$/.test(n)){const s=lista.filter(x=>slowa(x).map(y=>y[0]).join('')===n.toLowerCase());if(s.length===1)return s[0]}
  return n;
}
// „1,234 SCU”, ale nie „3,541/SCU”
export function ilosc(t){
  const m=String(t).trim().match(/^([\dOoIlSB][\dOoIlSB.,\s]*?)\s*[S5]C[UV]$/i);if(!m)return null;
  const s=m[1].replace(/\s*([.,])\s*/g,'$1').replace(/[Oo]/g,'0').replace(/[Il]/g,'1').replace(/S/gi,'5').replace(/B/g,'8').trim();
  if(!/^\d{1,3}([.,]\s?\d{3})+$|^\d+$/.test(s))return null;
  return +s.replace(/\D/g,'');
}
// Linie OCR → {kiosk, towary:{nazwa: SCU}}. Lista „nazwy” to towary znane z logu tego kiosku, a gdy jej brak, wszystkie.
export function czytaj({h,linie},nazwy){
  const sk=h/1080,pusto={kiosk:false,towary:{}};
  const gl=linie.find(l=>rozni(lit(l.t),lit('SHOP INVENTORY'))<=2);if(!gl)return pusto;
  // tylko lista kupna: na zakładce cen lokalnych liczby znaczą co innego
  if(!linie.some(l=>l.x>gl.x-40*sk&&/^(in|out of) st[o0]ck$/i.test(l.t.trim()))&&!linie.some(l=>l.x>gl.x-40*sk&&/^sh[o0]p/i.test(l.t)&&l.y>gl.y+60*sk))return {kiosk:true,towary:{}};
  const pr=linie.filter(l=>l.x>gl.x&&l.y>gl.y),w={},sporne=new Set();
  // długa nazwa zajmuje dwie lub trzy linijki: dokleja się następne, wyrównane do tej samej lewej krawędzi; wygrywa najdłuższe dopasowanie
  const nz=[],uzyte=new Set(),nast=k=>pr.filter(m=>m!==k&&Math.abs(m.x-k.x)<=14*sk&&m.y-k.y>7*sk&&m.y-k.y<=27*sk).sort((a,b)=>a.y-b.y)[0];
  for(const k of [...pr].sort((a,b)=>a.y-b.y)){
    if(uzyte.has(k))continue;const c=[k];while(c.length<3){const m=nast(c.at(-1));if(!m)break;c.push(m)}
    for(;c.length;c.pop()){const n=dopasuj(c.map(x=>x.t).join(' '),nazwy);if(n){c.forEach(x=>uzyte.add(x));nz.push({n,x:k.x,y:k.y,y2:c.at(-1).y});break}}
  }
  for(const l of pr){
    const q=ilosc(l.t);if(q==null)continue;
    let n=null,dy=1e9;
    for(const k of nz){const d=l.y-k.y;if(k.x>=l.x||d<-6*sk||d>40*sk+(k.y2-k.y))continue;const o=Math.abs(l.y-(k.y+k.y2)/2);if(o<dy){n=k.n;dy=o}}
    if(!n)continue;if(n in w&&w[n]!==q)sporne.add(n);w[n]=q;
  }
  for(const n of sporne)delete w[n];
  return {kiosk:true,towary:w};
}
// Historia: 'terminal-towar' → [[pierwszy odczyt, SCU, ostatni taki sam], …]
const PRZERWA=30*6e4,MAX=400;
export function dopisz(H,k,q,t){const l=H[k]||[],o=l.at(-1);if(o&&o[1]===q&&t-o[2]<PRZERWA)return {...H,[k]:[...l.slice(0,-1),[o[0],q,t]]};return {...H,[k]:[...l,[t,q,t]].slice(-MAX)}}

export function kioski({dir,dane,otwarty,gdzie,nazwy,wlaczone,skrypt=path.join(dir,'kiosk.ps1'),obraz=()=>''}){
  const F=path.join(dane,'odczyty.json'),Z=path.join(dane,'zrzuty');let H={};
  try{H=JSON.parse(fs.readFileSync(F,'utf8'))}catch(e){if(fs.existsSync(F))fs.renameSync(F,F+'.uszkodzony-'+Date.now())}
  const sprzataj=()=>{try{for(const f of fs.readdirSync(Z))if(/^kiosk-[0-9a-f]{32}\.png$/.test(f))fs.rmSync(path.join(Z,f),{force:true})}catch{}};sprzataj();
  let ses=null,ostKiosk=0,stan={st:'czeka'},bledy=0;
  // przebieg dla gracza: faza, stacja i co już zapisane
  const pokaz=(s,faza,x={})=>{stan={st:'ok',faza,od:s.od0,mie:s.mie,t:s.t,n:Object.keys(s.ok).length,tow:[...new Set([...s.tow,...Object.keys(s.ok)])].map(n=>({n,q:s.ok[n]??null})),...x}};
  const zapisz=()=>{fs.mkdirSync(dane,{recursive:true});fs.writeFileSync(F+'.tmp',JSON.stringify(H));fs.renameSync(F+'.tmp',F)};
  function koniec(){const s=ses;ses=null;if(!s)return;if(stan.st!=='blad')pokaz(s,'koniec');stan.kon=Date.now();clearTimeout(s.tim);clearTimeout(s.limit);s.p.stdin.end();setTimeout(()=>{if(s.p.exitCode==null)s.p.kill();sprzataj()},4e3).unref()}
  function prosba(s){if(ses!==s)return;s.tim=null;s.pyt=Date.now();s.limit=setTimeout(()=>{stan={...stan,st:'blad',blad:'czas'};bledy++;koniec()},25e3);s.p.stdin.write(obraz()+'\n')}
  function wynik(s,j){
    clearTimeout(s.limit);if(ses!==s)return;
    if(j.gotowe)return prosba(s);
    if(j.blad==='tlo'){pokaz(s,'tlo');if(Date.now()-s.od>9e5)return koniec();s.tim=setTimeout(prosba,2e3,s);return}
    if(j.blad){stan={...stan,st:'blad',blad:j.blad};console.error('Odczyt kiosku:',j.blad,j.opis||'');if(['start','brak-ocr'].includes(j.blad))bledy=9;if(++s.zle>2||j.blad==='brak-gry')return koniec();s.tim=setTimeout(prosba,2e3,s);return}
    s.zle=0;const g=gdzie(),t=s.pyt,W=nazwy();s.tow=[...new Set(s.tow.map(n=>pelna(n,W)))];
    const {kiosk,towary}=czytaj(j,s.tow.length?s.tow:W);
    if(!kiosk){pokaz(s,'szukam');if(++s.pusto>(s.t?2:7)||t-s.od>9e5)return koniec();s.tim=setTimeout(prosba,2500,s);return}
    s.pusto=0;if(g)s.mie=g.n;let zm=false,nowe=false;
    if(g)for(const [n,q] of Object.entries(towary)){
      const p=s.pop[n];s.pop[n]=q;if(p!==q){nowe=true;continue} // liczy się dopiero, gdy dwa kolejne zrzuty mówią to samo
      const k=g(n);if(k){H=dopisz(H,k,q,t);zm=true;s.ok[n]=q}
    }
    if(zm){s.t=t;zapisz()}
    pokaz(s,!g?'bezMiejsca':nowe||!Object.keys(s.ok).length?'potwierdzam':'zapisane');bledy=0;
    if(t-s.od>9e5)return koniec(); // kwadrans przy jednym otwarciu wystarczy
    if(nowe)s.no=t;const brak=s.tow.some(n=>!(n in s.ok));
    s.tim=setTimeout(prosba,nowe?1500:brak&&t-(s.no||0)<9e4?3e3:8e3,s); // gdy trzeba przewinąć listę, sprawdzam częściej, ale nie bez końca
  }
  function start(k){
    const p=spawn('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',skrypt,'-Folder',Z],{windowsHide:true,stdio:['pipe','pipe','ignore']});
    const s=ses={p,od0:Date.now(),od:Date.now(),tow:k.tow.map(n=>pelna(n,nazwy())),pop:{},ok:{},pusto:0,zle:0};let buf='';
    p.stdout.setEncoding('utf8');p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(l)try{wynik(s,JSON.parse(l))}catch(e){console.error('Odczyt kiosku:',e.message)}}});
    p.stdin.on('error',()=>{});p.on('error',()=>{bledy=9;stan={...stan,st:'blad',blad:'start'};if(ses===s)koniec()});p.on('exit',()=>{sprzataj();if(ses===s){clearTimeout(s.tim);clearTimeout(s.limit);ses=null}});
    pokaz(s,'start');
    s.limit=setTimeout(()=>{bledy++;stan={...stan,st:'blad',blad:'czas'};koniec()},4e4);
  }
  setInterval(()=>{
    if(!wlaczone()){if(ses)koniec();return}
    const k=otwarty();if(!k||k.t<=ostKiosk||Date.now()-k.t>45e3)return;ostKiosk=k.t;
    if(ses){const s=ses;s.tow=k.tow.map(n=>pelna(n,nazwy()));s.od=Date.now();s.pusto=0;if(s.tim){clearTimeout(s.tim);s.tim=setTimeout(prosba,1200,s)}return} // zakup odświeża listę w tym samym kiosku
    if(bledy<5)start(k);
  },700).unref();
  process.on('exit',()=>{ses?.p.kill();sprzataj()});
  return {get H(){return H},stan:()=>({...stan,wl:wlaczone(),czyta:!!ses}),odNowa(){bledy=0}};
}
