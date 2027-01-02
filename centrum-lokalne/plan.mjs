// Handel 2.0: oferty zasobów i własna trasa z wieloma zakupami i sprzedażami.
// Trasa: {n, od, p:[{t, op:[{k:'k'|'s', c, q, zr, cena}]}]}; q puste = tyle, ile się da; od = kiedy gracz zaczął; zr = odhaczone ręcznie.
import {skrzynie,oplataLad,czasLad,lot,ROZLADUNEK} from './trasy.mjs';
const nrm=x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,''),DOBA=864e5;

// transakcje gracza z dziennika: co, ile, gdzie i za ile za SCU (bez opłaty)
// Starsze wpisy mają bramę bez układu, dlatego jej nazwa wskazuje oba końce, a rozstrzyga ustal()
export function transakcje(db,T,C,wszystkie=false){
  const st={},to={};for(const t of Object.values(T))for(const n of [t.n,...t.nazwy])for(const k of new Set([n,n.replace(/ Gateway \(\w+\)$/,' Gateway')]))(st[nrm(k)]??=new Set()).add(t.id);for(const i in C)to[nrm(C[i].n)]=+i;
  const w=[];
  for(const e of Object.values(db)){
    const m=e?.k==='trade'&&String(e.x).match(/^(Kupno|Sprzedaż) ([\d\s]+) SCU (.+?), ([^,(]+?(?: \((?:Stanton|Pyro|Nyx)\))?)(?: \(w tym opłata ([\d\s]+)\))?$/);if(!m)continue;
    const l=x=>+String(x||0).replace(/\s/g,''),q=l(m[2]),c=to[nrm(m[3])],t=st[nrm(m[4])];if(!q||!wszystkie&&(!c||!t))continue;
    const kup=m[1]==='Kupno',op=l(m[5]);w.push({kup,q,c,n:C[c]?.n||m[3],m:m[4],t:[...t||[]],at:e.t,st:e.st||null,op,kw:Math.abs(e.v),cena:(Math.abs(e.v)+(kup?-op:op))/q});
  }
  return w.sort((a,b)=>a.at-b.at);
}
// W mieście z kilkoma terminalami liczy się ten, który ma ofertę na ten towar
export const ustal=(tr,P)=>{const o=new Set(P.map(p=>`${p.k?'k':'s'}-${p.t}-${p.c}`));return tr.map(e=>{const t=e.t.length>1?e.t.filter(t=>o.has(`${e.kup?'k':'s'}-${t}-${e.c}`)):e.t;return t.length?{...e,t}:e})};
// Własne transakcje w jednym miejscu: zakupy z tej samej godziny to jedna wizyta
function wizyty(l){const w=[];for(const e of l){let v=w.at(-1);if(!v||e.at-v.at>36e5)w.push(v={q:0,kw:0});v.q+=e.q;v.kw+=e.cena*e.q;v.at=e.at}return w.map(v=>({...v,cena:v.kw/v.q}))}
// Oferty z UEX i SC Trade Tools uzupełnione o transakcje gracza. Cena to średnia ze zgłoszenia i z wizyt gracza z ostatnich 7 dni:
// na jego 8 powtórnych sprzedażach (23–24.12.2026) samo zgłoszenie myliło się średnio o 6,4%, a taka średnia o 3,2%.
// odc: własne odczyty zapasu z kiosku. Nowszy od zgłoszenia zastępuje zapas na stanie.
export function oferty(P,tr,odc={}){
  const m={},kl=(k,t,c)=>`${k?'k':'s'}-${t}-${c}`;for(const e of tr)if(e.t.length===1)(m[kl(e.kup,e.t[0],e.c)]??=[]).push(e);
  const dodaj=(o,l)=>{if(!l)return o;
    const w=wizyty(l),q=w.reduce((a,v)=>a+v.q,0),sw=w.filter(v=>Date.now()-v.at<7*DOBA);
    o.ja={n:w.length,q,cena:w.reduce((a,v)=>a+v.kw,0)/q,max:Math.max(...w.map(v=>v.q)),at:w.at(-1).at};
    if(sw.length){const c=[...(o.zgl!=null?[o.zgl]:[]),...sw.map(v=>v.cena)];o.cena=Math.round(c.reduce((a,b)=>a+b,0)/c.length*100)/100;o.cAt=Math.max(o.cAt,o.ja.at);o.moja=true;o.jaC=sw.reduce((a,v)=>a+v.cena,0)/sw.length;o.jaN=sw.length}
    if(o.ile!=null)for(const e of l)if(e.at>o.at+(o.odc?.teraz?1500:0)&& // zakup trafia do dziennika chwilę po zmianie listy w kiosku
      Date.now()-e.at<DOBA)o.ile=Math.max(0,o.ile-e.q);
    return o};
  const w=P.map(p=>{
    const o={t:p.t,c:p.c,kup:!!p.k,zgl:p.k||p.s,cena:p.k||p.s,at:p.at,cAt:p.at,zAt:p.at,ile:p.k?p.z:p.p>0?Math.max(0,p.p-p.m):null,r:p.r,zr:p.zr||null},k=kl(o.kup,p.t,p.c);
    if(!p.k&&p.ss>=7&&o.ile==null)o.ile=0;
    const od=o.kup?odc[p.t+'-'+p.c]:null,on=od?.at(-1);if(on){o.odc={q:on[1],at:on[2],h:od.slice(-120).map(([a,q,b])=>[a,q,b])};if(on[2]>o.at){o.ile=on[1];o.at=on[2];o.odc.teraz=true}}
    const l=m[k];delete m[k];return dodaj(o,l);
  });
  // miejsca, które gracz zna, a których nie ma w zgłoszeniach
  for(const l of Object.values(m)){const e=l.at(-1);w.push(dodaj({t:e.t[0],c:e.c,kup:e.kup,zgl:null,cena:e.cena,at:e.at,cAt:e.at,ile:null,r:null,zr:'ja'},l))}
  return w;
}
// Wynik gracza na każdym zasobie: średnie ceny i zysk ze sprzedanego towaru po średnim koszcie, z opłatami
export function mojeZasoby(tr){
  const w={};
  for(const e of tr){
    const x=w[e.c]??={kq:0,kkw:0,sq:0,skw:0,zysk:0,zq:0,zap:0,koszt:0,at:0};x.at=e.at;x[e.kup?'kAt':'sAt']=e.at;
    if(e.kup){x.kq+=e.q;x.kkw+=e.cena*e.q;x.zap+=e.q;x.koszt+=e.cena*e.q+e.op}
    else{x.sq+=e.q;x.skw+=e.cena*e.q;const q=Math.min(e.q,x.zap);if(q){const k=x.koszt*q/x.zap;x.zysk+=(e.cena*e.q-e.op)*q/e.q-k;x.zq+=q;x.zap-=q;x.koszt-=k}}
  }
  return Object.fromEntries(Object.entries(w).map(([c,x])=>[c,{k:x.kq?x.kkw/x.kq:null,s:x.sq?x.skw/x.sq:null,kq:x.kq,sq:x.sq,zysk:x.zq?x.zysk:null,zq:x.zq,at:x.at,kAt:x.kAt||null,sAt:x.sAt||null}]));
}
// Wszystkie transakcje do zakładki Statystyki, także z nieznanych stacji. straty: towar ze zniszczonych statków i jego koszt (usunięty ręcznie się nie liczy, bo mógł trafić do magazynu). Przy sprzedaży: z = zysk, zq = ilość ze znanym kosztem, k = ten koszt.
export function historia(db,{T={},C={},P=[]}={}){
  const mag={},straty=[],zn=utracone(db).filter(z=>!z.r),znik=t=>{while(zn.length&&zn[0].t<t){const z=zn.shift();for(const {n,q} of z.co||[]){const x=mag[n];if(x?.q){const u=Math.min(q,x.q),k=x.k*u/x.q;x.k-=k;x.q-=u;straty.push({n,q:u,k,at:z.t,st:z.st})}}}};
  const tr=ustal(transakcje(db,T,C,true),P).map(({kup,q,n,m,t,at,op,cena,st})=>{
    znik(at);
    const x=mag[n]??={q:0,k:0},e={kup,q,n,m:t.length===1?T[t[0]].n:m,at,op,cena,z:0,zq:0,k:0,...(st?{st}:{})};
    if(kup){x.q+=q;x.k+=cena*q+op}else if(x.q){e.zq=Math.min(q,x.q);e.k=x.k*e.zq/x.q;e.z=(cena*q-op)*e.zq/q-e.k;x.q-=e.zq;x.k-=e.k}
    return e});
  znik(Infinity);
  return {tr,straty,mag:Object.fromEntries(Object.entries(mag).filter(([,x])=>x.q>0).map(([n,x])=>[n,x.q]))};
}
// Wynik każdego statku: zysk ze sprzedaży, sprzedane SCU i kursy (sprzedaże na jednej stacji w ciągu godziny to jeden kurs). bez = transakcje bez zapisanego statku.
export function wynikiStatkow(tr,straty=[]){
  const w={};let bez=0;
  for(const e of tr){
    if(!e.st){bez++;continue}if(e.st==='?')continue; // „?” = gracz sprawdził i nie wie
    const x=w[e.st]??={zysk:0,zq:0,scu:0,kursy:0,od:e.at,p:null};if(e.kup)continue;
    if(!x.p||x.p.m!==e.m||e.at-x.p.at>36e5)x.kursy++;x.p=e;x.scu+=e.q;x.zysk+=e.z;x.zq+=e.zq;
  }
  for(const s of straty)if(w[s.st])w[s.st].zysk-=s.k;
  for(const k in w)delete w[k].p;
  return {w,bez};
}
// Którym statkiem gracz robił transakcję o czasie t. widziane: {id: kiedy ostatnio użyty}. Świeża należy do ostatnio używanego,
// a starsza tylko wtedy, gdy w grę wchodzi jeden statek, bo późniejsze przesiadki zacierają ślad.
export function statekWtedy(widziane,t,teraz){
  const l=Object.entries(widziane).filter(([,x])=>x>t-216e5).sort((a,b)=>b[1]-a[1]);
  return l.length&&(teraz-t<9e5||l.length===1)?l[0][0]:null;
}
// Ślad w logu gry dla transakcji o czasie t: czym gracz przyleciał i czym potem odleciał. loty: [{t,id,od}] od najstarszego.
// Log czasem gubi przylot, więc przed to ostatni ślad lotu, także sam wylot (od). Kupiony towar odlatuje następnym lotem, a sprzedany przyleciał poprzednim, więc od tego zależy podpowiedź.
export function sladStatku(loty,t,kup){
  const przed=loty.findLast(x=>x.t<=t&&t-x.t<216e5)||null,po=loty.find(x=>x.od&&x.t>=t&&x.t-t<216e5)||null;
  return {przed,po,pod:(kup?po||przed:przed||po)?.id||null};
}
// Co jest teraz na statku. Towar, stacja i koszt pochodzą z transakcji (sprzedaż zdejmuje najstarszy zakup),
// a ilości sprawdza ostatnia lista skrzyń z kiosku: gra zapisuje w logu ich liczbę, ale bez nazwy towaru.
// Wpis: {n, c, t, m, q, kw, op, at, nie?}; t i m puste = nie wiadomo, gdzie kupione; n puste = nieznany towar; nie = kiosk go nie pokazał.
// stat = statek z trasy: ładownie liczą się wtedy osobno (s: {id: {l, ile, kiedy}}), a l, ile i kiedy dotyczą tego statku. Towar z transakcji bez znanego
// statku trafia do niego z oznaczeniem bs. Sprzedaż zdejmuje towar najpierw ze swojego statku, a gdy tam go brak, z reszty (mógł zostać przeładowany).
// Zniszczony statek zabiera towar, który na nim był. Wpis w dzienniku zostaje na stałe, bo gra kasuje stare logi. zn: [{t,st}] z logu gry.
// state/straty pamięta, co już sprawdzone, więc strata cofnięta przez gracza nie wraca.
export const utracone=db=>Object.values(db).filter(e=>e?.k==='strata'&&e.st).sort((a,b)=>a.t-b.t);
export function straty(db,dane,zn,towar=()=>null){
  const byl=db['state/straty']?.t||0,nowe=zn.filter(z=>z.t>byl).sort((a,b)=>a.t-b.t);if(!nowe.length)return null;
  const out={...db,'state/straty':{t:nowe.at(-1).t}};
  for(const z of nowe){
    const przed=Object.fromEntries(Object.entries(out).filter(([k,e])=>k.startsWith('log/')&&e?.t<=z.t)),co={};
    for(const x of cargo(przed,dane,null,null,z.st).s[z.st].l)if(!x.bs)co[x.n]=(co[x.n]||0)+x.q;
    const l=Object.entries(co).map(([n,q])=>({n,q:Math.round(q*100)/100}));if(!l.length)continue;
    const S=out['state/main']||{},id=z.t.toString(36)+'x',prev={route:S.route??null,step:S.step??0,hold:S.hold??0,lapStart:S.lapStart??null,lapPL:S.lapPL??0};
    out['log/'+id]={id,t:z.t,k:'strata',x:`Statek zniszczony, przepadło: ${l.map(x=>`${Math.round(x.q)} SCU ${x.n}`).join(', ')}`,v:0,b:S.bal??null,st:z.st,co:l,prev,auto:true};
    bezLadunku(out,l,towar,c=>transakcje(db,dane.T||{},dane.C||{},true).some(e=>e.at>z.t&&nrm(e.n)===nrm(c)));
  }
  return out;
}
// okrążenie czekające na sprzedaż tego towaru wraca do zakupu, chyba że gracz handlował nim już po stracie
function bezLadunku(out,l,towar,pozniej=()=>false){
  const S=out['state/main']||{},c=S.hold>0&&S.step%2?towar(out,S):null,q=c?l.reduce((a,x)=>a+(nrm(x.n)===nrm(c)?x.q:0),0):0;
  if(q&&!pozniej(c)){const h=Math.max(0,S.hold-q);out['state/main']={...S,hold:h,step:h?S.step:S.step-1}}
}
// Towar zdjęty z ładowni bez sprzedaży. l = pozycje z cargo() statku st; r: 'x' jedna pozycja, 'reset' wszystkie, 'kiosk' te, których kiosk nie pokazał.
export function usunTowar(db,st,l,r,t,towar=()=>null){
  if(!l.length)return null;
  const S=db['state/main']||{},id=t.toString(36)+'u'+Math.random().toString(36).slice(2,5),prev={route:S.route??null,step:S.step??0,hold:S.hold??0,lapStart:S.lapStart??null,lapPL:S.lapPL??0};
  const out={...db,['log/'+id]:{id,t,k:'strata',r,x:`Usunięte z cargo: ${l.map(x=>`${Math.round(x.q)} SCU ${x.n||'?'}`).join(', ')}`,v:0,b:S.bal??null,st,co:l.map(x=>({n:x.n??null,m:x.m??null,t:x.t??null,q:Math.round(x.q*100)/100,...(x.bs?{bs:1}:{}),...(x.nie?{nie:1}:{})})),prev,auto:true}};
  bezLadunku(out,l,towar);return out;
}
// Cofa zdjęcie towaru; okrążenie wraca do sprzedaży, jeśli od tego czasu nic się w nim nie zmieniło.
export function przywrocTowar(db,id){
  const e=db['log/'+id];if(e?.k!=='strata')return null;
  const out={...db},S=db['state/main']||{},p=e.prev||{};delete out['log/'+id];
  if(p.hold>(S.hold||0)&&p.route===S.route&&!(S.step%2))out['state/main']={...S,hold:p.hold,step:p.step};return out;
}
// Porównuje ładownię statku st z ostatnią listą skrzyń z kiosku. Lista jest pewniejsza od tego, co gracz usunął ręcznie przed chwilą, więc takie wpisy cofa;
// pozycje, których kiosk nie pokazał, usuwa, o ile wie, co jest w zamian. Bez aktualnej listy niczego nie zmienia.
export function zKiosku(db,dane,skrz,st,stat,t,towar){
  if(!skrz||(skrz.st?skrz.st!==st:st!==stat))return {db,kiedy:null};
  let n=db;const cof=[];for(const e of utracone(db))if((e.r==='x'||e.r==='reset')&&e.st===st&&e.t>skrz.t&&e.co.some(x=>!x.nie)){n=przywrocTowar(n,e.id);cof.push(...e.co)}
  const k=cargo(n,dane,skrz,null,stat).s[st];if(!k?.kiedy)return {db,kiedy:null};
  const nz=k.l.filter(x=>!x.n).reduce((a,x)=>a+x.q,0),nie=nz?[]:k.l.filter(x=>x.nie);
  const wroc=k.l.some(x=>!x.nie&&cof.some(c=>(c.n??null)===(x.n??null)))?1:0;
  return {db:usunTowar(n,st,nie,'kiosk',t,towar)||n,kiedy:k.kiedy,wroc,zdjete:nie.map(x=>({n:x.n,q:x.q})),nz};
}
export function cargo(db,{T={},C={},P=[]}={},skrz=null,bez=null,stat=null){
  const L=[],naSt=e=>stat&&e.st&&e.st!=='?'?e.st:'',osobno={},tr=ustal(transakcje(db,T,C,true),P);let ost=0;
  const zdejmij=(n,q,k=[],L2=L)=>{const w=x=>{const i=k.indexOf(x.st);return i<0?9:i};for(const x of [...L2].sort((a,b)=>w(a)-w(b))){if(x.n!==n||!(q>0)||!(x.q>0))continue;const d=Math.min(q,x.q),r=1-d/x.q;x.q-=d;x.kw*=r;x.op*=r;q-=d}};
  const zn=stat?utracone(db):[],ta=(x,c)=>x.n===c.n&&(x.m===c.m||x.t!=null&&x.t===c.t)&&(x.st==='')===!!c.bs;
  const znik=t=>{while(zn.length&&zn[0].t<t){const z=zn.shift();for(const x of L)if(z.r?(x.st===z.st||x.st==='')&&z.co.some(c=>ta(x,c)):x.st===z.st)x.q=0}};
  // ręczne usunięcie jest nowsze od listy z kiosku, więc z niej też znika; taka lista niczego już nie potwierdza
  let edyt=false;if(stat&&skrz)for(const z of utracone(db).filter(z=>z.r&&z.t>skrz.t&&z.st===(skrz.st||stat))){
    if(z.r==='reset'){skrz=null;break}
    for(const c of z.co)if(!c.nie){edyt=true;const q=[...skrz.q];let i=q.findIndex(g=>Math.abs(g-c.q)<.01);if(i<0)i=q.findIndex(g=>g>c.q);if(i>=0){q[i]-=c.q;if(q[i]<.01)q.splice(i,1)}skrz={...skrz,q}}
  }
  for(const e of tr){
    znik(e.at);const st=naSt(e);ost=e.at;osobno[st]=e.at;if(bez?.has(e.at+'-'+e.n+'-'+e.q))continue;
    if(!e.kup){zdejmij(e.n,e.q,[st,'',stat]);continue}
    const t=e.t[0]??null,m=t!=null?T[t].n:/nieznana$/.test(e.m)?null:e.m,x=L.find(x=>x.q>0&&x.n===e.n&&x.m===m&&x.st===st);
    if(x){x.q+=e.q;x.kw+=e.cena*e.q;x.op+=e.op;x.at=e.at}else L.push({n:e.n,c:e.c??null,t,m,q:e.q,kw:e.cena*e.q,op:e.op,at:e.at,st});
  }
  znik(Infinity);
  const czysc=l=>l.map(({st,...x})=>st===''&&stat?{...x,bs:1}:x),wynik=(l,kiedy)=>({l:czysc(l),ile:l.reduce((a,x)=>a+(x.nie?0:x.q),0),kiedy});
  const zywe=L.filter(x=>x.q>1e-6);if(!stat)return wynik(...sprawdz(zywe,ost,skrz,''));
  const gr={[stat]:[]};for(const x of zywe)(gr[x.st||stat]??=[]).push(x);
  // lista z kiosku dotyczy jednego statku; gdy log go nie podał, pasuje tylko wtedy, gdy towar jest na jednym
  const pelne=Object.keys(gr).filter(k=>gr[k].length),lista=skrz?.st||(pelne.length>1?null:pelne[0]||stat),s={};if(skrz&&lista)gr[lista]??=[];
  for(const k in gr){const [l,kiedy]=sprawdz(gr[k],Math.max(osobno[k]||0,k===stat&&osobno['']||0),k===lista?skrz:null,k);s[k]=wynik(l,edyt&&k===lista?null:kiedy)}
  return {...s[stat],st:stat,s};
  function sprawdz(l,ost,skrz,st){
  // towar bez znanego statku nie psuje potwierdzenia: gdy lista ma tyle pozycji, co towar na pewno z tego statku, tamtego na nim nie ma
  const bs=stat&&skrz?.n>1?l.filter(x=>x.st===''):[];if(bs.length){
    const pew=l.filter(x=>x.st!==''),ile=l=>new Set(l.map(x=>x.n)).size;
    if(pew.length&&ile(pew)===skrz.q.length&&ile(l)!==ile(pew)){const [a,k]=sprawdz(pew,ost,skrz,st);if(k)return [[...a,...bs.map(x=>({...x,nie:true}))],k]}
  }
  let kiedy=null;if(skrz&&skrz.t>=ost-15e3){
    const S={},G=[...skrz.q];for(const x of l)S[x.n]=(S[x.n]||0)+x.q;
    for(const n in S){const i=G.findIndex(g=>Math.abs(g-S[n])<.01);if(i>=0){G.splice(i,1);delete S[n]}}
    const N=Object.keys(S);
    if(!N.length&&!G.length)kiedy=skrz.t;
    else if(skrz.n>1){
      kiedy=skrz.t;const obcy=(n,c,q)=>l.push({n,c,t:null,m:null,q,kw:null,op:0,at:skrz.t,st});
      if(N.length===1&&G.length===1){const n=N[0],r=G[0]-S[n];if(r>0)obcy(n,l.find(x=>x.n===n).c,r);else zdejmij(n,-r,[],l)}
      else{for(const x of l)if(x.n in S)x.nie=true;for(const g of G)obcy(null,null,g)}
      l=l.filter(x=>x.q>1e-6);
    }
  }
  return [l,kiedy];
  }
}
// Wstawia cargo do trasy jako zakupy już zrobione (cg). Ponowne wywołanie odświeża poprzedni wpis, a nie dodaje drugi.
export function zCargo(plan,db,dane,skrz,stat=null,cap=0){
  const p=structuredClone(plan);
  p.p=p.p.map(s=>({s,op:s.op.flatMap(o=>!o.cg?[o]:o.cg.plan?[{k:'k',c:o.c,q:o.cg.q||null}]:[])})).filter(x=>x.op.length).map(({s,op})=>({...s,op}));
  // to, co trasa sama już policzyła z dziennika, nie może wejść drugi raz
  const {w,uz,ost}=faktyczne(p,ustal(transakcje(db,dane.T,dane.C),dane.P)),l=cargo(db,dane,skrz,uz,stat).l.filter(x=>!x.nie),wpis=(x,cg)=>({k:'k',c:x.c||0,q:Math.round(x.q*100)/100,zr:1,cena:x.kw==null?0:x.kw/x.q,op:x.op||0,cg,...(x.c?{}:{n:x.n||''}),...(x.kw==null?{bk:1}:{}),...(x.t==null&&x.m?{m:x.m}:{})});
  const nowe=[],obce=[];
  for(const x of l){
    if(x.t==null||!x.c){obce.push(wpis(x,{}));continue}
    // zaplanowany zakup tego towaru na tej stacji staje się zrobiony, chyba że wcześniej trasa go sprzedaje (wtedy to następny kurs)
    let i=-1,j=-1;for(let a=0;a<p.p.length&&i<0;a++){
      const b=p.p[a].t===x.t?p.p[a].op.findIndex((o,k)=>o.k==='k'&&o.c===x.c&&!o.cg&&!w[a+'-'+k]):-1;if(b>=0){i=a;j=b}
      else if(p.p[a].op.some(o=>o.k==='s'&&o.c===x.c&&!o.zr))break;
    }
    if(i>=0){
      const o=p.p[i].op[j];p.p[i].op[j]=wpis(x,{plan:1,q:o.zr?null:o.q||null});continue} // zostaje tam, gdzie gracz go zaplanował
    const s=nowe.find(s=>s.t===x.t);s?s.op.push(wpis(x,{})):nowe.push({t:x.t,op:[wpis(x,{})]});
  }
  // Pełna ładownia kupiona w środku trasy: gracz wszedł w pętlę w tym miejscu, więc wcześniejsze przystanki nie mają już sensu w tym kursie (cg.tu).
  // Nie dotyczy to trasy, która wcześniej ma sprzedać coś, co jest na statku.
  if(cap&&l.reduce((a,x)=>a+x.q,0)>=cap*.9&&!nowe.length&&!obce.length){
    const i=p.p.findLastIndex(s=>s.op.some(o=>o.cg)),przed=p.p.slice(0,Math.max(0,i)).flatMap((s,a)=>s.op.filter((o,k)=>!o.zr&&!w[a+'-'+k]));
    if(przed.length&&!przed.some(o=>o.k==='s'&&l.some(x=>x.c===o.c)))p.p[i].op.find(o=>o.cg).cg.tu=1;
  }
  const s0=p.p[0],do0=s0&&nowe.findIndex(s=>s.t===s0.t);if(s0&&do0>=0)s0.op.unshift(...nowe.splice(do0,1)[0].op);
  p.p.unshift(...(obce.length?[{t:0,op:obce}]:[]),...nowe);
  return p;
}
// Przypisuje prawdziwe transakcje do kroków, po kolei przystankami. Zwraca mapę 'przystanek-krok' → {q, kw, op}, ostatni ruszony przystanek i użyte transakcje.
const klE=e=>e.at+'-'+e.n+'-'+e.q;
// Pętla: po ostatnim przystanku zaczyna się następny kurs. Bez wyboru gracza jest nią trasa, która wraca tam, gdzie się zaczęła.
export const jestPetla=p=>{const s=(p?.p||[]).filter(x=>x.t);return p?.petla!=null?!!p.petla&&s.length>1:s.length>2&&s[0].t===s.at(-1).t};
const wejscie=plan=>plan.p.findLastIndex(s=>s.op.some(o=>o.cg?.tu));
export function faktyczne(plan,tr){
  const w={},uz=new Set();let ost=wejscie(plan);if(!plan.od)return {w,ost,uz};
  // Pętla: sprzedaż zalicza się tylko do towaru z tego samego kursu, żeby kolejne kursy ani resztki z poprzedniego nie wchodziły na jeden krok.
  // W pierwszym kursie gracz może sprzedać coś, co miał już przed startem.
  const mam={},zna=new Set();if(jestPetla(plan))for(const s of plan.p)for(const o of s.op)if(o.k==='k'){zna.add(o.c);if(o.zr)mam[o.c]=(mam[o.c]||0)+(o.q||0)}
  for(const e of tr){
    if(e.at<plan.od||plan.bez?.includes(klE(e))||!e.kup&&zna.has(e.c)&&(plan.kurs?!(mam[e.c]>0):mam[e.c]<=0))continue;
    for(let i=Math.max(0,ost);i<plan.p.length;i++){
      const j=e.t.includes(plan.p[i].t)?plan.p[i].op.findIndex(o=>!o.cg&&(o.k==='k')===e.kup&&o.c===e.c):-1;if(j<0)continue;
      const f=w[i+'-'+j]??={q:0,kw:0,op:0,at:e.at};if(zna.has(e.c))mam[e.c]=(mam[e.c]||0)+(e.kup?e.q:-e.q);f.q+=e.q;f.kw+=e.cena*e.q;f.op+=e.op;ost=i;uz.add(klE(e));break;
    }
  }
  return {w,ost,uz};
}
// Następny kurs pętli, gdy obecny jest skończony i statek pusty, albo gdy gracz już kupił towar na nowy kurs. null = jeszcze nie.
export function nastepnyKurs(plan,ctx,sila=false,teraz=Date.now()){
  if(!plan?.od||!jestPetla(plan))return null;
  const r=policzPlan(plan,ctx);if(!r.koniec||!r.ruszone)return null;
  const {w,uz}=faktyczne(plan,ctx.tr),uzyte=ctx.tr.filter(e=>uz.has(klE(e))),kon=plan.p.length-1,ostT=uzyte.at(-1)?.at??plan.od;
  const od0=Math.min(...plan.p[kon].op.map((o,j)=>w[kon+'-'+j]?.at??ostT));
  const start=ctx.tr.find(e=>e.kup&&e.at>=od0&&!uz.has(klE(e))&&!plan.bez?.includes(klE(e))&&plan.p.some(s=>e.t.includes(s.t)&&s.op.some(o=>o.k==='k'&&o.c===e.c)));
  if(r.reszta.some(x=>x.q>=1)&&!start&&!sila)return null;
  const od=start?start.at:uzyte.length?ostT+1:teraz,bez=uzyte.filter(e=>e.at>=od).map(klE);
  const p=plan.p.filter(s=>s.t).map(s=>({t:s.t,op:s.op.filter((o,j)=>!o.cg||s.op.findIndex(x=>x.k==='k'&&x.c===o.c)===j).map(({k,c,q,zr,cg})=>({k,c,q:cg?cg.q||null:zr?null:q||null}))}));
  const {bez:_,...reszta}=plan;return {...reszta,p,od,kurs:(plan.kurs||1)+1,razem:Math.round((plan.razem||0)+r.zysk),...(bez.length?{bez}:{})};
}
// Własne przeloty: od ostatniej transakcji na jednej stacji do pierwszej na następnej, więc z załadunkiem przed startem.
// Kierunek bez znaczenia. Dłuższe niż godzina to raczej przerwa w grze. tr musi mieć też transakcje z nieznanych stacji (puste t).
export function przeloty(tr){
  const w={};
  tr.forEach((e,i)=>{const a=tr[i-1];if(!a||a.t.length!==1||e.t.length!==1||a.t[0]===e.t[0]||e.at-a.at>36e5)return;
    const x=w[[a.t[0],e.t[0]].sort((p,q)=>p-q).join('-')]??={s:0,n:0};x.s+=(e.at-a.at)/1e3;x.n++});
  return Object.fromEntries(Object.entries(w).map(([k,x])=>[k,{sek:x.s/x.n,n:x.n}]));
}
// Średni czas trasy: odcinki, które gracz już latał, z jego średniej, reszta z szacunku lotu i załadunku. wl z z = ile odcinków z własnych przelotów.
function czasTrasy(p,prz){
  let sek=0,wl=0,z=0;const brak=[];
  p.forEach((s,i)=>{
    const l=s.op.filter(o=>o.q&&o.stan!=='zrobione').map(o=>s.auto?o.lad||0:null),nast=p[i+1],ost=nast?l.pop()??(s.op.some(o=>o.q&&!s.auto)?null:0):0;
    if(l.includes(null))brak.push({k:'reczny',a:s.n});else sek+=l.reduce((a,b)=>a+b,0);
    if(!nast||s.t===0)return;
    if(nast.t===s.t){if(ost==null)brak.push({k:'reczny',a:s.n});else sek+=ost;return}
    z++;const ja=prz[[s.t,nast.t].sort((a,b)=>a-b).join('-')];
    if(ja){sek+=ja.sek;wl++}else if(nast.lot==null||nast.sys!==s.sys)brak.push({k:'lot',a:s.n,b:nast.n});else if(ost==null)brak.push({k:'reczny',a:s.n});else sek+=nast.lot+ost;
  });
  return {sek:brak.length||!sek?null:sek,wl,z,brak};
}
// Trasa liczy się sama z siebie: zaczyna z pustą ładownią, a ilości wynikają tylko z jej kroków (zaplanowanych, zrobionych i wpisanych z cargo).
// Zakup bez podanej ilości to całe wolne miejsce, sprzedaż bez podanej ilości to cały ten towar z pokładu. Zapas i skup ze zgłoszeń są tylko informacją.
export function policzPlan(plan,{T,C,O,dyst,wzor,statek,budzet,tr=[],prz={},cargo=[]}){
  const of=new Map(O.map(o=>[`${o.kup?'k':'s'}-${o.t}-${o.c}`,o])),cap=statek.cap,{w:fakt,ost}=faktyczne(plan,tr),wej=wejscie(plan);
  const klT=o=>o.c||'?'+(o.n||''),pok=new Map(),suma=()=>[...pok.values()].reduce((a,x)=>a+x.q,0); // towar → {q, koszt}
  // towar, który jest na statku, a nie ma go w zrobionych krokach: tylko do podpowiedzi, niczego nie zmienia w obliczeniach
  const obce=new Map();for(const x of cargo)if(x.q>0&&!x.nie)obce.set(klT(x),(obce.get(klT(x))||0)+x.q);
  plan.p.forEach((p,i)=>p.op.forEach((o,j)=>{const f=fakt[i+'-'+j],k=klT(o);if((f||o.zr)&&obce.has(k))obce.set(k,obce.get(k)-(o.k==='k'?1:-1)*(f?f.q:o.q||0))}));
  for(const [k,q] of obce)if(q<1)obce.delete(k);
  const obceN=Math.ceil([...obce.values()].reduce((a,q)=>a+q,0));
  // towar z cargo wpisany przy dalszym przystanku też już zajmuje miejsce
  let dalej=plan.p.reduce((a,s)=>a+s.op.reduce((b,o)=>b+(o.cg&&o.zr?o.q||0:0),0),0);const zajete=()=>suma()+Math.ceil(dalej);
  const kroki=plan.p.flatMap((p,i)=>p.op.map((o,j)=>({...o,i,j,t:p.t})));
  let kasa=budzet,min=budzet,zysk=0,sek=0,droga=0,znany=true,sprz=0,kupione=0,ruszone=false,teraz=null;
  const wyn=plan.p.map((p,i)=>{
    const t=T[p.t]||(p.t===0?{n:'',pl:'',auto:true}:null),pop=i&&plan.p[i-1].t?plan.p[i-1].t:null,d=pop==null?0:pop===p.t?0:dyst(pop,p.t),L=!d?(d===0?0:null):lot(d,wzor,statek.qs),uw=[];
    if(!t)return {t:p.t,n:'Nieznane miejsce',op:[],uw:['Tego miejsca nie ma już w danych.'],lad:[],suma:suma()};
    const obcy=pop!=null&&T[pop]&&T[pop].sys!==t.sys;if(obcy)uw.push(`To inny układ (${t.sys}). Czasu przelotu przez punkt skokowy nie liczę.`);
    if(p.t===0||i<=wej);else if(L==null||obcy)znany=false;else sek+=L;if(i>wej)droga+=d||0;
    if(!t.auto&&p.op.length)uw.push('Ręczny załadunek i rozładunek. Jego czasu nie liczę.');
    const op=p.op.map((o,j)=>{
      const f=fakt[i+'-'+j],kup=o.k==='k',x=of.get(`${o.k}-${p.t}-${o.c}`),m=pok.get(klT(o))||{q:0,koszt:0},n=C[o.c]?.n||o.n||(o.cg?'':'?'),r={k:o.k,c:o.c,n,q:0,chce:o.q||null,cena:x?.cena??null,cAt:x?.cAt??null,ile:x?.ile??null,at:x?.at??null,moja:!!x?.moja,jaAt:x?.ja?.at??null,jaC:x?.jaC??null,jaN:x?.jaN??0,zgl:x?.zgl??null,zAt:x?.zAt??null,uw:[],op:0};
      const mn=Math.min(...(x?.r?.length?x.r:[1])),rozm=x?.r?.length?x.r:[1];
      const zapisz=(q,kw,oplata)=>{r.q=q;r.kw=kw;r.op=oplata;
        if(kup){
          const y=pok.get(klT(o))||{q:0,koszt:0};if(q)pok.set(klT(o),{n,bk:y.bk||o.bk||r.bk,q:y.q+q,koszt:y.koszt+kw+oplata});
          kupione+=q}
        else{const zdjete=Math.min(q,m.q),k=m.q?m.koszt*zdjete/m.q:0;if(m.q-zdjete>0)pok.set(o.c,{...m,q:m.q-zdjete,koszt:m.koszt-k});else pok.delete(o.c);
          if(r.bk)return;zysk+=kw-oplata-k;r.zysk=kw-oplata-k;sprz+=q;if(m.bk)r.uw.push('Nie znam kosztu części tego towaru, więc zysk może być zawyżony.')}};
      if(f){r.stan='zrobione';ruszone=true;r.cena=f.kw/f.q;zapisz(f.q,f.kw,f.op);return r}
      if(o.zr){r.stan='zrobione';r.reczne=!o.cg;
        // odhaczone ręcznie, ale towar jest w cargo: prawdziwa cena zakupu z dziennika zamiast ceny z listy
        const wC=!o.cg&&kup?cargo.filter(y=>y.c===o.c&&y.t===p.t&&y.kw>0&&!y.nie):[],qC=wC.reduce((a,y)=>a+y.q,0);if(qC>0){const c=wC.reduce((a,y)=>a+y.kw,0)/qC,opl=wC.reduce((a,y)=>a+(y.op||0),0)*Math.min(1,(o.q||0)/qC);o={...o,cena:c,op:opl};r.zDz=1}
        if(o.cg){dalej-=o.q||0;r.cg=true;r.bk=!!o.bk;r.m=o.m||null}ruszone=true;r.cena=o.cena||x?.cena||0;zapisz(o.q||0,(o.q||0)*r.cena,o.op!=null?o.op:kup&&t.auto&&o.q?oplataLad(skrzynie(o.q||0,rozm,statek.box)):0);return r}
      if(i<ost||i===wej&&!kup&&!m.q){r.stan='pominiete';return r}
      // przy pełnej ładowni nie ma tu nic do zrobienia, więc trasa idzie dalej sama
      if(plan.od&&teraz==null&&ruszone&&kup&&cap-zajete()<=0){r.stan='pominiete';r.pelna=true;return r}
      if(plan.od&&teraz==null)teraz=i;
      // brak ceny nie zatrzymuje obliczeń: towar i tak zajmuje albo zwalnia miejsce, tylko zysk tego kroku jest nieznany
      const cena=x?.cena||0;if(!x){r.bk=true;r.uw.push(kup?'Nikt nie zgłosił, że to miejsce sprzedaje ten towar.':'Nikt nie zgłosił, że to miejsce skupuje ten towar.')}
      if(kup){
        if(mn>statek.box)r.uw.push(`Najmniejsza skrzynia ma ${mn} SCU, a ${statek.n} mieści skrzynie do ${statek.box} SCU.`);
        else if(o.q&&o.q%mn)r.uw.push(`Ten towar kupisz tylko w skrzyniach po ${mn} SCU.`);
        const koszt=q=>q*cena+(t.auto&&q?oplataLad(skrzynie(q,rozm,statek.box)):0),wolne=Math.max(0,cap-zajete());let q=Math.min(o.q||Infinity,wolne);r.ogr=o.q?null:'ladownia';
        if(!wolne)r.uw.push('Ładownia jest już pełna. Zmniejsz ilość innego towaru.');
        else if(o.q>wolne)r.uw.push(`Ładownia ma wolne tylko ${wolne} SCU.`);
        if(koszt(q)>kasa){
          if(o.q)r.uw.push('Nie starczy na to pieniędzy.');
          else{r.ogr='saldo';q=cena?Math.max(0,Math.min(q,Math.floor(kasa/cena))):0;while(q>0&&koszt(q)>kasa)q--;if(!q)r.uw.push('Nie starczy na to pieniędzy.')}
        }
        if(!o.q)r.max=true;else if(x?.ile!=null&&q>x.ile)r.uw.push(x.ile?`Ostatnio było tu tylko ${x.ile} SCU.`:'Ostatnio nie było tu tego towaru.');
        const kw=q*cena,opl=koszt(q)-kw;zapisz(q,kw,opl);kasa-=kw+opl;min=Math.min(min,kasa);
      }else{
        const q=o.q||m.q,q2=Math.min(q,m.q);r.ogr=null;
        if(!m.q)r.uw.push(kroki.some(y=>y.k==='s'&&y.c===o.c&&(y.i<i||(y.i===i&&y.j<j)))?'Wszystko sprzedajesz wcześniej. Żeby coś tu zostało, wpisz tam mniejszą ilość.':'W tym miejscu trasy nie masz tego towaru na pokładzie.');
        else if(q>m.q)r.uw.push(`Na pokładzie będzie tylko ${m.q} SCU, więc tyle liczę.`);
        if(x?.ile!=null&&x.ile<q2&&!(x.ja?.at>x.at))r.skup=x.ile; // sama informacja; własna sprzedaż po tym zgłoszeniu ją unieważnia
        zapisz(q2,q2*cena,0);kasa+=q2*cena;
      }
      if(r.q){if(t.auto){r.lad=kup||ROZLADUNEK?czasLad(skrzynie(r.q,rozm,statek.box)):0;sek+=r.lad}else znany=false}
      return r;
    });
    return {t:p.t,n:t.n,pl:t.pl,sys:t.sys,auto:t.auto,dyst:d,lot:L,uw,op,suma:suma(),lad:[...pok].map(([c,x])=>({c,n:x.n,q:x.q}))};
  });
  // pętla, która nie kończy się tam, gdzie zaczyna, ma jeszcze powrót na pierwszy przystanek
  const petla=jestPetla(plan),A=wyn.find(s=>s.t),Z=wyn.at(-1);let powrot=null;
  if(petla&&A.t!==Z.t){const d=dyst(Z.t,A.t),L=A.sys===Z.sys?lot(d,wzor,statek.qs):null;powrot={t:A.t,n:A.n,dyst:d??null,lot:L??null};if(L==null)znany=false;else{sek+=L;droga+=d}}
  const cW=wej>0?wyn.slice(wej):wyn,cz=czasTrasy(powrot?[...cW,{...A,op:[],dyst:powrot.dyst,lot:powrot.lot}]:cW,prz);
  return {p:wyn,czas:cz,naGodz:cz.sek&&sprz?zysk/cz.sek*3600:null,zysk,sprz,kupione,wklad:budzet-min,sek:znany&&sek?sek:null,godz:znany&&sek&&sprz?zysk/sek*3600:null,dyst:droga,reszta:[...pok].map(([,x])=>({n:x.n,q:x.q})),
    petla,kurs:plan.kurs||1,razem:plan.razem||0,powrot,od:plan.od||null,obce:obceN,ruszone,teraz,wej:wej>0?wej:null,koniec:!!plan.od&&teraz==null&&kroki.length>0,cap};
}
