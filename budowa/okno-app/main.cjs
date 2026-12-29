// Wczytuje okno panelu (centrum-lokalne/okno.cjs). Po aktualizacji pilnuje, czy nowa wersja działa, a gdy nie, przywraca poprzednie pliki.
// Ten plik zmienia tylko instalator, dlatego działa także wtedy, gdy zepsuta jest reszta.
const fs=require('node:fs'),path=require('node:path');
const KAT=path.join(__dirname,'..','..','..'),L=path.join(KAT,'centrum-lokalne'),A=path.join(process.env.CENTRUM_DANE||path.join(L,'dane'),'aktualizacja'),F=path.join(A,'stan.json');
const stan=()=>{try{return JSON.parse(fs.readFileSync(F,'utf8'))}catch{return null}},zapisz=s=>fs.writeFileSync(F,JSON.stringify(s));
const nasz=n=>/^(centrum-lokalne\/)?[\w-]+(\.[\w-]+)+$/.test(n);
function cofnij(s){
  for(const n of (s.pliki||[]).filter(nasz))fs.copyFileSync(path.join(A,'kopia',n),path.join(KAT,n));
  for(const n of (s.nowe||[]).filter(nasz))fs.rmSync(path.join(KAT,n),{force:true});
  zapisz({...s,st:'cofnieta'});
}
const s=stan();
// st „nowa” zmienia na „ok” dopiero okno.cjs, gdy panel się wyświetli
if(s?.st==='nowa')try{if(s.zle||s.proby>=3)cofnij(s);else zapisz({...s,proby:(s.proby||0)+1})}catch(e){console.error(e)}
try{require(path.join(L,'okno.cjs'))}
catch(e){
  const n=stan();if(n?.st!=='nowa')throw e;
  cofnij(n);const {app}=require('electron');app.relaunch();app.exit(0);
}
