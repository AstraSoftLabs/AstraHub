// Język panelu: przełącznik w prawym górnym rogu. Teksty z kodu tłumaczy serwer (jezyk.mjs), a tutaj zapisane wpisy i komunikaty.
{
const SL=/*DANE*/null;
if(SL){
  const W=SL.wzory.map(([a,b])=>[new RegExp(a),b]),ma=k=>Object.hasOwn(SL.dane,k),pam=new Map(),liczba=s=>(+s.replace(/\s/g,'')).toLocaleString('en-GB');
  const tl=s=>{
    if(ma(s))return SL.dane[s];
    for(const [r,w] of W){const m=s.match(r);if(m)return w.replace(/([$~#])(\d)/g,(_,z,i)=>z==='$'?m[i]:z==='#'?liczba(m[i]):tl(m[i]))}
    // wyposażenie: „Hełm, lekki typ (Virgil) × 2”
    const c=s.split(/(, |: | × | \(| i inne)/);return c.length>1&&c.some(ma)?c.map(x=>ma(x)?SL.dane[x]:x).join(''):s};
  window.naJezyk=x=>{const s=String(x);let w=pam.get(s);if(w===undefined){w=tl(s);if(pam.size>5000)pam.clear();pam.set(s,w)}return w};
}
addEventListener('click',e=>{const b=e.target.closest?.('[data-jezyk]');if(!b||b.getAttribute('aria-pressed')==='true')return;
  document.cookie='centrum-jezyk='+b.dataset.jezyk+';path=/;max-age=31536000;samesite=strict';location.reload()});
}
