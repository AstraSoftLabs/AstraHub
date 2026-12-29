// Zakładka „Narzędzia”: katalog narzędzi społeczności w układzie takim jak Handel. Listę (C, T, BAD) serwer wstawia z panel-narzedzi.html, żeby była w jednym miejscu.
addEventListener('DOMContentLoaded',()=>{
/*DANE*/
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');if(!$('han'))return;
const V={ok:'Dane 5.0',nv:'Wersja niepodana',old:'Dane starsze niż 5.0',of:'Oficjalne',na:'Nie zależy od patcha'},R={w:'Strona w przeglądarce',p:'Program do pobrania',r:'Rozszerzenie przeglądarki'};
const st=document.createElement('style');st.textContent=`
#nar{zoom:var(--sk)}body:not([data-tab=narzedzia])>#nar{display:none}#nar.band>div{max-width:2260px;background:none;border:0;padding:0;border-radius:0}
#nar button,#nar .btn{border-width:1px;font-size:15px;min-height:38px;padding:4px 14px}#nar h2{margin:0;font-size:26px;line-height:1.15;overflow-wrap:anywhere}#nar h3{margin:22px 0 0;font-size:19px;line-height:1.25}
#nzr{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:12px 20px;margin-bottom:14px;min-height:64px;font-size:16px;color:var(--dim)}#nzr>b{color:var(--ink);font-weight:600;margin-right:6px}
#nzr a{display:inline-flex;align-items:center;min-height:40px;padding:4px 16px 4px 13px;border:1px solid var(--line);border-left:5px solid var(--c);border-radius:8px;background:linear-gradient(180deg,#18244a,#0c1430);color:var(--ink);font-weight:600;text-decoration:none}#nzr a:hover{background:#22305c}
#nkl{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1.5fr) minmax(0,.9fr);gap:14px;align-items:start}#nkl>section{padding:18px 20px;display:flex;flex-direction:column}
@media(min-width:1180px){#nkl>section{height:calc((100dvh - var(--hg,149px))/var(--sk));min-height:480px}}
@media(max-width:1179px){#nkl{grid-template-columns:minmax(0,.6fr) minmax(0,1fr)}#nz-s{display:none!important}}@media(max-width:760px){#nkl{grid-template-columns:minmax(0,1fr)}}
#nar #nzq{width:100%;height:42px;font-size:16px;border-width:1px;padding:0 12px;margin-top:12px}.nzh{display:flex;align-items:center;gap:10px;min-height:38px;font-size:16px;color:var(--ink);cursor:pointer}#nar .nzh input{width:20px;height:20px;min-height:0;flex:none;margin:0;accent-color:var(--coral)}#nzq+.nzh{margin-top:8px}
#nzc{display:grid;gap:3px;margin-top:8px}#nar #nzc button{display:grid;grid-template-columns:5px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;border-color:transparent;background:none;padding:5px 12px 5px 6px;text-align:left;font-size:16px;line-height:1.2;color:var(--ink)}#nzc i{height:24px;border-radius:3px;background:var(--c)}#nzc span{color:var(--dim);font-variant-numeric:tabular-nums}#nar #nzc button:hover{background:#22305c}#nar #nzc button[aria-pressed=true]{background:#18244a;border-color:var(--coral);font-weight:600}
@media(max-width:760px){#nzc{grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr))}}
.nzt{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 16px;padding-bottom:10px;border-bottom:1px solid var(--line);margin-bottom:4px}
#nar h3.nzg{display:flex;align-items:center;gap:10px;font-size:17px;margin:18px 0 8px}#nar h3.nzg::before{content:'';width:5px;height:18px;border-radius:3px;background:var(--c)}
.nzw{border:1px solid var(--line);border-radius:10px;background:linear-gradient(180deg,#18244a,#0c1430);margin-top:6px}.nzw.ot{border-color:var(--coral)}.nzx{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:8px;padding-right:10px}
#nar .nzo{all:unset;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:2px 16px;align-items:center;padding:9px 6px 9px 14px;cursor:pointer;border-radius:10px;line-height:1.3}#nar .nzo:hover b{color:var(--cyan)}#nar .nzo:focus-visible{outline:3px solid var(--cyan);outline-offset:-3px}.nzo b{font-size:17px;font-weight:600}.nzo small{display:block;font-size:14px;color:var(--dim);font-weight:400}
.nzv{font-size:14px;color:var(--dim)}.nzv.ok{color:var(--cyan)}.nzv.old{color:var(--sand)}
#nar .nzp{display:grid;place-items:center;width:38px;padding:0;flex:none}.nzp svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2}#nar .nzp[aria-pressed=true]{background:var(--cyan);border-color:var(--cyan);color:var(--dark)}.nzp[aria-pressed=true] svg{fill:currentColor}
.nzd p{font-size:16px;line-height:1.45;margin-top:12px;max-width:none}.nzd .nza{display:flex;gap:8px;margin-top:16px}.nzd .nza a{flex:1;text-align:center}.nzd .nzu{border-left:4px solid #ffb52e;padding:2px 0 2px 12px;color:var(--ink)}#nar .hdl{grid-template-columns:minmax(0,1fr);margin-top:14px}#nar .hdl dd{overflow-wrap:anywhere;text-align:right}
.nzx:has(+.nzd) small{display:none}.nzw .nzd{padding:0 14px 14px}.nzw .nzd h2,.nzw .nzd .nzk,.nzw .nzd h3,.nzw .nzd .nzm{display:none}.nzk{display:flex;align-items:center;gap:8px;color:var(--dim);font-size:15px}.nzk::before{content:'';width:5px;height:16px;border-radius:3px;background:var(--c)}
.nzm{display:grid;gap:6px;margin-top:8px}#nar .nzm button{display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;font-size:16px;font-weight:600}
#nkl.zle{grid-template-columns:minmax(0,.62fr) minmax(0,2.4fr)}.zle #nz-s{display:none}@media(max-width:760px){#nkl.zle{grid-template-columns:minmax(0,1fr)}}#nzb{list-style:none;padding:0;margin:0}#nzb li{padding:11px 0;border-bottom:1px solid var(--line);font-size:16px;line-height:1.4}#nzb b{display:block}
@media(max-width:560px){#nar .nzo{grid-template-columns:minmax(0,1fr)}.nzo small{display:none}}`;
document.head.append(st);
const sek=document.createElement('section');sek.className='band zk';sek.id='nar';
sek.innerHTML=`<div><nav class="pz" id="nzr" aria-label="Przypięte narzędzia"></nav>
<div id="nkl"><section class="pz" aria-label="Filtry narzędzi"><div class="hsc"><h2>Narzędzia</h2><input type="search" id="nzq" placeholder="Szukaj, np. ładownia, ceny" aria-label="Szukaj narzędzia"><label class="nzh"><input type="checkbox" id="nz5">Tylko z danymi 5.0</label><label class="nzh"><input type="checkbox" id="nzi">Bez instalacji</label><h3>Kategorie</h3><div id="nzc" role="group" aria-label="Kategorie"></div><p class="hmu dim" style="margin-top:16px">Adresy i wersje danych sprawdzono 23 grudnia 2026, przy Alpha 5.0.0. Strony społeczności są nieoficjalne.</p></div></section>
<section class="pz" aria-label="Lista narzędzi"><div class="nzt"><h2 id="nzn"></h2><span class="dim" id="nzs" role="status"></span></div><div class="hsc" id="nzl"></div></section>
<section class="pz" id="nz-s" aria-label="Wybrane narzędzie"><div class="hsc" id="nzd"></div></section></div></div>`;
($('pos')||$('han')).after(sek);

const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
const KEY='sc-panel-v1';let s={pins:['scmdb','cargodeck','uex','carborn','erkul','status'],cat:'all',f5:false,fw:false};
try{const o=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(o?.pins))s={...s,...o}}catch{}
if(!C[s.cat]&&s.cat!=='bad')s.cat='all';
const zapisz=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}},link='target="_blank" rel="noopener noreferrer"',wez=i=>T.find(t=>t.id===i);
// na wąskim ekranie szczegóły rozwijają się w wierszu, na szerokim mają własną kolumnę
const waski=matchMedia('(max-width:1179px)');let otw='';
const pin=t=>{const on=s.pins.includes(t.id),p=on?'Odepnij':'Przypnij';return `<button type="button" class="nzp" data-p="${t.id}" aria-pressed="${on}" aria-label="${p}: ${E(t.n)}" data-dym="${p}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg></button>`};
const otworz=(t,k)=>{const a=k&&t.k==='p'?'Strona pobierania':'Otwórz';return `<a class="btn ${k}" href="${E(t.u)}" ${link} aria-label="${a}: ${E(t.n)}">${a}</a>`};
function gora(){
  const p=s.pins.map(wez).filter(Boolean);
  $('nzr').innerHTML='<b>Przypięte</b>'+(p.map(t=>`<a style="--c:${C[t.c][1]}" href="${E(t.u)}" ${link}>${E(t.n)}</a>`).join('')||'<span>Kliknij znacznik przy narzędziu, a pojawi się tutaj.</span>');
}
function szczegoly(t){
  const inne=T.filter(x=>x.c===t.c&&x!==t).sort((a,b)=>(b.s==='ok')-(a.s==='ok')).slice(0,5);
  return `<div class="nzd" style="--c:${C[t.c][1]}"><span class="nzk">${E(C[t.c][0])}</span><h2 style="margin-top:6px">${E(t.n)}</h2><p>${E(t.d)}</p>${t.w?`<p class="nzu">${E(t.w)}</p>`:''}<div class="nza">${otworz(t,'main')}${pin(t)}</div>
<dl class="hdl"><div><dt>Aktualność</dt><dd class="nzv ${t.s}">${V[t.s]}</dd></div>${t.v?`<div><dt>Szczegóły wersji</dt><dd>${E(t.v)}</dd></div>`:''}<div><dt>Rodzaj</dt><dd>${R[t.k]}</dd></div><div><dt>Adres</dt><dd>${E(new URL(t.u).hostname.replace(/^www\./,''))}</dd></div></dl>
${inne.length?`<h3>Podobne narzędzia</h3><div class="nzm">${inne.map(x=>`<button type="button" data-o="${x.id}">${E(x.n)}<span class="nzv ${x.s}">${V[x.s]}</span></button>`).join('')}</div>`:''}</div>`;
}
function rysuj(){
  // ucięta końcówka słowa obsługuje polską odmianę
  const q=norm($('nzq').value.trim()).split(/\s+/).filter(Boolean).map(w=>w.length>5?w.slice(0,-2):w.length>3?w.slice(0,-1):w),ma=(...a)=>{const x=norm(a.join(' '));return q.every(w=>x.includes(w))};
  const hit=T.filter(t=>(!s.f5||t.s==='ok')&&(!s.fw||t.k==='w')&&ma(t.n,t.d,t.w,C[t.c][0])),zle=BAD.filter(b=>ma(...b)),l=hit.filter(t=>s.cat==='all'||t.c===s.cat),bad=s.cat==='bad';
  $('nzc').innerHTML=[['all','Wszystkie',hit.length,'var(--ink)'],...Object.entries(C).map(([k,v])=>[k,v[0],hit.filter(t=>t.c===k).length,v[1]]),['bad','Tych nie używaj',zle.length,'#ffb52e']].map(([k,n,i,c])=>`<button type="button" data-c="${k}" aria-pressed="${s.cat===k}" style="--c:${c}"><i></i>${E(n)}<span>${i}</span></button>`).join('');
  $('nkl').classList.toggle('zle',bad);$('nzn').textContent=bad?'Tych nie używaj':s.cat==='all'?'Wszystkie narzędzia':C[s.cat][0];
  $('nzs').textContent=bad?`Pozycje: ${zle.length}`:`Pokazano ${l.length} z ${T.length}`;
  const wyb=l.find(t=>t.id===s.sel)||l[0],ot=waski.matches?otw:wyb?.id;
  const wi=t=>`<div class="nzw${t.id===ot?' ot':''}"><div class="nzx"><button type="button" class="nzo" data-o="${t.id}" ${waski.matches?`aria-expanded="${t.id===ot}"`:`aria-pressed="${t.id===ot}"`}><span><b>${E(t.n)}</b><small>${E(t.d)}</small></span><span class="nzv ${t.s}">${V[t.s]}</span></button>${waski.matches&&t.id===ot?'':otworz(t,'')+pin(t)}</div>${waski.matches&&t.id===ot?szczegoly(t):''}</div>`;
  $('nzl').innerHTML=bad?`<p class="hmu dim" style="margin:8px 0 4px">Wciąż pojawiają się na listach poleceń, ale nie działają, są przestarzałe, prowadzą gdzie indziej albo nie dało się ich sprawdzić. Celowo nie mają linków.</p><ul id="nzb">${zle.map(b=>`<li><b>${E(b[0])}</b><span class="dim">${E(b[1])}</span></li>`).join('')}</ul>`
    :l.length?Object.keys(C).map(c=>{const g=l.filter(t=>t.c===c);return g.length?(s.cat==='all'?`<h3 class="nzg" style="--c:${C[c][1]}">${E(C[c][0])}</h3>`:'')+g.map(wi).join(''):''}).join(''):'<p class="hmu dim" style="margin-top:12px">Nic nie pasuje. Zmień szukane słowo albo wyłącz filtry.</p>';
  $('nzd').innerHTML=wyb?szczegoly(wyb):'';
}
$('nz5').checked=s.f5;$('nzi').checked=s.fw;
$('nzq').addEventListener('input',rysuj);waski.addEventListener('change',rysuj);
[['nz5','f5'],['nzi','fw']].forEach(([i,k])=>$(i).addEventListener('change',e=>{s[k]=e.target.checked;zapisz();rysuj()}));
sek.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const {c,p,o}=b.dataset,gdzie=b.closest('#nzd')?'#nzd':'#nzl';
  if(c){s.cat=c;zapisz();rysuj();$('nzl').scrollTop=0;$('nzc').querySelector(`[data-c="${c}"]`).focus({preventScroll:true})}
  else if(p){s.pins=s.pins.includes(p)?s.pins.filter(x=>x!==p):[...s.pins,p];zapisz();gora();rysuj();sek.querySelector(`${gdzie} [data-p="${p}"]`)?.focus({preventScroll:true})}
  else if(o){s.sel=o;otw=otw===o?'':o;zapisz();rysuj();$('nzd').scrollTop=0;const w=$('nzl').querySelector(`[data-o="${o}"]`);w?.focus({preventScroll:true});w?.scrollIntoView({block:'nearest'})}
});
gora();rysuj();
});
