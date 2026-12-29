// Rozkład skrzyń w ładowni do rysunku w panelu cargo. Gra nie podaje, gdzie stoi skrzynia, więc miejsca są umowne; rozmiary skrzyń i siatka są prawdziwe, gdy je znamy.
// Wymiary skrzyń w polach siatki po 1 SCU: szerokość, długość, wysokość
const WYM={1:[1,1,1],2:[1,2,1],4:[2,2,1],8:[2,2,2],16:[2,4,2],24:[2,6,2],32:[2,8,2]},SKR=[32,24,16,8,4,2,1];
const wym=q=>WYM[q]||WYM[SKR.findLast(r=>r>=q)]||WYM[32];
// Siatki statku [szer., dł., wys.]; bez danych w bazie zastępcza o tej samej pojemności
export function siatkiStatku(siatki,scu){
  const s=(siatki||[]).filter(g=>g.length===3&&g.every(x=>x>0));if(s.length&&s.reduce((a,[w,l,h])=>a+w*l*h,0)>=scu*.8)return {g:s,umowna:false};
  if(!(scu>0))return {g:[],umowna:true};
  const h=scu>=1000?4:scu>=16?2:1,pole=scu/h,w=Math.max(1,scu>=16?2*Math.round(Math.sqrt(pole/1.5)/2)||2:Math.round(Math.sqrt(pole)));return {g:[[w,Math.ceil(pole/w),h]],umowna:true};
}
// Układa skrzynie [{i, q}]: najpierw towar obok towaru, a gdy coś się nie mieści, od największych. Skrzynia stoi na podłodze albo na innych skrzyniach.
export function uloz(siatki,skrz){
  let naj=null;
  for(const por of [(a,b)=>a.i-b.i||b.q-a.q,(a,b)=>b.q-a.q||a.i-b.i])for(const wzdluz of [true,false]){
    const w=proba(siatki,[...skrz].sort(por),wzdluz);if(!naj||w.reszta.length<naj.reszta.length)naj=w;if(!naj.reszta.length)return naj;
  }
  return naj;
}
// Rozmiary znane z gry zostają. Szacowane dzielimy na mniejsze, dopóki wszystko się nie zmieści (np. moduły Caterpillara nie przyjmą skrzyni 32 SCU).
export function rozloz(siatki,t){
  t=t.map(x=>({...x}));let w;
  for(let k=0;k<12;k++){
    const s=t.flatMap(({i,sk})=>sk.flatMap(([q,n])=>Array.from({length:Math.min(5000,n)},()=>({i,q}))));w=uloz(siatki,s);
    const R=new Map();for(const x of w.reszta){const e=t.find(e=>e.i===x.i);if(!e.pewne&&x.q>1)R.set(e,(R.get(e)||new Map()).set(x.q,(R.get(e)?.get(x.q)||0)+1))}
    if(!R.size)break;
    for(const [e,m] of R)e.sk=zlacz(e.sk.flatMap(([q,n])=>{const r=m.get(q);if(!r)return [[q,n]];const p=SKR.find(x=>x<q),pol=q===24?[[16,1],[8,1]]:q===32?[[16,2]]:SKR.includes(q)?[[q/2,2]]:[[p,1],[Math.round((q-p)*100)/100,1]];return [...(n>r?[[q,n-r]]:[]),...pol.map(([a,b])=>[a,b*r])]}));
  }
  return {t,b:w.b,reszta:w.reszta.length};
}
function proba(siatki,skrz,wzdluz){
  const Z=siatki.map(([w,l,h])=>new Uint8Array(w*l*h)),b=[],reszta=[],od={};
  for(const s of skrz){
    const [a,d,h]=wym(s.q),ob=a===d?[[a,d]]:wzdluz?[[a,d],[d,a]]:[[d,a],[a,d]];let jest=false;
    // skrzynia tego samego rozmiaru nie zmieści się tam, gdzie nie zmieściła się poprzednia
    for(let g=od[s.q]?.[0]||0;g<siatki.length&&!jest;g++){
      const [W,L,H]=siatki[g],z=Z[g],start=od[s.q]?.[0]===g?od[s.q][1]:0;
      szukaj:for(let n=start;n<W*L*H;n++){
        if(z[n])continue;const x=n%W,y=Math.floor(n/W)%L,k=Math.floor(n/(W*L));if(k+h>H)break;
        for(const [sz,dl] of ob){
          if(x+sz>W||y+dl>L)continue;let ok=true;
          for(let j=y;j<y+dl&&ok;j++)for(let i=x;i<x+sz&&ok;i++){if(k&&!z[(k-1)*W*L+j*W+i])ok=false;for(let v=k;v<k+h&&ok;v++)if(z[v*W*L+j*W+i])ok=false}
          if(!ok)continue;
          for(let v=k;v<k+h;v++)for(let j=y;j<y+dl;j++)z.fill(1,v*W*L+j*W+x,v*W*L+j*W+x+sz);
          b.push({...s,g,x,y,z:k,w:sz,l:dl,h});jest=true;break szukaj;
        }
      }
    }
    if(!jest)reszta.push(s);
  }
  return {b,reszta};
}
// Rozmiary skrzyń każdego towaru: lista z kiosku, potem zakup z logu, a na końcu podział na możliwie największe.
// l = wpisy cargo; lista = {q:[suma], sk:[[[rozmiar, ile]]]}; kupione(x) = skrzynie z zakupu; rozm(x) = rozmiary, w których towar jest sprzedawany
export function rozmiary(l,lista,kupione,rozm,box){
  const G=(lista?.q||[]).map((q,i)=>({q,sk:lista.sk?.[i]})).filter(x=>x.sk?.length),T=new Map();
  l.forEach((x,i)=>{if(x.nie||!(x.q>0))return;const k=x.n??'?'+i;if(!T.has(k))T.set(k,{i,q:0,w:[]});const t=T.get(k);t.q+=x.q;t.w.push(x)});
  return [...T.values()].map(t=>{
    const g=G.findIndex(g=>Math.abs(g.q-t.q)<.01);if(g>=0)return {i:t.i,sk:zlacz(G.splice(g,1)[0].sk),pewne:true};
    let pewne=true;const sk=t.w.flatMap(x=>{const s=kupione(x);if(s?.length&&Math.abs(s.reduce((a,[r,n])=>a+r*n,0)-x.q)<.01)return s;pewne=false;return podziel(x.q,rozm(x),box)});
    return {i:t.i,sk:zlacz(sk),pewne};
  });
}
const zlacz=sk=>{const m=new Map();for(const [r,n] of sk)m.set(r,(m.get(r)||0)+n);return [...m].sort((a,b)=>b[0]-a[0])};
function podziel(q,rozm,box){
  const w=[];q=Math.round(q*100)/100;for(const r of [...new Set([...rozm,1])].filter(r=>r<=box).sort((a,b)=>b-a)){const n=Math.floor(q/r+1e-9);if(n){w.push([r,n]);q-=n*r}}
  if(q>.005)w.push([Math.round(q*100)/100,1]);return w;
}
