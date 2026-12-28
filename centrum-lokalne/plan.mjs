// Handel 2.0: oferty zasobów i własna trasa z wieloma zakupami i sprzedażami.
// Trasa: {n, od, p:[{t, op:[{k:'k'|'s', c, q, zr, cena}]}]}; q puste = tyle, ile się da; od = kiedy gracz zaczął; zr = odhaczone ręcznie.
import {skrzynie,oplataLad,czasLad,lot} from './trasy.mjs';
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
    if(sw.length){const c=[...(o.zgl!=null?[o.zgl]:[]),...sw.map(v=>v.cena)];o.cena=Math.round(c.reduce((a,b)=>a+b,0)/c.length*100)/100;o.cAt=Math.max(o.cAt,o.ja.at);o.moja=true}
    if(o.ile!=null)for(const e of l)if(e.at>o.at+(o.odc?.teraz?1500:0)&& // zakup trafia do dziennika chwilę po zmianie listy w kiosku
      Date.now()-e.at<DOBA)o.ile=Math.max(0,o.ile-e.q);
    return o};
  const w=P.map(p=>{
    const o={t:p.t,c:p.c,kup:!!p.k,zgl:p.k||p.s,cena:p.k||p.s,at:p.at,cAt:p.at,ile:p.k?p.z:p.p>0?Math.max(0,p.p-p.m):null,r:p.r,zr:p.zr||null},k=kl(o.kup,p.t,p.c);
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
    const x=w[e.c]??={kq:0,kkw:0,sq:0,skw:0,zysk:0,zq:0,zap:0,koszt:0,at:0};x.at=e.at;
    if(e.kup){x.kq+=e.q;x.kkw+=e.cena*e.q;x.zap+=e.q;x.koszt+=e.cena*e.q+e.op}
    else{x.sq+=e.q;x.skw+=e.cena*e.q;const q=Math.min(e.q,x.zap);if(q){const k=x.koszt*q/x.zap;x.zysk+=(e.cena*e.q-e.op)*q/e.q-k;x.zq+=q;x.zap-=q;x.koszt-=k}}
  }
  return Object.fromEntries(Object.entries(w).map(([c,x])=>[c,{k:x.kq?x.kkw/x.kq:null,s:x.sq?x.skw/x.sq:null,kq:x.kq,sq:x.sq,zysk:x.zq?x.zysk:null,zq:x.zq,at:x.at}]));
}
// Wszystkie transakcje do zakładki Statystyki, także z nieznanych stacji. Przy sprzedaży: z = zysk, zq = ilość ze znanym kosztem, k = ten koszt.
export function historia(db,{T={},C={},P=[]}={}){
  const mag={},tr=ustal(transakcje(db,T,C,true),P).map(({kup,q,n,m,t,at,op,cena,st})=>{
    const x=mag[n]??={q:0,k:0},e={kup,q,n,m:t.length===1?T[t[0]].n:m,at,op,cena,z:0,zq:0,k:0,...(st?{st}:{})};
    if(kup){x.q+=q;x.k+=cena*q+op}else if(x.q){e.zq=Math.min(q,x.q);e.k=x.k*e.zq/x.q;e.z=(cena*q-op)*e.zq/q-e.k;x.q-=e.zq;x.k-=e.k}
    return e});
  return {tr,mag:Object.fromEntries(Object.entries(mag).filter(([,x])=>x.q>0).map(([n,x])=>[n,x.q]))};
}
// Wynik każdego statku: zysk ze sprzedaży, sprzedane SCU i kursy (sprzedaże na jednej stacji w ciągu godziny to jeden kurs). bez = transakcje bez zapisanego statku.
export function wynikiStatkow(tr){
  const w={};let bez=0;
  for(const e of tr){
    if(!e.st){bez++;continue}if(e.st==='?')continue; // „?” = gracz sprawdził i nie wie
    const x=w[e.st]??={zysk:0,zq:0,scu:0,kursy:0,od:e.at,p:null};if(e.kup)continue;
    if(!x.p||x.p.m!==e.m||e.at-x.p.at>36e5)x.kursy++;x.p=e;x.scu+=e.q;x.zysk+=e.z;x.zq+=e.zq;
  }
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
export function cargo(db,{T={},C={},P=[]}={},skrz=null,bez=null){
  const L=[],tr=ustal(transakcje(db,T,C,true),P);let ost=0;
  const zdejmij=(n,q)=>{for(const x of L){if(x.n!==n||!(q>0))continue;const d=Math.min(q,x.q),r=1-d/x.q;x.q-=d;x.kw*=r;x.op*=r;q-=d}};
  for(const e of tr){
    ost=e.at;if(bez?.has(e.at+'-'+e.n+'-'+e.q))continue;
    if(!e.kup){zdejmij(e.n,e.q);continue}
    const t=e.t[0]??null,m=t!=null?T[t].n:/nieznana$/.test(e.m)?null:e.m,x=L.find(x=>x.q>0&&x.n===e.n&&x.m===m);
    if(x){x.q+=e.q;x.kw+=e.cena*e.q;x.op+=e.op;x.at=e.at}else L.push({n:e.n,c:e.c??null,t,m,q:e.q,kw:e.cena*e.q,op:e.op,at:e.at});
  }
  let l=L.filter(x=>x.q>1e-6),kiedy=null;
  if(skrz&&skrz.t>=ost-15e3){
    const S={},G=[...skrz.q];for(const x of l)S[x.n]=(S[x.n]||0)+x.q;
    for(const n in S){const i=G.findIndex(g=>Math.abs(g-S[n])<.01);if(i>=0){G.splice(i,1);delete S[n]}}
    const N=Object.keys(S);
    if(!N.length&&!G.length)kiedy=skrz.t;
    else if(skrz.n>1){
      kiedy=skrz.t;const obcy=(n,c,q)=>l.push({n,c,t:null,m:null,q,kw:null,op:0,at:skrz.t});
      if(N.length===1&&G.length===1){const n=N[0],r=G[0]-S[n];if(r>0)obcy(n,l.find(x=>x.n===n).c,r);else zdejmij(n,-r)}
      else{for(const x of l)if(x.n in S)x.nie=true;for(const g of G)obcy(null,null,g)}
      l=l.filter(x=>x.q>1e-6);
    }
  }
  return {l,ile:l.reduce((a,x)=>a+(x.nie?0:x.q),0),kiedy};
}
// Wstawia cargo do trasy jako zakupy już zrobione (cg). Ponowne wywołanie odświeża poprzedni wpis, a nie dodaje drugi.
export function zCargo(plan,db,dane,skrz){
  const p=structuredClone(plan);
  p.p=p.p.map(s=>({s,op:s.op.flatMap(o=>!o.cg?[o]:o.cg.plan?[{k:'k',c:o.c,q:o.cg.q||null}]:[])})).filter(x=>x.op.length).map(({s,op})=>({...s,op}));
  // to, co trasa sama już policzyła z dziennika, nie może wejść drugi raz
  const {w,uz,ost}=faktyczne(p,ustal(transakcje(db,dane.T,dane.C),dane.P)),l=cargo(db,dane,skrz,uz).l.filter(x=>!x.nie),wpis=(x,cg)=>({k:'k',c:x.c||0,q:Math.round(x.q*100)/100,zr:1,cena:x.kw==null?0:x.kw/x.q,op:x.op||0,cg,...(x.c?{}:{n:x.n||''}),...(x.kw==null?{bk:1}:{}),...(x.t==null&&x.m?{m:x.m}:{})});
  const nowe=[],obce=[];
  for(const x of l){
    if(x.t==null||!x.c){obce.push(wpis(x,{}));continue}
    // zaplanowany zakup tego towaru na tej stacji staje się zrobiony, chyba że wcześniej trasa go sprzedaje (wtedy to następny kurs)
    let i=-1,j=-1;for(let a=0;a<p.p.length&&i<0;a++){
      const b=p.p[a].t===x.t?p.p[a].op.findIndex((o,k)=>o.k==='k'&&o.c===x.c&&!o.cg&&!w[a+'-'+k]):-1;if(b>=0){i=a;j=b}
      else if(p.p[a].op.some(o=>o.k==='s'&&o.c===x.c&&!o.zr))break;
    }
    let cg={};if(i>=0){
      const o=p.p[i].op[j];cg={plan:1,q:o.zr?null:o.q||null};
      if(o.zr||i===0||plan.od&&i<=ost+1){p.p[i].op[j]=wpis(x,cg);continue}
      p.p[i].op.splice(j,1);// towar już jest na statku, więc zakup przechodzi na początek
    }
    const s=nowe.find(s=>s.t===x.t);s?s.op.push(wpis(x,cg)):nowe.push({t:x.t,op:[wpis(x,cg)]});
  }
  p.p=p.p.filter(s=>s.op.length);
  const s0=p.p[0],do0=s0&&nowe.findIndex(s=>s.t===s0.t);if(s0&&do0>=0)s0.op.unshift(...nowe.splice(do0,1)[0].op);
  p.p.unshift(...(obce.length?[{t:0,op:obce}]:[]),...nowe);
  return p;
}
// Przypisuje prawdziwe transakcje do kroków, po kolei przystankami. Zwraca mapę 'przystanek-krok' → {q, kw, op}, ostatni ruszony przystanek i użyte transakcje.
export function faktyczne(plan,tr){
  const w={},uz=new Set();let ost=-1;if(!plan.od)return {w,ost,uz};
  for(const e of tr){
    if(e.at<plan.od)continue;
    for(let i=Math.max(0,ost);i<plan.p.length;i++){
      const j=e.t.includes(plan.p[i].t)?plan.p[i].op.findIndex(o=>!o.cg&&(o.k==='k')===e.kup&&o.c===e.c):-1;if(j<0)continue;
      const f=w[i+'-'+j]??={q:0,kw:0,op:0};f.q+=e.q;f.kw+=e.cena*e.q;f.op+=e.op;ost=i;uz.add(e.at+'-'+e.n+'-'+e.q);break;
    }
  }
  return {w,ost,uz};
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
export function policzPlan(plan,{T,C,O,dyst,wzor,statek,budzet,tr=[],prz={}}){
  const of=new Map(O.map(o=>[`${o.kup?'k':'s'}-${o.t}-${o.c}`,o])),cap=statek.cap,{w:fakt,ost}=faktyczne(plan,tr);
  const klT=o=>o.c||'?'+(o.n||''),pok=new Map(),suma=()=>[...pok.values()].reduce((a,x)=>a+x.q,0); // towar → {q, koszt}
  const kroki=plan.p.flatMap((p,i)=>p.op.map((o,j)=>({...o,i,j,t:p.t})));
  let kasa=budzet,min=budzet,zysk=0,sek=0,droga=0,znany=true,sprz=0,kupione=0,ruszone=false,teraz=null;
  const wyn=plan.p.map((p,i)=>{
    const t=T[p.t]||(p.t===0?{n:'',pl:'',auto:true}:null),pop=i&&plan.p[i-1].t?plan.p[i-1].t:null,d=pop==null?0:pop===p.t?0:dyst(pop,p.t),L=!d?(d===0?0:null):lot(d,wzor,statek.qs),uw=[];
    if(!t)return {t:p.t,n:'Nieznane miejsce',op:[],uw:['Tego miejsca nie ma już w danych.'],lad:[],suma:suma()};
    const obcy=pop!=null&&T[pop]&&T[pop].sys!==t.sys;if(obcy)uw.push(`To inny układ (${t.sys}). Czasu przelotu przez punkt skokowy nie liczę.`);
    if(p.t===0);else if(L==null||obcy)znany=false;else sek+=L;droga+=d||0;
    if(!t.auto&&p.op.length)uw.push('Ręczny załadunek i rozładunek. Jego czasu nie liczę.');
    const op=p.op.map((o,j)=>{
      const f=fakt[i+'-'+j],kup=o.k==='k',x=of.get(`${o.k}-${p.t}-${o.c}`),m=pok.get(klT(o))||{q:0,koszt:0},n=C[o.c]?.n||o.n||(o.cg?'':'?'),r={k:o.k,c:o.c,n,q:0,chce:o.q||null,cena:x?.cena??null,cAt:x?.cAt??null,ile:x?.ile??null,at:x?.at??null,moja:!!x?.moja,uw:[],op:0};
      const mn=Math.min(...(x?.r?.length?x.r:[1])),rozm=x?.r?.length?x.r:[1];
      const zapisz=(q,kw,oplata)=>{r.q=q;r.kw=kw;r.op=oplata;
        if(kup){if(q)pok.set(klT(o),{n,bk:m.bk||o.bk,q:m.q+q,koszt:m.koszt+kw+oplata});kupione+=q}
        else{const zdjete=Math.min(q,m.q),k=m.q?m.koszt*zdjete/m.q:0;zysk+=kw-oplata-k;r.zysk=kw-oplata-k;sprz+=q;if(m.bk)r.uw.push('Nie znam kosztu części tego towaru, więc zysk może być zawyżony.');if(m.q-zdjete>0)pok.set(o.c,{...m,q:m.q-zdjete,koszt:m.koszt-k});else pok.delete(o.c)}};
      if(f){r.stan='zrobione';ruszone=true;r.cena=f.kw/f.q;zapisz(f.q,f.kw,f.op);return r}
      if(o.zr){r.stan='zrobione';r.reczne=!o.cg;if(o.cg){r.cg=true;r.bk=!!o.bk;r.m=o.m||null}ruszone=true;r.cena=o.cena||x?.cena||0;zapisz(o.q||0,(o.q||0)*r.cena,o.op!=null?o.op:kup&&t.auto?oplataLad(skrzynie(o.q||0,rozm,statek.box)):0);return r}
      if(plan.od&&i<ost){r.stan='pominiete';return r}
      if(plan.od&&teraz==null)teraz=i;
      if(!x){r.uw.push(kup?'Nikt nie zgłosił, że to miejsce sprzedaje ten towar.':'Nikt nie zgłosił, że to miejsce skupuje ten towar.');return r}
      if(kup){
        if(mn>statek.box){r.uw.push(`Najmniejsza skrzynia ma ${mn} SCU, a ${statek.n} mieści skrzynie do ${statek.box} SCU.`);return r}
        // bez podanej ilości: tyle, ile wejdzie, ile jest, na ile starczy pieniędzy i ile przyjmą dalsze skupy na tej trasie
        const wolne=cap-suma(),dalej=kroki.filter(y=>y.k==='s'&&y.c===o.c&&(y.i>i||(y.i===i&&y.j>j))).map(y=>y.q||(of.get(`s-${y.t}-${o.c}`)?.ile??Infinity)),skup=dalej.length?Math.max(0,dalej.reduce((a,b)=>a+b,0)-m.q):Infinity;
        const koszt=q=>q*x.cena+(t.auto&&q?oplataLad(skrzynie(q,rozm,statek.box)):0);
        const lim=[[wolne,'ladownia'],[x.ile??Infinity,'zapas'],[skup,'skup']].sort((a,b)=>a[0]-b[0]);
        let q=o.q||Math.min(lim[0][0],cap),ogr=o.q?null:lim[0][1];q-=q%mn;
        if(!o.q&&koszt(q)>kasa){ogr='saldo';q=Math.max(0,Math.floor(kasa/x.cena));q-=q%mn;while(q>0&&koszt(q)>kasa)q-=mn}
        q=Math.max(0,q);r.ogr=ogr;
        if(o.q&&q!==o.q)r.uw.push(`Ten towar kupisz tylko w skrzyniach po ${mn} SCU, więc liczę ${q} SCU.`);
        if(q>wolne)r.uw.push(`Ładownia ma wolne tylko ${wolne} SCU.`);
        if(x.ile!=null&&q>x.ile)r.uw.push(x.ile?`Na stacji jest tylko ${x.ile} SCU.`:'Na stacji nie ma teraz tego towaru.');
        const opl=koszt(q)-q*x.cena;if(o.q&&koszt(q)>kasa)r.uw.push('Nie starczy na to pieniędzy.');
        if(!q&&!o.q)r.uw.push({ladownia:'Ładownia jest już pełna. Zmniejsz ilość innego towaru.',zapas:'Na stacji nie ma teraz tego towaru.',skup:'Skup na tej trasie nie przyjmie już tego towaru.',saldo:'Nie starczy na to pieniędzy.'}[ogr]);
        zapisz(q,q*x.cena,opl);kasa-=q*x.cena+opl;min=Math.min(min,kasa);
      }else{
        const q=o.q||Math.min(m.q,x.ile??Infinity);r.ogr=o.q?null:x.ile!=null&&x.ile<m.q?'skup':null;
        if(!m.q)r.uw.push(kroki.some(y=>y.k==='s'&&y.c===o.c&&(y.i<i||(y.i===i&&y.j<j)))?'Wszystko sprzedajesz wcześniej. Żeby coś tu zostało, wpisz tam mniejszą ilość.':'W tym miejscu trasy nie masz tego towaru na pokładzie.');
        else if(q>m.q)r.uw.push(`Na pokładzie będzie tylko ${m.q} SCU, więc tyle liczę.`);
        if(x.ile!=null&&m.q&&(x.ile<m.q&&!o.q||q>x.ile))r.uw.push(x.ile?`Skup przyjmie tylko ${x.ile} SCU.`:'Skup jest pełny i nie przyjmie tego towaru.');
        const q2=Math.min(q,m.q);zapisz(q2,q2*x.cena,0);kasa+=q2*x.cena;
      }
      if(r.q){if(t.auto){r.lad=czasLad(skrzynie(r.q,rozm,statek.box));sek+=r.lad}else znany=false}
      if(Date.now()-x.at>3*DOBA)r.uw.push(`Zgłoszenie sprzed ${Math.round((Date.now()-x.at)/DOBA)} dni.`);
      return r;
    });
    return {t:p.t,n:t.n,pl:t.pl,sys:t.sys,auto:t.auto,dyst:d,lot:L,uw,op,suma:suma(),lad:[...pok].map(([c,x])=>({c,n:x.n,q:x.q}))};
  });
  const cz=czasTrasy(wyn,prz);
  return {p:wyn,czas:cz,naGodz:cz.sek&&sprz?zysk/cz.sek*3600:null,zysk,sprz,kupione,wklad:budzet-min,sek:znany&&sek?sek:null,godz:znany&&sek&&sprz?zysk/sek*3600:null,dyst:droga,reszta:[...pok].map(([,x])=>({n:x.n,q:x.q})),
    od:plan.od||null,ruszone,teraz,koniec:!!plan.od&&teraz==null&&kroki.length>0,cap};
}
