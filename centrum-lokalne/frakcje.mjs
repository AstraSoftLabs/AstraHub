// Reputacja u frakcji. Gra nie podaje jej ani w telemetrii, ani w logu, więc panel sumuje punkty za zlecenia zakończone według logu.
// Progi rang i punkty za zlecenia pochodzą z Star Citizen Wiki. Wysyłany jest tylko identyfikator albo tytuł rodzaju zlecenia.
import fs from 'node:fs';
import path from 'node:path';
const W='https://api.star-citizen.wiki/api/',TYDZ=7*864e5;
const get=async u=>{const r=await fetch(W+u,{signal:AbortSignal.timeout(25e3)});if(r.status===404)return null;if(!r.ok)throw Error(u+' '+r.status);return r.json()};
const punkty=l=>(l||[]).map(r=>({id:r.faction_uuid||'',n:r.faction||'',tor:r.scope||'',q:+r.amount||0}));
// sympatia to osobny, ukryty licznik bez rang
const BEZ=/^(Affinity|NPC_Reliability)$/;

// lista z Wiki: kilka wpisów może mieć tę samą nazwę; zostaje jeden z numerami wszystkich
export function zloz(szczegoly){
  const m=new Map();
  for(const d of szczegoly){
    const l=d?.reputation_ladder,s=l?.standings||[];
    if(!s.length||s.some(x=>!x.display_name||/PLACEHOLDER/.test(x.display_name+d.name)))continue;
    const progi=s.map(x=>[x.display_name,x.min_reputation]).sort((a,b)=>a[1]-b[1]),st=m.get(d.name);
    m.set(d.name,{id:d.uuid,ids:[...(st?.ids||[]),d.uuid],n:d.name,zle:d.faction_type==='Unlawful',tor:l.scope_name,progi});
  }
  return [...m.values()].sort((a,b)=>a.n.localeCompare(b.n));
}
// kat: frakcje, mis: rodzaj zlecenia → punkty, zlec: zakończone zlecenia z logu, kor: poprawki gracza {id:{pkt,t}}
export function policz(kat,mis,zlec,kor={}){
  const w=new Map(kat.map(f=>[f.id,{...f,pkt:0,po:0,zl:0,bez:0,ost:0,inne:{},kor:kor[f.id]||null}])),po=new Map(),nazwy=new Map();
  for(const f of w.values()){nazwy.set(f.n,f);for(const i of f.ids)po.set(i,f)}
  let brak=0;
  for(const z of zlec){
    const m=mis[z.d]||mis['t:'+z.x];if(!m){brak++;continue}
    const zysk=z.st==='ok',ruszone=new Set();
    for(const r of zysk?m.plus:m.minus){
      const f=po.get(r.id)||nazwy.get(r.n);if(!f||BEZ.test(r.tor))continue;
      ruszone.add(f);
      if(r.tor!==f.tor){if(r.q)f.inne[r.tor]=(f.inne[r.tor]||0)+r.q;continue}
      if(!r.q&&zysk)f.bez++;
      if(f.kor&&z.kon>f.kor.t)f.po+=r.q;else f.pkt+=r.q;
    }
    for(const f of ruszone){if(zysk)f.zl++;f.ost=Math.max(f.ost,z.kon||0)}
  }
  // poprawka podaje rangę: suma z logu zostaje, jeśli mieści się w tej randze, a jeśli nie, liczy się próg rangi
  for(const f of w.values()){
    if(f.kor){const nast=f.progi.find(p=>p[1]>f.kor.pkt)?.[1]??Infinity;f.min=f.pkt<f.kor.pkt||f.pkt>=nast;if(f.min)f.pkt=f.kor.pkt}
    f.pkt+=f.po;
  }
  return {frakcje:[...w.values()].map(({ids,po,...f})=>f),brak};
}

// Rodzaje kontraktów frakcji: warianty o tym samym tytule i wymaganej randze to jeden wiersz
export function zgrupuj(l,nazwa){
  const m=new Map(),zak=(o,k,a,b=a)=>{const w=[a,b].filter(v=>v>0);if(w.length)o[k]=[Math.min(...w,...(o[k]||[])),Math.max(...w,...(o[k]||[]))]};
  for(const x of l){
    if(!x.title||x.faction?.name!==nazwa||x.released===false||x.not_for_release||x.work_in_progress||/PLACEHOLDER|UNINITIALIZED/.test(x.title))continue;
    const tyt=x.title.replace(/~?\w*[[(][A-Z]\w*(\|\w+)?\]/g,'…');
    const od=x.min_standing?.name?[x.min_standing.name,x.min_standing.min_reputation]:null,d=x.max_standing?.name?[x.max_standing.name,x.max_standing.min_reputation]:null;
    const k=JSON.stringify([tyt,od,d]),o=m.get(k)||{t:tyt,od,do:d,sys:[],tow:[],n:0,raz:true};m.set(k,o);
    o.n++;o.raz&&=!!x.once_only;o.walka||=!!x.has_combat;o.zle||=!!x.illegal;
    for(const s of x.star_systems||[])if(!o.sys.includes(s))o.sys.push(s);
    for(const h of x.hauling_summary||[])if(h.name&&!/PLACEHOLDER/.test(h.name)&&!o.tow.includes(h.name))o.tow.push(h.name);
    zak(o,'kw',x.reward_min,x.reward_max);zak(o,'min',x.time_to_complete_minutes);
    for(const r of x.reputation_gained||[])if(!BEZ.test(r.scope||'')&&r.faction===nazwa&&r.amount>0&&(o.tor??=r.scope)===r.scope)zak(o,'pkt',r.amount);
  }
  return [...m.values()].sort((a,b)=>(a.od?.[1]||0)-(b.od?.[1]||0)||a.t.localeCompare(b.t));
}

export function frakcje(dir){
  fs.mkdirSync(dir,{recursive:true});
  const F=path.join(dir,'frakcje.json');let c={v:2,t:0,kat:[],mis:{}},trwa=null,blad=0;try{const s=JSON.parse(fs.readFileSync(F,'utf8'));if(s.v===2)c=s}catch{}
  const zapis=()=>{fs.writeFileSync(F+'.tmp',JSON.stringify(c));fs.renameSync(F+'.tmp',F)};
  async function katalog(){
    const l=(await get('factions?page%5Bsize%5D=200'))?.data?.filter(x=>x.has_reputation&&!/PLACEHOLDER/.test(x.name))||[],d=[];
    for(let i=0;i<l.length;i+=5)d.push(...await Promise.all(l.slice(i,i+5).map(x=>get('factions/'+x.uuid))));
    const kat=zloz(d.map(x=>x?.data));if(kat.length){c.kat=kat;c.t=Date.now()}
  }
  async function zlecenie(z){
    const m=z.d&&(await get('missions/'+z.d))?.data;
    if(m){c.mis[z.d]={t:Date.now(),plus:punkty(m.reputation_gained),minus:punkty(m.reputation_lost)};return}
    // Wiki nie zna numeru: tytuł wskazuje frakcję, ale punkty tylko wtedy, gdy log nie podał numeru, a wszystkie zlecenia o tym tytule dają tyle samo
    const l=((await get('missions?page%5Bsize%5D=100&filter%5Btitle%5D='+encodeURIComponent(z.x)))?.data||[]).filter(x=>x.title===z.x).map(x=>punkty(x.reputation_gained)).filter(x=>x.length);
    c.mis[z.d||'t:'+z.x]={t:Date.now(),plus:!z.d&&l.every(x=>JSON.stringify(x)===JSON.stringify(l[0]))?l[0]||[]:(l[0]||[]).map(r=>({...r,q:0})),minus:[]};
  }
  async function pobierz(zlec){
    const st=Date.now()-TYDZ;
    if(c.t<st)await katalog();
    const br=[...new Map(zlec.map(z=>[z.d||'t:'+z.x,z])).entries()].filter(([k])=>!(c.mis[k]?.t>st)).map(x=>x[1]);
    for(let i=0;i<br.length;i+=4)await Promise.all(br.slice(i,i+4).map(zlecenie));
    if(br.length||c.t>=st)zapis();
  }
  const wTrakcie=new Map();
  async function pobierzKon(f,P){
    const u='missions?page%5Bsize%5D=100&filter%5Bfaction%5D='+encodeURIComponent(f.n)+'&page%5Bnumber%5D=',p1=await get(u+1),l=[...p1?.data||[]],ost=Math.min(15,p1?.meta?.last_page||1);
    for(let i=2;i<=ost;i+=4)for(const r of await Promise.all([i,i+1,i+2,i+3].filter(x=>x<=ost).map(x=>get(u+x))))l.push(...r?.data||[]);
    const w={t:Date.now(),wer:(l[0]?.game_version||'').split('-')[0],l:zgrupuj(l,f.n)};fs.writeFileSync(P,JSON.stringify(w));return w;
  }
  return {async kontrakty(id){
    const f=c.kat.find(x=>x.id===id);if(!f)return null;
    const P=path.join(dir,'kontrakty-'+f.id+'.json');let s=null;try{s=JSON.parse(fs.readFileSync(P,'utf8'))}catch{}
    if(s?.t>Date.now()-TYDZ)return s;
    if(!wTrakcie.has(id))wTrakcie.set(id,pobierzKon(f,P).finally(()=>wTrakcie.delete(id)));
    try{return await wTrakcie.get(id)}catch(e){if(s)return s;throw e}
  },async stan(zlec,kor){
    const st=Date.now()-TYDZ,stare=c.t<st||zlec.some(z=>!(c.mis[z.d||'t:'+z.x]?.t>st));
    // po błędzie sieci kolejna próba najwcześniej za minutę
    if(stare&&!trwa&&Date.now()-blad>6e4)trwa=pobierz(zlec).catch(()=>{blad=Date.now()}).finally(()=>{trwa=null});
    if(trwa&&!c.kat.length)await trwa;else if(trwa)await Promise.race([trwa,new Promise(r=>setTimeout(r,4000))]);
    return {...policz(c.kat,c.mis,zlec,kor),t:c.t,trwa:!!trwa};
  }};
}
