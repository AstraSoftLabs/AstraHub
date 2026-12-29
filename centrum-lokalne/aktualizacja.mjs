// Aktualizacja panelu z wydań na GitHubie: sprawdza i pobiera sama, instaluje dopiero po kliknięciu.
// Podmienia tylko pliki panelu. Folder dane/ i Electron zostają; gdy nowa wersja wymaga nowszego Electrona, trzeba pobrać instalator.
// Kopia robocza nie ma pliku wersja.json, więc nic nie sprawdza. Cofanie po nieudanym starcie: main.cjs w okno/resources/app.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';

const REPO='AstraSoftLabs/AstraHub',API=process.env.CENTRUM_AKT||'https://api.github.com/repos/'+REPO,STRONA=`https://github.com/${REPO}/releases/latest`;
const PLIK=/^(centrum-dowodzenia\.html|panel-narzedzi\.html|INSTRUKCJA\.txt|INSTRUCTIONS\.txt|LICENSE\.txt|centrum-lokalne\/[\w-]+(\.[\w-]+)*\.(js|mjs|cjs|json|ps1|jpg|ico))$/,MAX=20e6;
// do 2026.12.29.1 numerem była data; te wersje są starsze niż 1.0.0
export const nowsza=(a,b)=>{const cz=w=>{const l=String(w).split('.').map(Number);return l[0]>=2000?[0,...l]:l},x=cz(a),y=cz(b);for(let i=0;i<Math.max(x.length,y.length);i++){const r=(x[i]||0)-(y[i]||0);if(r)return r>0}return false};
// Pliki z paczki ZIP: {ścieżka bez głównego folderu: zawartość}. Nieznane nazwy pomija, uszkodzoną paczkę odrzuca.
export function rozpakuj(b){
  let e=b.length-22;while(e>=0&&b.readUInt32LE(e)!==0x06054b50)e--;if(e<0)throw Error('zip');
  const w={};let p=b.readUInt32LE(e+16),razem=0;
  for(let i=b.readUInt16LE(e+10);i>0;i--){
    if(b.readUInt32LE(p)!==0x02014b50)throw Error('zip');
    const met=b.readUInt16LE(p+10),crc=b.readUInt32LE(p+16),spak=b.readUInt32LE(p+20),pelny=b.readUInt32LE(p+24),nl=b.readUInt16LE(p+28),od=b.readUInt32LE(p+42),n=b.toString('utf8',p+46,p+46+nl).replace(/^[^/]+\//,'');
    p+=46+nl+b.readUInt16LE(p+30)+b.readUInt16LE(p+32);
    if(!PLIK.test(n))continue;if((razem+=pelny)>MAX)throw Error('zip');
    const s=od+30+b.readUInt16LE(od+26)+b.readUInt16LE(od+28),d=b.subarray(s,s+spak),t=met===8?zlib.inflateRawSync(d,{maxOutputLength:MAX}):met===0?Buffer.from(d):null;
    if(!t||t.length!==pelny||zlib.crc32(t)!==crc)throw Error('zip');w[n]=t;
  }
  return w;
}
// opis wydania: angielska część, a w <details> polska; pod linią --- jest instrukcja instalacji
export function opisy(s){
  const c=String(s||'').replace(/\r/g,'').split('\n---\n')[0],i=c.indexOf('<details>');if(i<0)return {pl:'',en:c.trim()};
  const a=c.slice(0,i).trim(),b=c.slice(c.indexOf('</summary>',i)+10).split('</details>')[0].trim();
  return {en:a,pl:b};
}

export function aktualizacje({KAT,DATA,okno,zajete=()=>false,gotowe=()=>{}}){
  const A=path.join(DATA,'aktualizacja'),F=path.join(A,'stan.json'),json=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch{return null}};
  const ta=json(path.join(KAT,'centrum-lokalne','wersja.json')),zap=s=>{fs.mkdirSync(A,{recursive:true});fs.writeFileSync(F+'.tmp',JSON.stringify(s));fs.renameSync(F+'.tmp',F)};
  // stopka ustawień: wersja i jej data; kopia robocza bierze numer z patchnotes, a datę z najnowszego pliku
  const wyd=()=>{const dz=w=>/^\d{4}\.\d+\.\d+/.test(w||'')?w.split('.').slice(0,3).map((x,i)=>i?x.padStart(2,'0'):x).join('-'):null;if(ta?.w)return {w:ta.w,d:ta.d||dz(ta.w)};
    try{const L=path.join(KAT,'centrum-lokalne'),w=/^## (\d+(?:\.\d+)+)\s*$/m.exec(fs.readFileSync(path.join(KAT,'paczka','PATCHNOTES.md'),'utf8'))?.[1]||null,m=new Date(Math.max(...fs.readdirSync(L).filter(f=>/\.(js|mjs|cjs|json)$/.test(f)).map(f=>fs.statSync(path.join(L,f)).mtimeMs)));
      return {w,d:[m.getFullYear(),m.getMonth()+1,m.getDate()].map(x=>String(x).padStart(2,'0')).join('-'),rob:true}}catch{return {w:null,d:null,rob:true}}};
  let st=ta?.w?'':'robocza',nowa=null,opis=null,pliki=null,kiedy=0,trwa=null;
  const zGita=async(u,o={})=>{const r=await fetch(u,{headers:{'user-agent':'Astra-Hub',accept:o.acc||'application/vnd.github+json'},signal:AbortSignal.timeout(o.ms||15e3)});if(!r.ok)throw Error('http '+r.status);return r};
  async function sprawdzaj(){
    const r=await(await zGita(API+'/releases/latest')).json(),v=String(r.tag_name||'').replace(/^v/,'');kiedy=Date.now();
    if(!/^\d+(\.\d+){1,4}$/.test(v))throw Error('wersja');
    if(!nowsza(v,ta.w)){st='aktualna';nowa=opis=pliki=null;return}
    if(v===nowa&&['gotowa','instalator','cofnieta','link'].includes(st))return;
    nowa=v;opis=opisy(r.body);pliki=null;
    if(!okno){st='link';return}
    const p=json(F);if(p?.st==='cofnieta'&&p.do===v){st='cofnieta';return}
    const a=(r.assets||[]).find(a=>a.name==='Astra-Hub.zip'),sum=/^sha256:([0-9a-f]{64})$/.exec(a?.digest||'')?.[1],url=String(a?.browser_download_url||'');
    if(!sum||!(a.size>0&&a.size<MAX)||!process.env.CENTRUM_AKT&&!url.startsWith(`https://github.com/${REPO}/releases/download/`))throw Error('plik');
    const b=Buffer.from(await(await zGita(url,{acc:'application/octet-stream',ms:12e4})).arrayBuffer());
    if(b.length!==a.size||crypto.createHash('sha256').update(b).digest('hex')!==sum)throw Error('suma');
    const w=rozpakuj(b),x=JSON.parse(String(w['centrum-lokalne/wersja.json']||'null'));
    if(x?.w!==v||!['serwer.mjs','okno.cjs','lokalne.js'].every(n=>w['centrum-lokalne/'+n])||!w['centrum-dowodzenia.html'])throw Error('zawartosc');
    if(x.okno!==ta.okno){st='instalator';return}
    pliki=w;st='gotowa';
  }
  const sprawdz=()=>{if(st==='robocza')return Promise.resolve();return trwa??=sprawdzaj().catch(e=>{console.log('Aktualizacja:',e.message);kiedy=Date.now();if(!pliki)st=nowa?'link':'blad'}).finally(()=>{trwa=null})};
  if(ta?.w){const t=setTimeout(sprawdz,+process.env.CENTRUM_AKT_START||2e4);t.unref();setInterval(sprawdz,6*36e5).unref()}
  function zainstaluj(){
    if(st!=='gotowa'||!pliki)return {error:'Nowa wersja nie jest jeszcze pobrana. Spróbuj za chwilę.'};
    if(zajete())return {error:'Trwa skok albo odczyt kiosku. Spróbuj, gdy się skończy.'};
    const zmiany=Object.keys(pliki).filter(n=>{try{return !fs.readFileSync(path.join(KAT,n)).equals(pliki[n])}catch{return true}}).sort((a,b)=>/wersja\.json$/.test(a)-/wersja\.json$/.test(b));
    const byly=zmiany.filter(n=>fs.existsSync(path.join(KAT,n))),K=path.join(A,'kopia'),s={st:'nowa',z:ta.w,do:nowa,kiedy:Date.now(),proby:0,pliki:byly,nowe:zmiany.filter(n=>!byly.includes(n)),opis};
    try{
      fs.rmSync(K,{recursive:true,force:true});for(const n of byly){fs.mkdirSync(path.dirname(path.join(K,n)),{recursive:true});fs.copyFileSync(path.join(KAT,n),path.join(K,n))}
      zap(s);
      for(const n of zmiany){const f=path.join(KAT,n);fs.writeFileSync(f+'.nowy',pliki[n]);fs.renameSync(f+'.nowy',f)}
    }catch(e){
      console.log('Aktualizacja:',e.message);
      try{for(const n of byly){fs.rmSync(path.join(KAT,n)+'.nowy',{force:true});if(fs.existsSync(path.join(K,n)))fs.copyFileSync(path.join(K,n),path.join(KAT,n))}for(const n of s.nowe){fs.rmSync(path.join(KAT,n),{force:true});fs.rmSync(path.join(KAT,n)+'.nowy',{force:true})}fs.rmSync(F,{force:true})}catch{}
      return {error:'Nie udało się podmienić plików. Została poprzednia wersja.'};
    }
    st='restart';setTimeout(gotowe,400);return {ok:true};
  }
  // po = wynik ostatniej instalacji, dopóki gracz go nie zobaczy
  const po=()=>{const p=json(F);return p?.st==='ok'&&p.do===ta?.w?{st:'ok',opis:p.opis}:p?.st==='cofnieta'&&!p.widziana&&p.do!==ta?.w?{st:'cofnieta',do:p.do}:null};
  // wynik zapisuje okno chwilę po starcie serwera, więc do tego czasu czytamy go ponownie
  let poW=po(),czeka=json(F)?.st==='nowa';
  const wynik=()=>{if(czeka&&json(F)?.st!=='nowa'){czeka=false;poW=po()}return poW};
  return {stan:()=>({st:trwa&&!nowa?'sprawdzam':st,ta:ta?.w||null,nowa,po:wynik()?.st||null}),szczegoly:()=>({st,ta:ta?.w||null,nowa,wyd:wyd(),opis:opis||wynik()?.opis||null,po:wynik()?.st||null,kiedy,strona:STRONA}),sprawdz,zainstaluj,
    widziane(){const p=json(F);if(wynik()&&p)zap({...p,st:p.st==='ok'?'widziana':p.st,widziana:true});poW=null}};
}
