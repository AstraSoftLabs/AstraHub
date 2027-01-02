// Zakładka „Handel” (2.0): zasoby w centrum uwagi, a z nich własna trasa z wieloma zakupami i sprzedażami.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H)return;
const {E,F}=H,last={},set=(id,h)=>{if(last[id]!==h){last[id]=h;$(id).innerHTML=h;return true}};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
const wiek=t=>{const h=(Date.now()-t)/36e5;return h<1?'przed chwilą':h<48?Math.round(h)+' h temu':Math.round(h/24)+' dni temu'};
// wiek własnych danych w dniach kalendarzowych, tak jak pamięta je gracz
const dni=t=>{const p=x=>new Date(x).setHours(0,0,0,0),n=Math.round((p(Date.now())-p(t))/864e5);return n<1?'dzisiaj':n<2?'wczoraj':n+' dni temu'};
const zegar=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),czas=s=>s<3600?Math.max(1,Math.round(s/60))+' min':Math.floor(s/3600)+' h '+Math.round(s%3600/60)+' min';
const zn=n=>(n>0?'+':n<0?'−':'')+F(Math.abs(Math.round(n))),pr=x=>(x>0?'+':x<0?'−':'')+Math.abs(Math.round(x))+'%',Cn=x=>F(Math.round(x));
const odm=(n,a,b,c)=>n===1?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;

const st=document.createElement('style');st.textContent=`
#zas,body[data-tab=zasoby]>#live{zoom:var(--sk)}body:not([data-tab=zasoby])>#zas{display:none}body[data-tab=zasoby].gra2>#live{display:block}
#zas.band>div{max-width:2260px;background:none;border:0;padding:0;border-radius:0}body[data-tab=zasoby]>#live>div{max-width:2260px}
.pz{background:var(--pan);border:1px solid #7d95d052;border-radius:12px}
#zst{display:flex;flex-wrap:wrap;align-items:center;gap:8px 28px;padding:12px 20px;margin-bottom:14px;font-size:16px;color:var(--dim)}#zst b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}#zst .kr{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:600}#zst .kr::before{content:'';width:11px;height:11px;border-radius:50%;background:#8895b8}#zst .kr.ok::before{background:#5fe3a1;box-shadow:0 0 0 4px #5fe3a130}#zst .kr.nie::before{background:#ffb52e}
#zst>span:empty{display:none}#zst .zl{color:#ff8a94;font-weight:600}#zce b{margin-left:4px;color:#5fe3a1!important}#zce.cz b{color:#ffb52e!important}#zce.zle b{color:#ff8a94!important}#zst .pr{margin-left:auto;display:flex;gap:8px}#zst button{border-width:1px;font-size:15px;min-height:38px;padding:4px 12px}
#zko{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1.12fr) minmax(0,1fr);gap:14px;align-items:start}#zko>section{padding:18px 20px;display:flex;flex-direction:column}#zko h2{margin:0;font-size:26px}
@media(min-width:1180px){#zko>section{height:calc((100dvh - var(--zg,146px))/var(--sk));min-height:480px}.zsc{overflow-y:auto;overscroll-behavior:contain;flex:1 1 0;margin-right:-12px;padding-right:12px;scrollbar-color:var(--line) #0000}}
@media(max-width:1179px){#zko{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#zt{grid-column:1/-1;order:-1}#zl .zsc{max-height:900px;overflow-y:auto}}
@media(max-width:760px){#zko{grid-template-columns:minmax(0,1fr)}#zst .pr{margin-left:0}#zl .zsc{max-height:520px}}
.zfi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px;margin:12px 0}.zfi label{font-size:14px}.zfi input,.zfi select{height:42px;font-size:16px}.zfi .sz{grid-column:1/-1}.zmi{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:0 20px;min-width:0}.zmi legend{padding:0;font-size:14px;color:var(--dim)}.zmi label{display:flex;gap:8px;align-items:center;min-height:32px;font-size:15px;color:var(--ink);cursor:pointer}.zfi .zmi input{width:20px;height:20px;margin:0;accent-color:var(--coral)}.zgs{display:flex;gap:8px;align-items:flex-end}.zgs label{flex:1;min-width:0}.zgs button{height:42px;min-height:42px;padding:4px 14px;border-width:1px;font-size:15px;white-space:nowrap}.zgs button[aria-pressed=true]{background:var(--cyan);border-color:var(--cyan);color:var(--dark)}.zgs button:disabled{opacity:.45;cursor:default}
.zcz{display:flex;flex-wrap:wrap;gap:4px 20px;margin-bottom:8px}.zcz label{display:flex;gap:8px;align-items:center;min-height:32px;font-size:15px;color:var(--ink);cursor:pointer}.zcz input{width:20px;height:20px;margin:0;accent-color:var(--coral)}
#zas table{margin:0;font-variant-numeric:tabular-nums}#zas thead th{position:sticky;top:0;z-index:1;background:#0a1022;padding:8px 10px 8px 0;font-size:14px}#zas th button{all:unset;cursor:pointer;color:inherit}#zas th button:hover,#zas th button[aria-pressed=true]{color:var(--ink)}#zas th button[aria-pressed=true]::after{content:' ↓'}#zas th button:focus-visible{outline:3px solid var(--cyan)}
#zas td{padding:0 10px 0 0}#ztb tr{cursor:pointer}#ztb td{height:50px;font-size:17px}#ztb tr:hover{background:#18244a99}#ztb tr.on{background:linear-gradient(90deg,#ff8f6b3d,#18244a80);box-shadow:inset 4px 0 var(--coral)}
#ztb td:first-child button{all:unset;cursor:pointer;display:block;width:100%;padding:5px 0 5px 12px;font-weight:600;line-height:1.2;box-sizing:border-box}#ztb td:first-child button:focus-visible{outline:3px solid var(--cyan);outline-offset:-3px}#ztb small{display:block;font-weight:400;font-size:13px;color:var(--dim)}#ztb td:nth-child(4){font-weight:700}
#zas .ja{color:#ffe32e;font-weight:700}#znz{font-size:14px;color:var(--dim);margin-right:auto;min-width:0;overflow-wrap:anywhere}#znz:empty{display:none}#znz b{color:var(--cyan)}#zpd{zoom:var(--pw);width:min(480px,calc((100vw - 24px)/var(--pw)));padding:20px 24px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,#18244a,#0c1430);color:var(--ink);box-shadow:0 12px 40px #000a}#zpd::backdrop{background:#02040cc8}#zpd h2{margin:0 0 14px;font-size:23px;line-height:1.2}#zpd input{width:100%}#zpd p{margin:12px 0 0;font-size:15px;line-height:1.4;max-width:none}#zpd div{margin-top:8px;padding:9px 14px;border-left:4px solid var(--cyan);background:#0a1126;border-radius:6px}#zpd div.st{border-left-color:#ffb52e}#zpd div b,#zpd div span{display:block;overflow-wrap:anywhere}#zpd div span{font-size:14px;color:var(--dim)}#zpd footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:20px}#zpd footer button{min-height:40px;padding:4px 16px;font-size:15px;border-width:1px}#zas .zrc span{display:block}#zas .gr{color:#ff9d45}#zas .zrc .gr{font-weight:700}#zs5 .uw{color:#ffb52e;font-weight:600}#zs5 .ok{color:#8ce6ba;font-weight:600}#zdt td{padding-top:7px;padding-bottom:7px}#zdt .his{min-height:0;border:0;background:none;padding:0;margin-top:3px;display:inline-block;vertical-align:middle;color:#ffe32e}#zdt .his svg{display:block}#zdt .hwk{margin:0}#zdt .hwk .tip{white-space:nowrap;max-width:none}#zdt .hwk .pk.na{stroke-width:14px}#zdt .hw td{height:auto;width:auto;padding:4px 0 14px}.hw svg{display:block;width:100%;height:120px}.hw p{font-size:13px;color:var(--dim);max-width:none;margin:0 0 6px}#zjm{border:1px solid #a98a5c;border-radius:10px;background:#2b2416b0;padding:10px 14px;margin:12px 0 4px;display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;gap:4px 16px;font-size:14px;color:var(--dim)}#zjm h3{grid-column:1/-1;margin:0;font-size:15px;color:#ffe32e}#zjm b{display:block;font-size:19px;line-height:1.2;color:#ffe32e;font-variant-numeric:tabular-nums;white-space:nowrap}@media(max-width:560px){#zjm{grid-template-columns:repeat(2,minmax(0,1fr))}}.ik{color:#ff9d7e}.is{color:var(--cyan)}
#zdn{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}#zdn .main{margin-left:auto}
.z3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 6px}.z3 div{border:1px solid var(--line);border-radius:10px;background:linear-gradient(180deg,#18244a,#0c1430);padding:10px 14px;font-size:14px;color:var(--dim)}.z3 b{display:block;font-size:27px;line-height:1.15;color:var(--ink);font-variant-numeric:tabular-nums}.z3 .sp{border-color:var(--coral)}.z3 .sp b{color:var(--coral)}
.zos{position:relative;height:64px;margin:12px 8px 4px}.zos::before{content:'';position:absolute;left:0;right:0;top:27px;height:2px;background:var(--line)}.zos .ro{position:absolute;top:24px;height:8px;background:#ff8f6b40}.zos i{position:absolute;width:13px;height:13px;margin-left:-6.5px;border-radius:50%;border:2px solid #080e20;box-sizing:content-box}.zos{outline-offset:6px;border-radius:4px;touch-action:pan-y}.zos i.na{box-shadow:0 0 0 3px var(--ink);z-index:1}
#zdy{position:fixed;top:0;left:0;z-index:50;pointer-events:none;box-sizing:border-box;zoom:var(--sk);width:max-content;max-width:330px;padding:12px 16px;border:1px solid var(--kd);border-radius:12px;background:linear-gradient(180deg,#1b2850,#0b1228);box-shadow:0 10px 30px #000b;color:var(--ink);font-size:15px;line-height:1.3;font-variant-numeric:tabular-nums}#zdy[hidden]{display:none}#zdy.k{--kd:#ff8f6b}#zdy.s{--kd:#7fe3ec}
#zdy>div{display:flex;align-items:baseline;gap:7px;color:var(--dim);white-space:nowrap}#zdy>div b{font-size:25px;line-height:1.1;color:var(--ink)}#zdy>div b.ja{color:#ffe32e;font-weight:700}#zdy>span{display:block;margin-bottom:2px;font-size:14px;font-weight:600;color:var(--kd)}#zdy ul{list-style:none;margin:8px 0 0;padding:0;border-top:1px solid var(--line)}#zdy li{padding-top:7px}#zdy li b{display:block;font-size:16px}#zdy small{display:block;font-size:14px;color:var(--dim)}#zdy .ja{font-weight:400;color:#ffe32e}
.zos i.k{top:7px;background:#ff8f6b}.zos i.s{top:33px;background:#7fe3ec}.zos span{position:absolute;bottom:-6px;font-size:13px;color:var(--dim)}
.zle2{display:flex;gap:18px;font-size:14px;color:var(--dim);margin:8px 0 2px}.zle2 i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:7px}
#zma{margin-left:auto;min-height:36px;padding:3px 12px;font-size:15px;border-width:1px}#zma[hidden]{display:none}.zdz{margin-top:16px}.zdz h3{margin:0 0 2px;font-size:19px}.zdz td{height:52px;font-size:16px;line-height:1.25}.zdz td b{font-weight:600}.zdz small{display:block;font-size:13px;color:var(--dim)}.zdz td:last-child{padding:0;width:1%}.zdz td button{min-height:38px;padding:4px 12px;border-width:1px;font-size:15px;white-space:nowrap}.zdz tr.tu td:first-child b::after{content:'tu jesteś';margin-left:8px;font-size:12px;font-weight:500;color:var(--cyan);border:1px solid #3c7f8c;border-radius:99px;padding:1px 8px;white-space:nowrap}.zdz .brak{color:#ffb52e}.zdz tr.pu{opacity:.6}
.zpu{color:var(--dim);padding:22px 0}
#ztn{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between}
#zts{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:1px 12px;margin:0 0 10px;padding:6px 12px;border:1px solid var(--coral);border-radius:10px;background:linear-gradient(90deg,#ff8f6b24,#0000 60%),#0f1836}#zts div{font-size:13px;color:var(--dim);white-space:nowrap}#zts b{margin-left:5px;font-size:16px;color:var(--ink);font-variant-numeric:tabular-nums}#zts div:first-child b{color:var(--coral);font-size:19px}#zts p{flex:1 0 100%;font-size:13px;line-height:1.35;color:var(--dim)}#zts p.warn{color:var(--sand)}
.zkn{margin-top:14px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 12px;margin-bottom:10px}.zkn label{font-size:14px}.zkn input,.zkn select{height:42px;font-size:16px}
.zpr{list-style:none;margin:0;padding:0}.zpr>li{border:1px solid var(--line);border-radius:12px;background:linear-gradient(180deg,#121c3d,#0c1430);padding:10px 14px 12px}.zpr>li.ter{border-color:var(--coral)}#zt .zpe{display:flex;width:max-content;align-items:center;gap:8px;margin:0 0 10px;min-height:28px;font-size:15px;color:var(--ink);cursor:pointer}#zt .zpe[hidden]{display:none}#zt .zpe input{width:20px;height:20px;min-height:0;margin:0;accent-color:var(--coral)}.zpr>li.got{opacity:.65}.zpr>li.tuj{opacity:1;box-shadow:inset 4px 0 0 var(--cyan)}.zpr .tuz{display:inline-block;vertical-align:2px;margin-left:8px;font-size:12px;line-height:1.5;font-weight:500;color:var(--cyan);border:1px solid #3c7f8c;border-radius:99px;padding:1px 8px;white-space:nowrap}
.zpr .lot{border:0;background:none;padding:4px 14px;font-size:14px;color:var(--dim);display:flex;gap:10px;align-items:center}.zpr .lot::before{content:'';width:2px;height:24px;background:var(--line);margin-left:12px}
.zph{display:flex;align-items:center;gap:10px}.zph>span{display:grid;place-items:center;width:28px;height:28px;flex:none;border-radius:50%;background:var(--line);font-weight:700;font-size:15px}.ter .zph>span{background:var(--coral);color:var(--dark)}.got .zph>span{background:#1c4a4f;color:var(--cyan)}.zph h3{margin:0;font-size:18px;line-height:1.2}.zph h3 small{font-weight:400;font-size:13px;color:var(--dim);margin-left:8px}.zph h3{min-width:0}.zph div{margin-left:auto;display:flex;flex:none}
.zpr .mb{min-height:34px;width:34px;padding:0;border-color:#0000;color:var(--dim);font-size:18px}.zpr .mb:disabled{opacity:.25}.chw{flex:none;display:grid;place-items:center;width:22px;height:34px;margin:0 -6px 0 -8px;cursor:grab;touch-action:none;border-radius:6px}.chw:hover{background:var(--up)}.chw svg{width:11px;height:19px;fill:none;stroke:var(--dim);stroke-width:2.6;stroke-linecap:round}.zpr li.cia{position:relative;z-index:3;opacity:.92;box-shadow:0 12px 30px #000c;border-color:var(--cyan);cursor:grabbing}.zpr li.przed{box-shadow:0 -4px 0 0 var(--cyan)}.zpr li.za{box-shadow:0 4px 0 0 var(--cyan)}.zpr .co{min-height:34px;padding:2px 10px;border-width:1px;font-size:14px;color:var(--dim);white-space:nowrap}
.zop{display:grid;grid-template-columns:80px minmax(0,1fr) 72px minmax(62px,auto) auto;gap:4px 9px;align-items:center;border-top:1px solid var(--line);margin-top:8px;padding-top:8px;font-size:16px}.zop>b{line-height:1.2}.zop>b small{display:block;font-weight:400;font-size:13px;color:var(--dim)}.zop input{height:36px;padding:0 8px;font-size:16px;text-align:right}.zop .kw{text-align:right;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.2}.zop .kw small{display:block;font-weight:400;font-size:13px;color:var(--dim)}.zop .ak{display:flex;justify-content:flex-end}.zop p{grid-column:1/-1;font-size:14px;line-height:1.35;color:var(--sand);max-width:none}.zop u{text-decoration:none;color:var(--cyan)}.zop .il{text-align:right}
.zty{display:inline-block;border-radius:4px;padding:3px 9px;font-size:14px;font-weight:700;color:var(--dark);background:#ff8f6b;text-align:center}.zty.s{background:var(--cyan)}
.zla{margin-top:8px;font-size:13px;color:var(--dim)}.zla i{display:block;height:7px;margin-top:4px;border-radius:2px;background:linear-gradient(90deg,var(--cyan) var(--q),#33446f var(--q))}
.zdo{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.zdo button{min-height:38px;border-width:1px;font-size:15px;padding:4px 12px}
#pal{display:grid;align-content:center;gap:5px;height:36px;padding:0 9px;border:1px solid var(--line);border-radius:8px;font-size:12px;line-height:11px;font-weight:700;color:var(--ink);transition:background-color .3s}#pal[hidden]{display:none}#dym:has(.dpa){width:310px;padding:14px 16px;white-space:normal}.dpa{display:grid;grid-template-columns:1fr auto;gap:5px 14px;align-items:baseline}.dpa span b{display:inline-block;width:16px;color:var(--cyan)}.dpa>b{font-size:18px;text-align:right}.dpa i{grid-column:1/-1;height:7px;margin-bottom:8px;border-radius:4px;background:linear-gradient(90deg,var(--k,#fff) var(--q),#33446f var(--q))}#dym p{margin:6px 0 0;padding-top:8px;border-top:1px solid var(--line);font-size:14px;color:var(--dim);max-width:none}#dym p+p{border:0;padding-top:0}#dym .dpu{font-size:15px;font-weight:600}#dym .zl{color:#ff8087}#dym .uw{color:#ffb35c}#dym small{display:block;margin-top:8px;font-size:13px;color:var(--dim)}#pal span{display:grid;grid-template-columns:10px 64px;gap:6px;align-items:center}#zk #pal i{display:block;width:auto;height:6px;margin:0;border-radius:3px;background:linear-gradient(90deg,var(--k,#fff) var(--q),#33446f var(--q))}#pal.dawne:not(.brak){opacity:.45}#pal.brak{background:#c4202f;border-color:#ff7a84;color:#fff}#zk #pal.brak i{background:linear-gradient(90deg,#fff var(--q),#6d0f19 var(--q))}@media(max-width:760px){#pal span{grid-template-columns:10px 34px}}#cgb{display:flex;align-items:center;gap:7px;min-height:36px;padding:0 10px;border:1px solid var(--line);border-radius:8px;color:var(--ink);font-size:14px;font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums;background:linear-gradient(90deg,var(--cyan) var(--q,0%),#33446f var(--q,0%)) 0 100%/100% 3px no-repeat}#cgb[hidden]{display:none}#cgb:hover{background-color:var(--up)}#cgb svg{width:20px;height:20px;fill:none;stroke:var(--dim);stroke-width:2;stroke-linejoin:round}@media(max-width:760px){#cgb span{display:none}#cgb{padding:0 9px}}#upg{border-bottom:1px solid var(--line);padding:9px 0}#upg>b{display:block;font-size:15px;line-height:1.3;color:var(--ink)}#upg small{display:block;font-size:13px;line-height:1.35;color:var(--dim)}#ustaw #upg label{display:flex;align-items:center;gap:8px;margin:6px 0 0 18px;font-size:15px;color:var(--ink)}#upg label i{width:12px;height:12px;border-radius:3px;flex:none}#upg label span{flex:1}#ustaw #upg input{width:64px;height:32px;min-height:0;padding:0 6px;font-size:15px;border-width:1px;border-radius:6px;margin:0}#zcgp label{margin-top:14px}#cgs{width:100%}#cgi{font-size:14px;line-height:1.4;color:var(--dim);margin:8px 0 0;max-width:none}#cgi b{color:var(--ink)}#cgw{margin-top:10px;min-height:38px;padding:4px 14px;font-size:15px}#cgw[hidden]{display:none}#zcg{padding-top:14px}#cgk{display:flex;gap:10px;margin-top:10px}#cgk button{min-height:38px;padding:4px 14px;font-size:15px}#cgk [hidden]{display:none}#cgm{font-size:14px;color:var(--sand);margin:8px 0 0}#cgm:empty{display:none}#zcg .xus{all:unset;box-sizing:border-box;cursor:pointer;width:30px;height:30px;line-height:28px;text-align:center;font-size:20px;color:var(--dim);border-radius:6px}#zcg .xus:hover{color:#ff8087;background:#ff808722}#zcg .xus:focus-visible{outline:3px solid var(--cyan)}#zcg .str{font-size:14px}#zcg .str button{min-height:30px;padding:2px 10px;font-size:13px;margin-left:4px}#zcs{padding-top:14px}#zcs h3{margin:0;font-size:24px;font-variant-numeric:tabular-nums}#zcs i.pa{display:block;height:7px;margin:6px 0 8px;border-radius:2px;background:linear-gradient(90deg,var(--cyan) var(--q),#33446f var(--q))}#zcg table{width:100%}#zcg th{position:static;background:none;padding:2px 10px 2px 0}#zcg td{height:38px;font-size:16px;line-height:1.2}#zcg td small.sks{color:var(--dim)}#zcg td small{display:block;font-size:13px;color:var(--sand)}#zcg :is(th,td):last-child{padding-right:0}#zcg .nz{color:var(--sand)}#zcg tr.nie td:not(:first-child){opacity:.55}#zcg p{font-size:13px;color:var(--dim);margin-top:6px;max-width:none}
#ztz{list-style:none;margin:0;padding:0}#ztz li{display:flex;align-items:center;gap:6px 8px;border:1px solid var(--line);border-radius:10px;background:linear-gradient(180deg,#121c3d,#0c1430);padding:8px 12px;margin-bottom:8px}#ztz li.pu{color:var(--dim)}#ztz li{flex-wrap:wrap}#ztz li>div{flex:1}#ztz .zw{flex:1 0 100%;display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px;margin:0}#ztz .zw div{white-space:nowrap}#ztz .zw dt{font-size:12px;line-height:1.3;color:var(--dim)}#ztz .zw dd{margin:0;font-size:15px;font-weight:700;line-height:1.25;font-variant-numeric:tabular-nums}#ztz .zw dd.plus{color:var(--cyan)}#ztz .zw dd.min{color:#ff9d9d}#ztz p{flex:1 0 100%;margin:0;font-size:13px;line-height:1.3;color:var(--sand);max-width:none}#ztz b,#ztz span,#ztz small{display:block;line-height:1.3}#ztz b{font-size:15px}#ztz small{font-size:13px;color:var(--dim)}#ztz .main{min-height:32px;padding:2px 12px;font-size:14px}#ztz .mb{min-height:32px;width:28px;padding:0;border-color:#0000;color:var(--dim);font-size:20px}#ztw{min-height:24px;font-size:15px;color:var(--sand)}#ztw button{min-height:32px;border-width:1px;padding:2px 10px;margin-left:8px;font-size:14px}.uch[data-szuf=ztras]{padding:16px 5px;font-size:15px;line-height:1.3}#ztg [data-szuf]{display:none}@media(max-width:900px){.uch[data-szuf=ztras]{display:none}#ztg [data-szuf]{display:inline-flex}}
.prl{border:1px dashed var(--cyan);border-radius:99px;padding:2px 12px;font-size:14px;color:var(--cyan)}#ztr>.prl{display:inline-block;margin:0 0 4px}
#ztm{min-height:24px;margin-top:8px;font-size:15px;color:var(--sand)}#ztm button{min-height:30px;border-width:1px;padding:2px 10px;margin-left:8px;font-size:14px}
@media(min-width:561px){.zop.zr{grid-template-columns:auto minmax(0,1fr) auto auto auto}}@media(max-width:560px){.zop{grid-template-columns:76px minmax(0,1fr) 68px}.zop .il,.zop input{grid-column:1/3}.zop .kw{grid-column:3}.zop .ak{grid-column:3;grid-row:1}}`;
document.head.append(st);

const sek=document.createElement('section');sek.className='band zk';sek.id='zas';
sek.innerHTML=`<div>
<div class="pz" id="zst"><span class="kr" id="zs0"></span><span id="zs1"></span><span id="zs2"></span><span id="zs3"></span><span id="zs5" role="status"></span><span class="pr"><button type="button" id="zki" aria-pressed="false" data-dym="Gdy otworzysz kiosk w grze, panel odczyta z ekranu, ile towaru jest na stanie. Zrzut zostaje na tym komputerze i jest od razu kasowany.">Odczyt kiosku</button><button type="button" id="zce">Odśwież ceny</button></span></div>
<div id="zko">
<section class="pz" id="zl" aria-labelledby="zlh"><h2 id="zlh">Zasoby</h2>
<div class="zfi"><label for="zq">Szukaj zasobu<input id="zq" type="search" autocomplete="off" placeholder="np. Laranite"></label>
<label for="zsy">Układ<select id="zsy"><option>Stanton</option><option>Pyro</option><option>Nyx</option><option value="">Wszystkie</option></select></label>
<fieldset class="sz zmi" id="zmi"><legend>Miejsca</legend><label><input type="checkbox" value="st">Stacje</label><label><input type="checkbox" value="pl">Placówki</label><label><input type="checkbox" value="mi">Miasta</label></fieldset>
<div class="sz zgs"><label for="zgd">Co kupię na stacji<select id="zgd"></select></label><button type="button" id="ztu" aria-pressed="false">Tu jestem</button><button type="button" id="ztc" data-dym="Ustaw dowolną stację">Wyczyść</button></div></div>
<div class="zcz"><label><input type="checkbox" id="zpa">Także bez pary kupno–sprzedaż</label><label><input type="checkbox" id="zni">Także ryzykowne</label><label><input type="checkbox" id="zja"> Tylko moje</label></div>
<div class="zsc"><table><thead><tr>${[['n','Zasób'],['k','Śr. kupno'],['s','Śr. sprzedaż'],['r','Spread'],['z','Za ładunek']].map(([k,n],i)=>`<th${i?' class="r"':' style="padding-left:12px"'}><button type="button" data-so="${k}">${n}</button></th>`).join('')}</tr></thead><tbody id="ztb"></tbody></table><p class="zpu" id="zlp" hidden></p></div>
<p class="dim" id="zli" style="font-size:14px;margin-top:10px"></p></section>
<section class="pz" id="zd" aria-live="off"><div id="zdt" class="zsc"></div></section>
<section class="pz" id="zt" aria-labelledby="zth"><div id="ztn"><h2 id="zth">Twoja trasa</h2><span id="znz"></span><button type="button" id="zma" data-a="mapa" data-dym="Pokaż tę trasę na mapie" hidden>Na mapie</button><div class="flex" id="ztg" style="gap:8px"></div></div>
<div class="zkn"><label for="zsk">Statek<select id="zsk"></select></label><label for="zbu">Budżet aUEC<input id="zbu" inputmode="numeric" autocomplete="off"></label></div>
<p class="uw" id="zsp" hidden>Wybierz statek, którym latasz. Do tego czasu trasy liczą się dla przykładowej ładowni 192 SCU.</p>
<label class="zpe" id="zpe" data-dym="Po ostatnim przystanku panel sam zaczyna następny kurs od pierwszego. Trasa, która kończy się tam, gdzie się zaczyna, jest pętlą od razu." hidden><input type="checkbox" id="zpt">Pętla</label>
<div class="zsc"><div id="ztr"></div></div><p id="ztm" role="status"></p></section>
</div></div>`;
$('live').after(sek);
// zapisane trasy: panel wysuwany z prawej
const szt=H.szuflada('ztras','p','560px','Zapisane trasy','<ul id="ztz"></ul><p id="ztw" role="status"></p>');

// ---------- ustawienia i dane
let U={sys:'Stanton',mi:null,rd:null,so:'z',pa:false,ni:false,ja:false,gd:'',c:null};try{U={...U,...JSON.parse(localStorage.getItem('sc-zasoby')||'{}')}}catch{}
const zapU=()=>{try{localStorage.setItem('sc-zasoby',JSON.stringify(U))}catch{}};
let his=null,kioT=0,ileG=-1,D=null,W=null,kiedy=0,trwa=false,blad='',Z=[];
// rodzaje miejsc: st = stacje, pl = placówki, mi = miasta; bez własnego wyboru obowiązuje starsze ustawienie
const miejsca=()=>U.rd||['st'],aktywna=()=>document.body.dataset.tab==='zasoby';
const pas=(t,m=miejsca())=>t&&(!U.sys||t.sys===U.sys)&&m.includes(t.rodz);
const tuH=()=>{const l=C.live;return l?.status==='ok'&&l.loc?.h?.length>1?norm(l.loc.h.slice(1).join(' ')).replace(/[^a-z0-9]/g,''):''};
const tuT=t=>{const h=tuH(),k=x=>norm(x).replace(/\(.*\)/,'').replace(/[^a-z0-9]/g,'');return !!h&&!['stanton','pyro','nyx'].some(u=>u!==norm(t.sys)&&norm(C.live.loc.h[0]).startsWith(u))&&(h.includes(k(t.pelna))||(k(t.n).length>4&&h.includes(k(t.n))))};
// miejsce, w którym stoi gracz: w mieście z kilkoma sklepami to z największym wyborem towarów, które ktoś skupuje w tym układzie
const tuM=()=>{if(!D||!tuH())return null;const gr=Date.now()-7*864e5,sk=new Set(D.O.filter(o=>!o.kup&&o.cAt>=gr).map(o=>D.T[o.t]?.sys+o.c));
  return Object.values(D.T).filter(tuT).map(t=>{const l=D.O.filter(o=>o.kup&&o.t===t.id);return {t,n:l.length,h:l.filter(o=>o.cAt>=gr&&sk.has(t.sys+o.c)).length}}).filter(x=>x.n).sort((a,b)=>b.h-a.h||b.n-a.n)[0]?.t||null};
async function pobierz(sila){
  if(trwa||!sila&&D?.at&&Date.now()-kiedy<6e4&&ileG===H.G.length)return;trwa=true;ileG=H.G.length;
  try{const j=await C.api('/api/zasoby');blad=j.blad?(j.at?'UEX teraz nie odpowiada, pokazuję zapisane ceny. ':'Nie udało się pobrać cen. Spróbuję ponownie za minutę.'):'';D=j}
  catch(e){blad=e.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':'Nie udało się pobrać cen. Spróbuję ponownie za minutę.'}
  kiedy=Date.now();trwa=false;licz();lista();szczegol();
}
const sr=l=>l.reduce((a,o)=>a+o.cena,0)/l.length;
// średnie liczą się tylko z miejsc pasujących do filtrów i ze zgłoszeń z ostatnich 7 dni
function licz(){
  najP.clear();if(!D)return;const w={},gr=Date.now()-7*864e5;
  for(const o of D.O){if(!pas(D.T[o.t])||o.cAt<gr)continue;const x=w[o.c]??={c:o.c,...D.C[o.c],K:[],S:[]};(o.kup?x.K:x.S).push(o)}
  Z=Object.values(w).map(x=>{x.K.sort((a,b)=>a.cena-b.cena);x.S.sort((a,b)=>b.cena-a.cena);x.k=x.K.length?sr(x.K):null;x.s=x.S.length?sr(x.S):null;x.r=x.k&&x.s?x.s-x.k:null;x.p=x.r==null?null:x.r/x.k*100;x.b=para(x);x.z=x.b?x.b.z:null;x.stan=x.K.reduce((a,o)=>a+(o.ile||0),0);return x});
}
// przykład na czas samouczka: tylko to, czego gracz jeszcze nie ma (zasób, trasa, licznik); żyje w pamięci strony i nic nie zapisuje
let PR=null,chcePR=false;const wybC=()=>PR?.c??U.c,wT=()=>W;
// tylkoTrasa: dla samouczka mapy, bez przykładowego licznika
async function przyklad(wl,tylkoTrasa){
  chcePR=wl;if(!wl){if(PR){PR=null;lista();szczegol();rysuj();timer()}return}
  for(let i=0;!D&&chcePR&&i<20;i++){await pobierz(true);if(!D)await new Promise(r=>setTimeout(r,500))}
  if(PR||!D||!chcePR)return;const p=PR={bez:tylkoTrasa},moj=Z.find(x=>x.c===U.c),x=moj?.b?moj:Z.filter(x=>x.b&&!x.zle).sort((a,b)=>b.z-a.z)[0];
  if(!moj&&x)p.c=x.c;lista();szczegol();timer();
  // odległości serwer dopytuje w tle, więc przez chwilę trasa jest liczona ponownie
  for(let i=0;x&&PR===p&&!plan().p.length&&i<12;i++){try{const j=await C.api(`/api/plan?budzet=10000000000&przyklad=${x.c},${x.b.k.t},${x.b.s.t}`);
    if(PR===p&&j.p?.length===2&&!plan().p.length){p.W=j;p.p={n:'',od:null,p:j.p.map(s=>({t:s.t,op:s.op}))};rysuj()}if(!j.licze)break}catch{}await new Promise(r=>setTimeout(r,4e3))}
}
function lista(){
  if(!D){set('ztb','');$('zlp').hidden=false;$('zlp').textContent=blad||'Pobieram ceny…';return}
  const st=Object.values(D.T).filter(t=>pas(t)&&D.O.some(o=>o.kup&&o.t===t.id)).sort((a,b)=>a.n.localeCompare(b.n,'pl-PL'));
  if(document.activeElement!==$('zgd')){set('zgd','<option value="">dowolna stacja</option>'+st.map(t=>`<option value="${t.id}">${E(t.n)}${tuT(t)?' (tu jesteś)':''}</option>`).join(''));$('zgd').value=st.some(t=>t.id===+U.gd)?U.gd:''}
  const tu=tuM(),wyb=!!(tu&&U.gd&&D.T[U.gd]&&tuT(D.T[U.gd])),bt=$('ztu');$('ztc').disabled=!$('zgd').value;bt.disabled=!tu;bt.setAttribute('aria-pressed',String(wyb));
  bt.dataset.dym=tu?(wyb?'Kliknij, aby wrócić do dowolnej stacji.':`Pokaż, co kupisz tutaj: ${tu.n}`):tuH()?'W tym miejscu nie kupisz towarów.':'Nie wiem, gdzie jesteś. Uruchom grę i poczekaj, aż panel się połączy.';
  const q=norm($('zq').value.trim()),g=+$('zgd').value,w=Z.filter(x=>(!U.ja||D.ja?.[x.c])&&(q||U.ja||U.pa||(x.K.length&&x.S.length))&&(U.ni||U.ja||!x.zle)&&(!q||norm(x.n).includes(q))&&(!g||x.K.some(o=>o.t===g)));
  w.sort((a,b)=>U.so==='n'?a.n.localeCompare(b.n,'pl-PL'):(b[U.so]??-1e12)-(a[U.so]??-1e12));
  set('ztb',w.map(x=>`<tr data-c="${x.c}"${x.c===wybC()?' class="on"':''}><td><button type="button"${x.c===wybC()?' aria-current="true"':''}>${E(x.n)}<small>${x.zle?(x.il?'nielegalny · ':'ryzykowny · '):''}${x.K.length?`na stanie ${F(x.stan)} SCU`:'tylko skup'}${D.ja?.[x.c]?.zysk!=null?` · <span class="ja">Ty: ${zn(D.ja[x.c].zysk/D.ja[x.c].zq)} na SCU, ${dni(D.ja[x.c].at)}</span>`:''}</small></button></td><td class="r">${x.k?Cn(x.k):'–'}</td><td class="r">${x.s?Cn(x.s):'–'}</td><td class="r ${x.r>0?'plus':x.r<0?'minus':''}">${x.r==null?'–':`${zn(x.r)}<small>${pr(x.p)}</small>`}</td><td class="r" data-dym="${x.b?E(`${D.T[x.b.k.t].n} → ${D.T[x.b.s.t].n}, ${F(x.b.q)} SCU`):''}">${x.z?F(Math.round(x.z/1e3))+' tys.':'–'}</td></tr>`).join(''));
  $('zlp').hidden=!!w.length;$('zlp').textContent=!miejsca().length?'Zaznacz co najmniej jeden rodzaj miejsc: stacje, placówki albo miasta.':q?'Nie ma takiego zasobu przy tych filtrach. Zmień układ albo miejsca.':g&&!U.ja&&Z.some(x=>x.K.some(o=>o.t===g))?'Towarów z tej stacji nie sprzedasz w wybranych miejscach albo są ryzykowne. Zobaczysz je po zaznaczeniu pól powyżej.':'Przy tych filtrach nie ma żadnego zasobu.';
  $('zlh').textContent=`Zasoby (${w.length})`;
  sek.querySelectorAll('[data-so]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.so===U.so)));
  set('zli',E(blad)+(D.at?`„Za ładunek” to zysk z najlepszej pary dla Twojego statku. <span class="ja">Na żółto: Twoje transakcje</span>, ceny uwzględniają te z 7 dni. Średnie z miejsc pasujących do filtrów, zgłoszenia z 7 dni. Ceny pobrane ${wiek(D.at)}.`:''));
}
// ---------- wybrany zasób
const zysk1=(k,s,cap)=>{const q=Math.min(cap,k.ile??cap,s.ile??cap);return {k,s,q,z:q*(s.cena-k.cena)}};
const para=x=>{const cap=H.statek().cap;let w=null;for(const k of x.K)for(const s of x.S)if(k.t!==s.t&&D.T[k.t].sys===D.T[s.t].sys){const z=zysk1(k,s,cap);if(z.z>0&&(!w||z.z>w.z))w=z}return w};
// najlepsze ładunki dla dowolnego statku, przy filtrach z tej zakładki; bez towarów ryzykownych i skrzyń, których statek nie mieści
const najP=new Map();
function naj(cap,box){
  const k=cap+'-'+box;if(najP.has(k))return najP.get(k);const w=[];
  if(cap>0)for(const x of Z){if(x.zle)continue;let b=null;
    for(const o of x.K){if(box&&o.r?.length&&Math.min(...o.r)>box)continue;for(const s of x.S)if(o.t!==s.t&&D.T[o.t].sys===D.T[s.t].sys){const q=zysk1(o,s,cap);if(q.z>0&&(!b||q.z>b.z))b=q}}
    if(b)w.push({c:x.c,n:x.n,...b})}
  w.sort((a,b)=>b.z-a.z);if(D)najP.set(k,w);return w;
}
// Potencjalny zysk statku z historii gracza: jego średni zysk na SCU × ładownia, ale nie więcej, niż bywa towaru na jednej stacji.
// Dostępność to średnia ze skanów kiosku na najlepiej zaopatrzonej stacji, a bez skanów średnia ze zgłoszeń UEX. Wygrywa towar, który daje temu statkowi najwięcej.
const sre=a=>a.reduce((x,y)=>x+y,0)/a.length;let hisD=null,hisL=[];
function potencjal(cap,box){
  if(!D||!(cap>0))return null;
  if(hisD!==D){hisD=D;hisL=[];for(const c in D.ja||{}){const j=D.ja[c],K=D.O.filter(o=>o.kup&&o.c===+c);if(!(j.zq>0&&j.zysk>0)||!D.C[c])continue;
    const sk=K.filter(o=>o.odc?.h?.length).map(o=>sre(o.odc.h.map(h=>h[1]))),ue=K.filter(o=>o.ile!=null).map(o=>o.ile);
    hisL.push({n:D.C[c].n,na:j.zysk/j.zq,dost:sk.length?Math.max(...sk):ue.length?sre(ue):Infinity,skan:!!sk.length,min:Math.min(...K.map(o=>o.r?.length?Math.min(...o.r):0))})}}
  let w=null;for(const x of hisL){if(box&&x.min>box&&x.min<1/0)continue;const q=Math.min(cap,Math.round(x.dost)),z=q*x.na;if(z>0&&(!w||z>w.z))w={z,q,n:x.n,skan:x.skan,ogr:q<cap}}
  return w;
}
// historia własnych odczytów: schodki, bo stan zna się tylko w chwili wizyty
const dt=t=>new Date(t).toLocaleString('pl-PL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
function schodki(h,w,wy,m){const t0=h[0][0],t1=Math.max(h.at(-1)[2],t0+1),mx=Math.max(1,...h.map(x=>x[1])),X=t=>m+(t-t0)/(t1-t0)*(w-2*m),Y=q=>wy-m-q/mx*(wy-2*m);
  return {mx,X,Y,d:h.map(([a,q,b],i)=>`${i?'L':'M'}${X(a).toFixed(1)} ${Y(q).toFixed(1)}L${X(b).toFixed(1)} ${Y(q).toFixed(1)}`).join('')}}
const mini=o=>{const s=schodki(o.odc.h,64,18,2);return `<button type="button" class="his" data-his="${o.t}" aria-expanded="${his===o.t}" aria-label="Pokaż, jak zmieniał się stan"><svg width="64" height="18" aria-hidden="true"><path d="${s.d}" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>`};
function duzy(o){const h=o.odc.h,s=schodki(h,600,120,10),q=h.map(x=>x[1]);
  return `<tr class="hw"><td colspan="4"><p><span class="ja">Twoje odczyty: ${h.length}</span>, od ${F(Math.min(...q))} do ${F(s.mx)} SCU, ${dt(h[0][0])} – ${dt(h.at(-1)[2])}</p><div class="wk hwk"><svg viewBox="0 0 600 120" preserveAspectRatio="none" role="img" tabindex="0" aria-label="Stan w czasie"><path d="M10 110H590M10 10H590" stroke="#33446f" vector-effect="non-scaling-stroke"/><path d="${s.d}" fill="none" stroke="#ffe32e" stroke-width="2" vector-effect="non-scaling-stroke"/>${h.map(([a,q])=>`<path class="pk" d="M${s.X(a).toFixed(1)} ${s.Y(q).toFixed(1)}h.01" stroke="#ffe32e" stroke-width="9" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join('')}<path class="kr" stroke="#b3c0e0" vector-effect="non-scaling-stroke" visibility="hidden"/></svg><div class="tip" role="status" hidden></div></div><p>Ostatnie: ${h.slice(-5).reverse().map(([a,q,b])=>`${dt(b)} <b class="ja">${F(q)} SCU</b>`).join(' · ')}</p></td></tr>`}
// dymek taki jak na pozostałych wykresach: najbliższy odczyt, pionowa linia i strzałki na klawiaturze
let hwI=-1;
const hwCh=()=>{hwI=-1;const w=$('zdt').querySelector('.hwk');if(!w)return;w.querySelector('.tip').hidden=true;w.querySelector('.kr').setAttribute('visibility','hidden');w.querySelector('.na')?.classList.remove('na')};
const hwO=()=>osX?.K.find(o=>o.t===his)?.odc?.h;
function hwPok(i){
  const w=$('zdt').querySelector('.hwk'),h=hwO();if(!w||!h?.[i])return;hwCh();hwI=i;
  const s=schodki(h,600,120,10),[a,q,b]=h[i],r=i?q-h[i-1][1]:null,tip=w.querySelector('.tip'),svg=w.firstChild,W=svg.clientWidth,H0=svg.clientHeight,x=s.X(a)/600*W,y=s.Y(q)/120*H0,kr=w.querySelector('.kr');
  tip.innerHTML=`<b>${F(q)} SCU</b>${dt(a)}${b-a>6e4?`<br>bez zmian do ${dt(b)}`:''}${r==null?'':`<br>${r?zn(r)+' SCU od poprzedniego odczytu':'tyle, co poprzednio'}`}`;tip.hidden=false;
  tip.style.transform=`translate(${Math.max(0,Math.min(W-tip.offsetWidth,x>W/2?x-tip.offsetWidth-12:x+12))}px,${Math.max(0,Math.min(H0-tip.offsetHeight,y-tip.offsetHeight/2))}px)`;
  kr.setAttribute('d',`M${s.X(a).toFixed(1)} 10V110`);kr.setAttribute('visibility','visible');w.querySelectorAll('.pk')[i].classList.add('na');
}
$('zdt').addEventListener('pointermove',e=>{
  const g=e.target.closest?.('.hwk svg'),h=g&&hwO();if(!h){if(hwI>=0)hwCh();return}
  // odczyty z tej samej wizyty leżą prawie jeden nad drugim, więc trochę liczy się też wysokość
  const s=schodki(h,600,120,10),k=g.getBoundingClientRect(),od=([a,q])=>Math.hypot(s.X(a)/600*k.width+k.left-e.clientX,(s.Y(q)/120*k.height+k.top-e.clientY)*.4);
  let b=0;h.forEach((p,i)=>{if(od(p)<od(h[b]))b=i});if(b!==hwI||$('zdt').querySelector('.hwk .tip').hidden)hwPok(b)});
$('zdt').addEventListener('pointerleave',hwCh);$('zdt').addEventListener('focusout',hwCh);
$('zdt').addEventListener('keydown',e=>{if(!e.target.matches('.hwk svg'))return;if(e.key==='Escape')return hwCh();const d={ArrowRight:1,ArrowLeft:-1}[e.key],h=hwO();if(!d||!h)return;e.preventDefault();hwPok(Math.max(0,Math.min(h.length-1,hwI<0?(d>0?0:h.length-1):hwI+d)))});
let osX=null;
function szczegol(){
  if(dyK&&osX)setTimeout(()=>{if(dyK&&!dyK.isConnected)dyCh()});
  if(!D)return set('zdt','<p class="zpu">Tu zobaczysz, gdzie kupić i sprzedać wybrany zasób.</p>');
  const x=Z.find(x=>x.c===wybC());
  if(!x)return set('zdt',`<p class="zpu">${U.c&&D.C[U.c]?`${E(D.C[U.c].n)}: brak ofert przy tych filtrach. Zmień układ albo miejsca.`:'Wybierz zasób z listy, a zobaczysz, gdzie go kupić i sprzedać i za ile.'}</p>`);
  const b=x.b,wsz=[...x.K,...x.S].map(o=>o.cena),lo=Math.min(...wsz),hi=Math.max(...wsz),X=v=>hi===lo?50:(v-lo)/(hi-lo)*100,kr=o=>`<i class="${o.kup?'k':'s'}" style="left:${X(o.cena)}%"></i>`;osX=x;
  const wiersz=(o,sre)=>{const t=D.T[o.t],r=(o.cena/sre-1)*100,ile=o.ile==null?o.ja?`<span class="ja">Ty: do ${F(o.ja.max)} SCU</span>`:'<span class="dim">nie wiadomo</span>':o.ile?`<span${o.odc?.teraz?' class="ja"':''}>${F(o.ile)} SCU</span>`:`<span class="brak">${o.kup?'brak towaru':'pełny'}</span>`;
    return `<tr class="${tuT(t)?'tu':''}${o.ile===0?' pu':''}"><td><b>${E(t.n)}</b><small>${E([U.sys?'':t.sys,t.pl,t.auto?'':'ręczny załadunek'].filter(Boolean).join(' · '))}</small>${o.ja?`<small class="ja">Ty: ${o.ja.n} ${odm(o.ja.n,o.kup?'zakup':'sprzedaż',o.kup?'zakupy':'sprzedaże',o.kup?'zakupów':'sprzedaży')}, ${F(o.ja.q)} SCU, śr. ${Cn(o.ja.cena)}, ostatnio ${dni(o.ja.at)}</small>`:''}</td><td class="r"><b${o.moja&&o.zgl!=null?'':` class="${o.moja||o.zgl==null?'ja':'gr'}"`}>${Cn(o.cena)}</b><small>${o.moja?o.zgl!=null?`średnia<br><span class="gr">gracze ${Cn(o.zgl)}</span><br><span class="ja">Ty ${Cn(o.jaC)}</span>`:'<span class="ja">tylko Twoje dane</span>':Math.abs(r)<.5?'średnia':pr(r)+' od śr.'}</small></td><td class="r">${ile}<small>${o.odc?.teraz?`odczyt ${wiek(o.at)}`:wiek(o.at)}</small>${o.odc&&!o.odc.teraz?`<small class="ja">Ty: ${F(o.odc.q)} SCU, ${wiek(o.odc.at)}</small>`:''}${o.odc?.h.length>1?mini(o):''}</td><td><button type="button" data-dod="${o.kup?'k':'s'}" data-t="${o.t}" aria-label="${o.kup?'Kup':'Sprzedaj'} ${E(x.n)} na ${E(t.n)}, dodaj do trasy">${o.kup?'+ Kup':'+ Sprzedaj'}</button></td></tr>${o.kup&&his===o.t&&o.odc?.h.length>1?duzy(o):''}`};
  const tab=(tyt,l,sre,k3,cls,brak)=>`<div class="zdz"><h3 class="${cls}">${tyt}</h3>${l.length?`<table><thead><tr><th>Miejsce</th><th class="r">Cena za SCU</th><th class="r">${k3}</th><th></th></tr></thead><tbody>${l.map(o=>wiersz(o,sre)).join('')}</tbody></table>`:`<p class="zpu" style="padding:8px 0">${brak}</p>`}</div>`;
  set('zdt',`<div id="zdn"><h2>${E(x.n)}</h2>${PR?.c?'<span class="prl">Przykład</span>':''}${x.zle?`<span class="plk zle">${x.il?'Nielegalny':'Ryzykowny w transporcie'}</span>`:''}${b?`<button type="button" class="main" data-para="${b.k.t},${b.s.t}">Dodaj najlepszą parę</button>`:''}</div>
<div class="z3"><div>Śr. kupno<b>${x.k?Cn(x.k):'–'}</b>${x.K.length?`od ${Cn(x.K[0].cena)} do ${Cn(x.K.at(-1).cena)}`:'nikt nie sprzedaje'}</div><div>Śr. sprzedaż<b>${x.s?Cn(x.s):'–'}</b>${x.S.length?`od ${Cn(x.S.at(-1).cena)} do ${Cn(x.S[0].cena)}`:'nikt nie skupuje'}</div><div class="sp">Spread na SCU<b>${x.r==null?'–':zn(x.r)}</b>${x.p==null?'brak pary':pr(x.p)+' ceny kupna'}</div></div>
${(m=>m?`<div id="zjm"><h3>Twoje transakcje</h3><div>Śr. kupno<b>${m.k?Cn(m.k):'–'}</b>${F(m.kq)} SCU${m.kAt?`, ostatnio ${dni(m.kAt)}`:''}</div><div>Śr. sprzedaż<b>${m.s?Cn(m.s):'–'}</b>${F(m.sq)} SCU${m.sAt?`, ostatnio ${dni(m.sAt)}`:''}</div><div>Spread<b>${m.k&&m.s?zn(m.s-m.k):'–'}</b>${m.k&&m.s?pr((m.s/m.k-1)*100):''}</div><div>Zysk po opłatach<b>${m.zysk==null?'–':zn(m.zysk)}</b>${m.zq?zn(m.zysk/m.zq)+' na SCU':'jeszcze bez sprzedaży'}</div></div>`:'')(D.ja?.[x.c])}
${b?`<p class="dim" style="font-size:15px;max-width:none">Najlepsza para: <b style="color:var(--ink)">${E(D.T[b.k.t].n)} → ${E(D.T[b.s.t].n)}</b>, ${zn(b.s.cena-b.k.cena)} na SCU, ok. ${F(Math.round(b.z))} aUEC za ${F(b.q)} SCU przed opłatą za załadunek.</p>`:''}
${wsz.length>1&&hi>lo?`<div class="zle2"><span><i style="background:#ff8f6b"></i>ceny&nbsp;kupna</span><span><i style="background:#7fe3ec"></i>ceny sprzedaży</span>${x.r>0?'<span>pasek: spread między średnimi</span>':''}</div><div class="zos" role="img" tabindex="0" aria-label="Rozkład cen od ${Cn(lo)} do ${Cn(hi)} aUEC za SCU">${x.r>0?`<div class="ro" style="left:${X(x.k)}%;width:${X(x.s)-X(x.k)}%"></div>`:''}${x.K.map(kr).join('')}${x.S.map(kr).join('')}<span style="left:-8px">${Cn(lo)}</span><span style="right:-8px">${Cn(hi)}</span></div>`:''}
${tab('Gdzie kupić',x.K,x.k,'Na stanie','ik','Przy tych filtrach nikt go nie sprzedaje.')}${tab('Gdzie sprzedać',x.S,x.s,'Skup przyjmie','is','Przy tych filtrach nikt go nie skupuje.')}`);
}
// ---------- dymek na osi cen: od razu po najechaniu, dla najbliższej kropki; strzałki przechodzą po kropkach od najtańszej
const dy=document.createElement('div');dy.id='zdy';dy.hidden=true;dy.setAttribute('role','status');document.body.append(dy);let dyK=null;
const dyCh=()=>{dyK?.classList.remove('na');dyK=null;dy.hidden=true};
function dymek(k){
  if(k===dyK)return;dyCh();const os=k.parentElement,kup=k.className==='k',l=kup?osX.K:osX.S,o=l[[...os.querySelectorAll(kup?'i.k':'i.s')].indexOf(k)];if(!o)return;
  const te=l.filter(y=>Math.round(y.cena)===Math.round(o.cena)),r=(o.cena/(kup?osX.k:osX.s)-1)*100;
  dyK=k;k.classList.add('na');dy.className=kup?'k':'s';
  dy.innerHTML=`<span>${kup?'Tu kupisz':'Tu sprzedasz'}</span><div><b${te.some(y=>y.moja)?' class="ja"':''}>${Cn(o.cena)}</b>aUEC za SCU</div><small>${Math.abs(r)<.5?'tyle, co średnia':pr(r)+' od średniej'}</small><ul>${te.slice(0,4).map(y=>`<li><b>${E(D.T[y.t].n)}</b><small>${y.ile==null?'ilość nieznana':y.ile?`${kup?'na stanie':'skup przyjmie'} ${F(y.ile)} SCU`:kup?'brak towaru':'skup pełny'}, ${wiek(y.at)}</small>${y.ja?`<small class="ja">Ty: ${F(y.ja.q)} SCU, śr. ${Cn(y.ja.cena)}, ostatnio ${dni(y.ja.at)}</small>`:''}</li>`).join('')}</ul>${te.length>4?`<small>i jeszcze ${te.length-4}</small>`:''}`;
  dy.hidden=false;const a=k.getBoundingClientRect(),b=dy.getBoundingClientRect(),m=8;
  // kupno nad osią, sprzedaż pod nią, a gdy brakuje miejsca, po drugiej stronie
  const x=Math.max(m,Math.min(innerWidth-b.width-m,a.left+a.width/2-b.width/2)),gora=a.top-b.height-12,dol=a.bottom+12,y=kup?gora>=m?gora:dol:dol+b.height<=innerHeight-m?dol:gora;
  const sk=parseFloat(getComputedStyle(dy).zoom)||1;dy.style.left=x/sk+'px';dy.style.top=y/sk+'px';
}
{const zd=$('zdt'),nad=e=>{const os=e.target.closest?.('.zos');if(!os)return dyCh();
  let w=null,wd=26;for(const k of os.querySelectorAll('i')){const a=k.getBoundingClientRect(),d=Math.hypot(a.left+a.width/2-e.clientX,(a.top+a.height/2-e.clientY)*.8);if(d<wd){wd=d;w=k}}
  w?dymek(w):dyCh()};
 zd.addEventListener('pointermove',nad);zd.addEventListener('pointerdown',nad);zd.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')dyCh()});
 document.addEventListener('pointerdown',e=>{if(!zd.contains(e.target))dyCh()});for(const n of ['scroll','resize','hashchange'])addEventListener(n,dyCh,true);
 zd.addEventListener('focusout',dyCh);
 zd.addEventListener('keydown',e=>{if(!e.target.matches('.zos'))return;if(e.key==='Escape')return dyCh();const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();
  const l=[...e.target.querySelectorAll('i')].sort((a,b)=>parseFloat(a.style.left)-parseFloat(b.style.left)),i=l.indexOf(dyK);dymek(l[i<0?(d>0?0:l.length-1):Math.max(0,Math.min(l.length-1,i+d))])})}
$('ztb').addEventListener('click',e=>{const c=e.target.closest('tr')?.dataset.c;if(!c)return;U.c=+c;zapU();const f=e.target.closest('button');lista();szczegol();$('zdt').scrollTop=0;if(f)$('ztb').querySelector(`[data-c="${c}"] button`)?.focus({preventScroll:true});if(innerWidth<760)$('zd').scrollIntoView()});
sek.querySelector('#zl thead').addEventListener('click',e=>{const s=e.target.dataset.so;if(s){U.so=s;zapU();lista()}});
$('zdt').addEventListener('click',e=>{const b=e.target.closest('[data-his]');if(!b)return;his=his===+b.dataset.his?null:+b.dataset.his;szczegol();$('zdt').querySelector(`[data-his="${b.dataset.his}"]`)?.focus({preventScroll:true})});
$('zq').addEventListener('input',lista);
$('zsy').value=U.sys;$('zpa').checked=U.pa;$('zni').checked=U.ni;$('zja').checked=U.ja;
$('zsy').addEventListener('change',e=>{U.sys=e.target.value;U.gd='';zapU();licz();lista();szczegol()});
const polaM=()=>{const m=miejsca();$('zmi').querySelectorAll('input').forEach(i=>{const c=m.includes(i.value);if(i.checked!==c)i.checked=c})};
$('zmi').addEventListener('change',()=>{U.rd=[...$('zmi').querySelectorAll('input:checked')].map(i=>i.value);zapU();licz();lista();szczegol()});
$('zgd').addEventListener('change',e=>{U.gd=e.target.value;zapU();e.target.blur();lista()});
$('ztc').addEventListener('click',()=>{U.gd='';zapU();lista()});
$('ztu').addEventListener('click',()=>{const t=tuM();if(!t)return;
  if(U.gd&&D.T[U.gd]&&tuT(D.T[U.gd]))U.gd='';
  else{U.gd=String(t.id);if(U.sys&&U.sys!==t.sys)$('zsy').value=U.sys=t.sys;if(!pas(t)){U.rd=[...miejsca(),t.rodz];polaM()}}
  zapU();licz();lista();szczegol()});
for(const [i,k] of [['zpa','pa'],['zni','ni'],['zja','ja']])$(i).addEventListener('change',e=>{U[k]=e.target.checked;zapU();lista()});

// ---------- własna trasa: przystanki, a na każdym dowolne zakupy i sprzedaże
const plan=()=>C.docs['plany/teraz']||{n:'',od:null,p:[]},kopia=x=>structuredClone(x);
let bud=null,klucz='',liczeT=0,nr=0,komT=0,cofnij=null;
const kom=(t,przyc)=>{clearTimeout(komT);const w=$(szt.open?'ztw':'ztm');$('ztm').textContent=$('ztw').textContent='';w.textContent=t;if(przyc){const b=document.createElement('button');b.type='button';b.textContent=przyc[0];b.addEventListener('click',()=>{kom('');przyc[1]()});w.append(b)}if(t)komT=setTimeout(()=>{w.textContent=''},12e3)};
async function zapisz(p){
  for(let i=0;;i++)try{await C.put([['plany/teraz',p]]);break}catch(e){if(i){kom(e.message===/*pl*/'dane'?'Uruchom ponownie Astra Hub.':'Nie udało się zapisać trasy. Spróbuj jeszcze raz.');return false}}
  await policz();return true;
}
async function policz(){
  const n=++nr;klucz=kl();liczeT=Date.now();
  if(!plan().p.length){W=null;rysuj();return}
  try{const j=await C.api('/api/plan?budzet='+(bud??''));if(n===nr){W=j;rysuj()}}catch(e){if(n===nr)kom(e.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':'Nie udało się przeliczyć trasy.')}
}
const kl=()=>[JSON.stringify(plan()),bud,H.S.bal,H.S.res,H.statek().id,D?.at,H.G.length].join();
const lok=o=>`${o.k==='k'?'zakup':'sprzedaż'} ${D.C[o.c]?.n||''}`;
// zakup dochodzi do przystanku, który już jest na trasie, a sprzedaż do pierwszego po zakupie; inaczej powstaje nowy na końcu
async function dodaj(k,t,c,koniec){
  const p=kopia(plan()),op={k,c,q:null},od=p.od?W?.teraz??p.p.length:0;let i=p.p.at(-1)?.t===t?p.p.length-1:-1;
  if(i<0&&!koniec){const po=k==='s'?p.p.findIndex(s=>s.op.some(o=>o.k==='k'&&o.c===c)):-1;i=p.p.findIndex((s,j)=>s.t===t&&j>=od&&(k==='k'||po>=0&&j>po))}
  const n=D.T[t]?.n;
  if(i>=0&&p.p[i].op.some(o=>o.k===k&&o.c===c&&!o.cg)){kom(`Na przystanku ${i+1} jest już ${lok(op)}.`,i<p.p.length-1?['Dodaj na końcu',()=>dodaj(k,t,c,true)]:null);return}
  const przed=kopia(p),srodek=i>=0&&i<p.p.length-1;
  if(i<0){p.p.push({t,op:[op]});i=p.p.length-1}else if(k==='s')p.p[i].op.splice(p.p[i].op.filter(o=>o.k==='s').length,0,op);else p.p[i].op.push(op);
  if(await zapisz(p))kom(`Dodano ${lok(op)} na przystanku ${i+1}, ${n}.`,srodek?['Wolę na końcu',async()=>{if(await zapisz(przed))dodaj(k,t,c,true)}]:null);
}
$('zdt').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;b.disabled=true;
  if(b.dataset.dod)await dodaj(b.dataset.dod,+b.dataset.t,U.c);
  else if(b.dataset.para){const [k,s]=b.dataset.para.split(',').map(Number);await dodaj('k',k,U.c);await dodaj('s',s,U.c)}
  b.disabled=false});
const OGR={ladownia:'całe wolne miejsce',saldo:'na tyle starczy pieniędzy'};
// skąd jest cena: kolor kwoty mówi o źródle (pomarańczowy: gracze, żółty: transakcje gracza). Średnia z obu jest biała, a pod nią są obie kwoty.
function zrodla(o){
  if(!o.cena)return 'brak ceny';
  const gr=o.zgl!=null&&o.zAt,ja=o.jaAt&&(o.moja||!gr);
  if(gr&&ja)return `średnio ${Cn(o.cena)} za SCU<span class="zrc" data-dym="Średnia ze zgłoszenia graczy i Twoich transakcji z ostatnich 7 dni (${o.jaN})."><span class="gr">Gracze: ${Cn(o.zgl)}, ${dni(o.zAt)}</span><span class="ja">Ty: ${Cn(o.jaC)}, ${dni(o.jaAt)}</span></span>`;
  return gr||ja?`<span class="zrc"><span class="${ja?'ja':'gr'}">${Cn(o.cena)} za SCU</span><span class="${ja?'ja':'gr'}">${ja?'Twoja cena':'Cena graczy'}, ${dni(ja?o.jaAt:o.zAt)}</span></span>`:`${Cn(o.cena)} za SCU`;
}
// przystanek, na którym stoi gracz. Gdy stacja jest na trasie kilka razy: obecny krok, potem ostatni już przejechany, na końcu najbliższy przed nim.
function tuPrz(){
  const l=(W?.p||[]).flatMap((s,i)=>s.t&&D?.T[s.t]&&tuT(D.T[s.t])?[i]:[]);if(!l.length)return -1;
  if(!plan().od)return l[0];const n=W.teraz??W.p.length;return l.includes(n)?n:l.findLast(i=>i<n)??l[0];
}
function krokH(o,i,j,p){
  const got=o.stan==='zrobione',pom=o.stan==='pominiete',cena=o.cena?`${Cn(o.cena)} za SCU`:'brak ceny';
  return `<div class="zop${got?' zr':''}"><span class="zty ${o.k}">${got&&o.q?o.k==='k'?'Kupione':'Sprzedane':o.k==='k'?'Kup':'Sprzedaj'}</span><b>${E(o.n)||'Nieznany towar'}${got?' <u>✓</u>':''}<small>${pom?o.pelna?'pominięte, ładownia jest pełna':'pominięte':o.cg?`${o.bk?'już w cargo, cena nieznana':`już w cargo, kupione po ${Cn(o.cena)}`}${o.m?`, ${E(o.m)}`:''}`:got?`${cena}${o.reczne?o.zDz?', odhaczone ręcznie, <span class="ja">cena z dziennika</span>':', odhaczone ręcznie':', <span class="ja">z dziennika</span>'}`:zrodla(o)+(o.ogr&&o.q?`<span class="zrc"><span>${OGR[o.ogr]}</span></span>`:'')+(o.max?`<span class="zrc"><span>${o.ile==null?'stan nieznany':o.ile?`ostatnio na stanie ${F(o.ile)} SCU, ${wiek(o.at)}`:`ostatnio brak towaru, ${wiek(o.at)}`}</span></span>`:'')+(o.skup!=null?`<span class="zrc"><span>${o.skup?`ostatnio skup przyjmował ${F(o.skup)} SCU, ${wiek(o.at)}`:`ostatnio skup był pełny, ${wiek(o.at)}`}</span></span>`:'')}</small></b>${got||pom?`<span class="il">${pom?'–':F(o.q)+' SCU'}</span>`:`<input inputmode="numeric" autocomplete="off" data-q="${i},${j}" value="${o.chce||''}" placeholder="${o.q}" aria-label="Ile SCU ${E(o.n)}${o.k==='k'?', puste oznacza całe wolne miejsce':', puste oznacza maksimum'}">`}<span class="kw ${o.k==='s'&&o.q?'plus':''}">${o.q&&!o.bk?(o.k==='k'?'−':'+')+F(Math.round(o.kw+(o.k==='k'?o.op:-o.op))):'–'}${o.zysk!=null&&o.q?`<small>zysk ${zn(o.zysk)}</small>`:o.op?`<small>z opłatą ${F(Math.round(o.op))}</small>`:''}</span><span class="ak">${p.od&&!got&&!pom?`<button type="button" class="mb" data-zr="${i},${j}" data-dym="Oznacz jako zrobione" aria-label="Oznacz jako zrobione: ${E(o.n)}">✓</button>`:o.reczne?`<button type="button" class="mb" data-od="${i},${j}" data-dym="Cofnij oznaczenie" aria-label="Cofnij oznaczenie: ${E(o.n)}">↶</button>`:''}${got&&!o.reczne&&!o.cg&&p.od?'':`<button type="button" class="mb" data-us="${i},${j}" data-dym="Usuń z trasy" aria-label="Usuń z trasy: ${E(o.n)}">×</button>`}</span>${o.uw.map(u=>`<p>${E(u)}</p>`).join('')}</div>`;
}
// ---------- cargo: co jest teraz na statku i gdzie zostało kupione
const cgp=H.szuflada('zcgp','p','480px','Cargo statku','<label for="cgs">Statek<select id="cgs"></select></label><p id="cgi" role="status"></p><button type="button" id="cgw" hidden>Wróć do statku z trasy</button><div id="zcs"></div><div id="cgk"><button type="button" data-cg="sync" data-dym="Sprawdza transakcje w logu gry, zniszczone statki i ostatnią listę skrzyń z kiosku">Sync cargo</button><button type="button" data-cg="reset" data-dym="Usuwa z listy cały towar tego statku. Nie zmienia salda ani statystyk.">Reset</button></div><p id="cgm" role="status"></p><div id="zcg"></div>');document.querySelector('.uch[data-szuf=zcgp]').remove();
$('jez').insertAdjacentHTML('beforebegin','<span id="pal" role="img" hidden></span><button type="button" id="cgb" aria-haspopup="dialog" data-dym="Cargo statku" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8-4 8 4v8l-8 4-8-4ZM4 8l8 4 8-4M12 12v8"/></svg><span></span></button>');
// cgW = statek wybrany tylko do podglądu; null = ten, dla którego liczy się trasa
let cgW=null;$('cgb').addEventListener('click',()=>{cgW=null;cgp.showModal();ladownia();H.otworzLad?.()});
$('cgs').addEventListener('change',e=>{cgW=e.target.value===C.cargo?.st?null:e.target.value;ladownia()});
$('cgw').addEventListener('click',()=>{cgW=null;ladownia();$('cgs').focus()});
const wezLad=id=>{if(lad[id]===undefined){lad[id]=null;C.api('/api/statek?id='+encodeURIComponent(id)).then(d=>{lad[id]=d},()=>setTimeout(()=>{delete lad[id]},6e4))}return lad[id]};setInterval(()=>{if(H.S)ladownia()},1000); // na każdej zakładce, nie tylko w Handlu
// co zniknęło z ładowni bez sprzedaży w ostatniej dobie; gdy to pomyłka, gracz przywraca towar jednym kliknięciem
function strataO(id){
  return H.G.filter(e=>e.k==='strata'&&e.st===id&&Date.now()-e.t<864e5).sort((a,b)=>b.t-a.t).slice(0,3).map(e=>{
    const co=(e.co||[]).map(x=>`${F(Math.round(x.q))} SCU ${x.n?E(x.n):'nieznanego towaru'}`).join(', ');
    return `<p class="str">${e.r==='kiosk'?'Nie było tego w kiosku, więc usunięte':e.r?'Usunięte ręcznie':'Przepadło ze zniszczonym statkiem'} <b>${dt(e.t)}</b>: <b>${co}</b> <button type="button" data-strata="${E(e.id)}" data-dym="Kliknij, jeśli towar jednak jest na statku">Przywróć</button></p>`}).join('');
}
// przyciski panelu cargo; wszystko liczy serwer, a wynik wraca z następnym odczytem
let cgT=0,cgZ=false;const cgM=(t,ms=2e4)=>{clearTimeout(cgT);$('cgm').textContent=t;if(t&&ms)cgT=setTimeout(()=>{$('cgm').textContent=''},ms)};
async function cgRob(dane){
  if(cgZ)return null;cgZ=true;cgp.querySelectorAll('[data-cg],[data-usun],[data-strata]').forEach(b=>b.disabled=true);
  try{const w=await C.api('/api/ladownia',dane);await C.wczytaj();return w}
  catch(x){cgM(x.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':x.message);return null}
  finally{cgZ=false;cgp.querySelectorAll('[data-cg],[data-usun],[data-strata]').forEach(b=>b.disabled=false);ladownia()}
}
cgp.addEventListener('click',async v=>{
  const b=v.target.closest('[data-cg],[data-usun],[data-strata]');if(!b)return;const st=$('cgs').value,d=b.dataset;
  if(d.strata){if(await cgRob({co:'przywroc',id:d.strata}))cgM('Towar wrócił do ładowni.');return}
  if(d.usun!==undefined){const x=C.cargo?.s?.[st]?.l[+d.usun]??(st===C.cargo?.st?C.cargo.l[+d.usun]:null);if(x&&await cgRob({co:'usun',st,i:{n:x.n,m:x.m,q:x.q,bs:x.bs,nie:x.nie}}))cgM('Pozycja usunięta. Możesz ją przywrócić pod listą.');return}
  if(d.cg==='reset'){if(await cgRob({co:'reset',st}))cgM('Ładownia wyczyszczona. Możesz ją przywrócić pod listą.');return}
  cgM('Sprawdzam log gry…',0);const w=await cgRob({co:'sync',st});if(!w)return;
  const q=l=>l.map(x=>`${F(Math.round(x.q))} SCU ${x.n}`).join(', ');
  cgM([w.dopisane?`Z logu gry: dopisane albo poprawione transakcje ${w.dopisane}.`:'',
    w.kiedy?`Ładownia zgadza się z kioskiem z ${dt(w.kiedy)}.`:'Transakcje sprawdzone, ale gra nie podała aktualnej listy skrzyń. Otwórz kiosk, wybierz ten statek i kliknij Sync cargo jeszcze raz.',
    w.zdjete.length?`Usunięte, bo kiosk ich nie pokazał: ${q(w.zdjete)}.`:'',w.wroc?'Kiosk widział towar usunięty ręcznie, więc wrócił na listę.':'',w.nz?`Kiosk pokazał też nieznany towar: ${F(Math.round(w.nz))} SCU.`:''].filter(Boolean).join(' '),4e4);
});
H.odsLad=()=>ladownia();
function ladownia(){
  const c=C.cargo,b=$('cgb');b.hidden=!c;if(!c)return;
  const TS=H.statek(),tr=c.st||TS.id||'ARGO_RAFT',s=c.s||{[tr]:c},naz=id=>C.docs['ships/'+id]?.name||(id===tr?TS.n:id.replace(/_/g,' ')),poj=id=>id===tr?TS.cap:lad[id]?.scu,stan=(ile,cap)=>`${F(Math.round(ile))}${cap?` / ${F(cap)}`:''} SCU`;
  const il=stan(c.ile,TS.cap);if(b.dataset.il!==il){b.dataset.il=il;b.querySelector('span').textContent=il;b.setAttribute('aria-label',`Cargo statku: ${il}`)}b.style.setProperty('--q',(TS.cap?Math.min(100,c.ile/TS.cap*100):0)+'%');
  if(!cgp.open&&$('zcg').innerHTML)return;
  // statki z hangaru, które mają ładownię, i każdy, na którym został towar; statek z trasy pierwszy
  const ids=[...new Set([tr,...Object.keys(C.docs).filter(k=>k.startsWith('ships/')&&C.docs[k].own!=='no').map(k=>C.docs[k].id),...Object.keys(s).filter(k=>s[k].l.length)])].filter(id=>id===tr||s[id]?.l.length||(wezLad(id),!lad[id]||lad[id].scu>0));
  if(cgW&&!ids.includes(cgW))cgW=null;const id=cgW||tr,k=s[id]||{l:[],ile:0,kiedy:null},cap=poj(id),leci=C.live?.status==='ok'&&C.live.veh?.id;
  if(document.activeElement!==$('cgs')||$('cgs').value!==id||$('cgs').options.length!==ids.length)set('cgs',ids.map(x=>`<option value="${E(x)}">${E(naz(x))}, ${s[x]?.ile>0?stan(s[x].ile,poj(x)):'pusty'}</option>`).join(''));$('cgs').value=id;
  set('cgi',(cgW?`Podgląd wybrany przez Ciebie. Trasa liczy się nadal dla statku <b>${E(naz(tr))}</b>.`:H.S.statek?'To statek z Twojej trasy, wybrany w polu „Statek” w Handlu.':'Nie wybrano jeszcze statku w polu „Statek” w Handlu, dlatego ładownia ma przykładowe 192 SCU.')+(leci&&leci!==id?` Teraz używasz w grze: <b>${E(C.live.veh.name||naz(leci))}</b>.`:''));$('cgw').hidden=!cgW;
  const L=H.S.lad,trwa=id===tr&&L?.buy&&L.do>Date.now(),kto=x=>x.n?E(x.n):'<span class="nz">Nieznany towar</span>';
  const R=H.rysLad?.(id,k,trwa&&L.od?L:null),skr=i=>{const t=R?.t?.find(t=>t.i===i);return t?.sk.length?`<small class="sks">${t.pewne?'':'ok. '}${t.sk.map(([r,n])=>`${F(n)} × ${F(r)} SCU`).join(', ')}</small>`:''},pal=x=>H.kolorTow?`<i class="kk" style="--k:${H.kolorTow(x.n,k.l)}"></i>`:'',ix=x=>k.l.findIndex(y=>y.n===x.n&&!y.nie);
  cgp.querySelector('[data-cg=reset]').hidden=!k.l.length;
  set('zcs',`<h3>${stan(k.ile,cap)}</h3><i class="pa" style="--q:${cap?Math.min(100,k.ile/cap*100):0}%"></i>`);
  set('zcg',`${k.l.length?`<table><thead><tr><th>Towar</th><th>Kupione na</th><th class="r">Ilość</th><th class="r">Cena za SCU</th><th></th></tr></thead><tbody>${k.l.map((x,i)=>`<tr${x.nie?' class="nie"':` data-n="${ix(x)}"`}><td><b>${x.nie?'':pal(x)}${kto(x)}</b>${skr(i)}${x.nie?'<small>kiosk nie pokazał tego na statku</small>':''}${x.bs?'<small>nie wiadomo, którym statkiem kupione</small>':''}</td><td>${x.m?E(x.m):'<span class="nz">nie wiadomo</span>'}</td><td class="r"><b>${F(Math.round(x.q))} SCU</b></td><td class="r">${x.kw==null?'–':Cn(x.kw/x.q)}</td><td class="r"><button type="button" class="xus" data-usun="${i}" aria-label="Usuń z cargo: ${x.n?E(x.n):'nieznany towar'}" data-dym="Usuń z cargo">×</button></td></tr>`).join('')}</tbody></table>`:R?.g?.length?'':'<p>Ładownia jest pusta.</p>'}${strataO(id)}<p>${[R?.b?.length?(R.umowna||R.g.length>1?'Skrzynie i układ ładowni są pokazane orientacyjnie.':'Ustawienie skrzyń jest orientacyjne, bo gra go nie podaje.'):'',trwa?'Załadunek jeszcze trwa.':'',k.kiedy?`Ilości potwierdzone w kiosku ${dt(k.kiedy)}.`:k.l.length?'Ilości z transakcji. Otwórz kiosk w grze, żeby je potwierdzić.':''].filter(Boolean).join(' ')}</p>`);
}
// ---------- zapisane trasy: zysk przy obecnych cenach i średni czas, liczone na serwerze po każdej zmianie danych
let Zp=null,zpK='',zpT=0,zpB='',zpN=0;
const zapisane=()=>Object.entries(C.docs).filter(([k])=>k.startsWith('plany/')&&k!=='plany/teraz').sort((a,b)=>b[1].kiedy-a[1].kiedy);
async function liczZapisane(){
  const l=zapisane(),k=[JSON.stringify(l),bud,H.S.bal,H.S.res,H.statek().id,D?.at,H.G.length].join();
  if(!l.length||k===zpK&&!(Zp?.licze&&Date.now()-zpT>4e3)&&!(zpB&&Date.now()-zpT>3e4))return;
  zpK=k;zpT=Date.now();const n=++zpN;
  try{const j=await C.api('/api/zapisane?budzet='+(bud??''));if(n!==zpN)return;Zp=j;zpB=''}catch(e){if(n!==zpN)return;zpB=e.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':'Nie udało się policzyć zysku i czasu.'}
  rysuj();
}
function wynikZap(k){
  const r=Zp?.r?.[k];if(!r)return `<p>${zpB||'Liczę zysk i czas…'}</p>`;
  const c=r.czas,b=c.brak[0],uw=[!r.sprz?(r.ogr==='saldo'?'Nie starczy teraz pieniędzy na tę trasę.':'Nie da się policzyć zysku: brakuje ceny kupna albo sprzedaży.'):r.ogr==='saldo'?`Budżet wystarcza na ${F(r.kup)} SCU.`:'',
    r.zap!=null?`Zysk dotyczy pełnej ładowni, a ostatnio na stacjach było razem ${F(r.zap)} SCU.`:'',r.reszta?`Bez sprzedaży zostaje ${F(r.reszta)} SCU.`:'',b&&!Zp.licze?(b.k==='lot'?`Nie znam czasu lotu ${b.a} → ${b.b}. Poznam go, gdy polecisz tam z towarem.`:`${b.a} ma ręczny załadunek, więc nie znam jego czasu.`):''].filter(Boolean);
  return `<dl class="zw"><div><dt>Potencjalny zysk</dt><dd class="${r.zysk>0?'plus':r.zysk<0?'min':''}">${zn(r.zysk)}</dd></div><div${c.sek&&c.z?` data-dym="${c.wl===c.z?'z Twoich przelotów':c.wl?'częściowo z Twoich przelotów':'szacunek'}"`:''}><dt>Średni czas</dt><dd>${c.sek?'ok. '+czas(c.sek):Zp.licze?'liczę…':'nieznany'}</dd></div><div><dt>Na godzinę</dt><dd>${r.godz?'ok. '+F(Math.round(r.godz/1e3)*1e3):'–'}</dd></div><div><dt>Potrzebny wkład</dt><dd>${F(Math.round(r.wklad))}</dd></div></dl>${uw.map(u=>`<p>${E(u)}</p>`).join('')}`;
}
let ciag=null; // przeciągany przystanek
function rysuj(W=PR?.W||wT()){
  const p=PR?.p||plan(),a=document.activeElement;if(ciag||a?.dataset?.q&&$('ztr').contains(a))return;
  $('zpe').hidden=!!PR||p.p.length<2;if(W&&'petla' in W)$('zpt').checked=W.petla;
  set('ztg','<button type="button" data-a="cargo" data-dym="Dodaj do trasy to, co jest teraz na statku, jako już kupione">Sync cargo</button><button type="button" data-szuf="ztras">Zapisane trasy</button>'+(p.p.length?`${W?.koniec?W.petla?'<button type="button" class="main" data-a="kurs">Zacznij następny kurs</button>':'<button type="button" class="main" data-a="nowo">Jedź jeszcze raz</button>':p.od?'':'<button type="button" class="main" data-a="start">Zacznij trasę</button>'}${p.od?'<button type="button" data-a="stop">Zakończ</button>':''}<button type="button" data-a="zapisz">Zapisz</button><button type="button" data-a="czysc">Wyczyść</button>`:''));
  $('zma').hidden=!p.p.length;
  if(!p.p.length||!W?.p?.length)set('ztr',p.p.length?'<p class="zpu">Liczę trasę…</p>':'<p class="zpu">Trasa jest pusta. Wybierz zasób i kliknij „+ Kup” przy stacji, na której go kupisz, a potem „+ Sprzedaj” przy jednej lub kilku stacjach. Możesz łączyć różne zasoby i dowolnie wiele przystanków.</p>');
  else{
    const uw=[H.S.bal==null&&bud==null&&!PR?.p?'Nie znam jeszcze Twojego salda. Połącz panel z grą albo wpisz budżet.':W.reszta.length?`Bez sprzedaży zostaje: ${W.reszta.map(x=>F(x.q)+' SCU '+(x.n||'nieznanego towaru')).join(', ')}. Dodaj miejsce sprzedaży.`:'',W.koniec?W.petla?'Kurs skończony, ale na statku został towar. Następny zacznie się sam, gdy go sprzedasz albo kupisz nowy.':'Trasa skończona.':p.od&&W.teraz!=null?`Teraz przystanek ${W.teraz+1}: ${W.p[W.teraz]?.n}. Kroki odhaczą się same po transakcji w grze.`:''];
    if(W.wej!=null)uw[1]=`Ładownia jest już pełna, więc ten kurs zaczyna się od przystanku ${W.wej+1}. `+uw[1];
    const tuI=tuPrz();
    set('ztr',`${PR?.p?'<span class="prl">Przykład, zniknie po zamknięciu samouczka</span>':''}<div id="zts"><div>${W.koniec?'Zarobek':'Zysk'}<b>${zn(W.zysk)}</b></div><div data-dym="Szacunek, bez dolotu na pierwszy przystanek">Czas<b>${(W.czas?.sek??W.sek)?'ok. '+czas(W.czas?.sek??W.sek):W.licze?'liczę…':'nieznany'}</b></div>${(W.naGodz??W.godz)?`<div data-dym="Szacowany zysk na godzinę"><b>${'ok. '+F(Math.round((W.naGodz??W.godz)/1e3)*1e3)}</b>/h</div>`:''}${W.wklad>0?`<div data-dym="${p.od?'Jeszcze potrzebne':'Potrzebny wkład'}">Wkład<b>${F(Math.round(W.wklad))}</b></div>`:''}${uw[0]?`<p class="warn">${E(uw[0])}</p>`:''}${uw[1]?`<p>${E(uw[1])}</p>`:''}${W.kurs>1?`<p>Kurs ${W.kurs}. Zarobek z poprzednich: <b>${zn(W.razem)}</b>.</p>`:''}${W.obce&&!W.koniec?`<p>Na statku masz już ${F(W.obce)} SCU spoza tej trasy. Trasa liczy od pustej ładowni. „Sync cargo” wpisze ten towar do trasy.</p>`:''}</div>
<ol class="zpr">${W.p.map((s,i)=>`${i&&W.p[i-1].t!==0?`<li class="lot">${s.dyst===0?'To samo miejsce':`Lot${s.dyst!=null?` ${F(Math.round(s.dyst))} Gm`:''}${s.lot?`, ok. ${czas(s.lot)}`:s.dyst==null?(W.licze?', sprawdzam odległość…':', odległość nieznana'):''}`}</li>`:''}${i&&W.p[i-1].t===0?'<li class="lot" style="padding:0;height:12px;overflow:hidden"></li>':''}<li class="${p.od&&W.teraz===i?'ter':s.op.length&&s.op.every(o=>o.cg)||p.od&&(W.teraz==null||i<W.teraz)?'got':''}${i===tuI?' tuj':''}" data-prz="${i}"><div class="zph">${s.t===0||W.p.length<2?'':`<i class="chw" data-chw="${i}" data-dym="Przeciągnij, żeby zmienić kolejność" aria-hidden="true"><svg viewBox="0 0 12 20"><path d="M3 4h.01M9 4h.01M3 10h.01M9 10h.01M3 16h.01M9 16h.01"/></svg></i>`}<span>${i+1}</span><h3>${s.t===0?'Już na statku<small>nie wiadomo, gdzie kupione</small>':`${E(s.n)}<small>${E(s.pl||'')}</small>${i===tuI?'<span class="tuz">tu jesteś</span>':''}`}</h3><div>${s.t===0||W.p.length<2?'':`<button type="button" class="mb" data-gora="${i}"${i&&W.p[i-1].t!==0?'':' disabled'} data-dym="Wcześniej" aria-label="Przesuń wcześniej: ${E(s.n)}">↑</button><button type="button" class="mb" data-dol="${i}"${i<W.p.length-1?'':' disabled'} data-dym="Później" aria-label="Przesuń później: ${E(s.n)}">↓</button>`}${s.t===0?'':`<button type="button" class="co" data-co="${s.t}" aria-label="Pokaż, co kupić na ${E(s.n)}">Co tu kupić?</button>`}</div></div>${s.op.map((o,j)=>krokH(o,i,j,p)).join('')}${s.uw.map(u=>`<p class="warn" style="font-size:14px;margin-top:6px">${E(u)}</p>`).join('')}<div class="zla">Na pokładzie po tym przystanku: ${s.lad.length?s.lad.map(x=>F(x.q)+' SCU '+(E(x.n)||'nieznanego towaru')).join(', '):'pusto'}<i style="--q:${Math.min(100,s.suma/W.cap*100)}%"></i></div></li>`).join('')}${W.petla?`<li class="lot">${W.powrot?`Powrót na przystanek 1, ${E(W.powrot.n)}${W.powrot.dyst!=null?`, ${F(Math.round(W.powrot.dyst))} Gm`:''}${W.powrot.lot?`, ok. ${czas(W.powrot.lot)}`:''}`:'Dalej od przystanku 1'}</li>`:''}</ol>
<p class="dim" style="font-size:13px;margin-top:12px;max-width:none">Puste pole przy zakupie oznacza całe wolne miejsce w ładowni, bo zapas potwierdzisz dopiero na miejscu. Gdy kupisz mniej, następne zakupy pokażą to, co jeszcze się zmieści. Zysk zakłada pełną ładownię, uwzględnia opłatę za załadunek, a nie uwzględnia paliwa. Czas jest szacowany i nie obejmuje dolotu na pierwszy przystanek ani rozładunku, bo w grze nie blokuje on teraz statku.</p>`);
  }
  const zap=zapisane(),zr=zrodlo(plan());
  set('znz',zr&&!PR?`<b>${E(wlasna(zr)||'zapisana trasa')}</b>${JSON.stringify([czysta(plan()).p,plan().petla])===JSON.stringify([zr.p,zr.petla])?'':', niezapisane zmiany'}`:'');
  const uch=document.querySelector('.uch[data-szuf=ztras]'),et=zap.length?`Zapisane trasy (${zap.length})`:'Zapisane trasy';if(uch.textContent!==et)uch.textContent=et;
  set('ztz',zap.length?zap.map(([k,x])=>{const st=D&&x.p.map(s=>D.T[s.t]?.n||'?').join(' → '),to=D&&[...new Set(x.p.flatMap(s=>s.op.map(o=>D.C[o.c]?.n||'?')))].join(', ');
    return `<li><div><b>${E(wlasna(x)||st||x.n)}</b><small>${wlasna(x)&&st?E(st)+' · ':''}${to?E(to)+' · ':''}zapisana ${dt(x.kiedy)}</small></div><button type="button" class="main" data-wcz="${E(k)}" aria-label="Wczytaj: ${E(x.n)}">Wczytaj</button><button type="button" class="mb" data-uz="${E(k)}" data-dym="Usuń zapisaną trasę" aria-label="Usuń zapisaną trasę: ${E(x.n)}">×</button>${wynikZap(k)}</li>`}).join(''):'<li class="pu">Nie masz jeszcze zapisanych tras. Ułóż trasę i kliknij „Zapisz”.</li>');
}
const nazwa=p=>czysta(p).p.map(s=>D?.T[s.t]?.n||'?').join(' → ')+` (${[...new Set(czysta(p).p.flatMap(s=>s.op.map(o=>D?.C[o.c]?.n)))].join(', ')})`;
// z = zapisana trasa, z której pochodzi ta na ekranie; w = nazwę nadał gracz (bez niej n to lista stacji)
const czysta=p=>({n:p.n||'',od:null,...(p.z?{z:p.z}:{}),...(p.w?{w:1}:{}),...(p.petla!=null?{petla:p.petla}:{}),p:p.p.filter(s=>s.t).map(s=>({t:s.t,op:s.op.filter((o,j)=>!o.cg||s.op.findIndex(x=>x.k==='k'&&x.c===o.c)===j).map(({k,c,q,zr,cg})=>({k,c,q:cg?cg.q||null:zr?null:q||null}))}))});
// ---------- zapisywanie trasy: nieobowiązkowa nazwa, nowa trasa albo nadpisanie tej, z której pochodzi obecna (zawsze z ostrzeżeniem)
const wlasna=x=>x.w?x.n:'',zrodlo=p=>p.z&&C.docs[p.z]||null,stacje=x=>x.p.map(s=>D?.T[s.t]?.n||'?').join(' → ');
const zpd=document.createElement('dialog');zpd.id='zpd';zpd.setAttribute('aria-labelledby','zph');document.body.append(zpd);let zpS=null;
function oknoZ(){const p=plan();zpS={n:wlasna(p)||(zrodlo(p)?wlasna(zrodlo(p)):''),cel:null};rysZ();zpd.showModal();$('zpn').focus();$('zpn').select()}
function rysZ(){
  const p=plan(),z=zrodlo(p),c=zpS.cel&&C.docs[zpS.cel];
  zpd.innerHTML=c?`<h2 id="zph">Nadpisać zapisaną trasę?</h2><p>${zpS.ta?'Masz już trasę o tej nazwie. ':''}Zapisana wersja zniknie:</p><div class="st"><b>${E(wlasna(c)||'bez nazwy')}</b><span>${E(stacje(c))}</span></div><p>Zastąpi ją obecna trasa:</p><div class="no"><b>${E(zpS.n||'bez nazwy')}</b><span>${E(stacje(czysta(p)))}</span></div><footer><button type="button" data-p="wroc">Wróć</button><button type="button" class="main" data-p="tak">Nadpisz</button></footer>`
    :`<h2 id="zph">Zapisz trasę</h2><label for="zpn">Nazwa, nieobowiązkowa<input id="zpn" maxlength="60" autocomplete="off" placeholder="${E(stacje(czysta(p)))}" value="${E(zpS.n)}"></label>${z?`<p>Pracujesz nad zapisaną trasą: <b>${E(wlasna(z)||stacje(z))}</b>.</p>`:''}<footer><button type="button" data-p="nie">Anuluj</button><button type="button" ${z?'':'class="main" '}data-p="nowa">${z?'Zapisz jako nową':'Zapisz'}</button>${z?'<button type="button" class="main" data-p="nad">Nadpisz tę trasę</button>':''}</footer>`;
}
async function zapiszJako(id){
  const p=plan(),n=zpS.n,bylo=C.docs[id]||null,z=czysta(p);delete z.z;delete z.w;zpd.close();
  const znak=(p,id,n)=>{const w={...p,n,z:id};delete w.w;if(n)w.w=1;return w};
  try{await C.put([[id,{...z,n:n||nazwa(p),...(n?{w:1}:{}),kiedy:Date.now()}],['plany/teraz',znak(p,id,n)]]);rysuj();
    kom(bylo?'Trasa nadpisana.':'Trasa zapisana.',bylo?['Cofnij',async()=>{try{await C.put([[id,bylo],['plany/teraz',znak(plan(),id,wlasna(bylo))]]);rysuj();kom('Przywrócono poprzednią wersję zapisanej trasy.')}catch{kom('Nie udało się zapisać trasy. Spróbuj jeszcze raz.')}}]:null)}
  catch{kom('Nie udało się zapisać trasy. Spróbuj jeszcze raz.')}
}
function wybZ(a){
  const p=plan();if($('zpn'))zpS.n=$('zpn').value.replace(/\s+/g,' ').trim();
  if(a==='nie')return zpd.close();
  if(a==='wroc'){zpS.cel=null;rysZ();$('zpn').focus();return}
  if(a==='tak')return zapiszJako(zpS.cel);
  const l=zapisane(),tre=JSON.stringify(czysta(p).p),taka=zpS.n&&l.find(([k,x])=>wlasna(x).toLowerCase()===zpS.n.toLowerCase()&&(a==='nowa'||k!==p.z));
  if(a==='nowa'&&!taka){if(!zpS.n&&l.some(([,x])=>JSON.stringify(x.p)===tre)){zpd.close();kom('Ta trasa jest już zapisana.');return}return zapiszJako('plany/t'+Date.now().toString(36))}
  const cel=taka?taka[0]:p.z;if(JSON.stringify(C.docs[cel].p)===tre&&!taka)return zapiszJako(cel); // zmienia się tylko nazwa, więc nic nie ginie
  zpS.cel=cel;zpS.ta=!!taka;rysZ();zpd.querySelector('[data-p=wroc]').focus();
}
zpd.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.p;if(a)wybZ(a);else if(e.target===zpd)zpd.close()});
zpd.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='zpn'){e.preventDefault();wybZ(zrodlo(plan())?'nad':'nowa')}});
for(const pan of [$('zt'),szt])pan.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b||b.closest('#ztm,#ztw'))return;const d=b.dataset,p=kopia(plan()),ij=x=>x.split(',').map(Number);
  if(d.a==='mapa'){location.hash='mapa';C.mapa?.trasa();return}
  if(d.a==='cargo'){b.disabled=true;
    try{const j=await C.api('/api/cargo',{});await C.wczytaj();await policz();
      j.zmiana?kom(j.ile?`Trasa ma teraz aktualne cargo: ${F(Math.round(j.ile))} SCU, oznaczone jako kupione.`:'Statek jest pusty, więc usunąłem z trasy stare cargo.',['Cofnij',()=>zapisz(p)]):kom(j.ile?'Trasa ma już aktualne cargo.':'Nie widzę cargo na statku. Jeśli coś wieziesz, otwórz kiosk w grze i spróbuj ponownie.')}
    catch(x){kom(x.message===/*pl*/'brak'?'Uruchom ponownie Astra Hub.':'Nie udało się dodać cargo. Spróbuj jeszcze raz.')}
    b.disabled=false}
  else if(d.a==='start'){p.od=Date.now();if(await zapisz(p))kom('Trasa rozpoczęta. Od teraz zakupy i sprzedaże z gry odhaczają kroki.')}
  else if(d.a==='nowo'){const n=czysta(p);n.od=Date.now();await zapisz(n)}
  else if(d.a==='kurs'){b.disabled=true;try{await C.api('/api/kurs',{});await C.wczytaj();await policz()}catch(x){kom(x.message)}b.disabled=false}
  else if(d.a==='stop')await zapisz(czysta(p));
  else if(d.a==='czysc'){if(await zapisz({n:'',od:null,p:[]}))kom('Trasa wyczyszczona.',['Cofnij',()=>zapisz(p)])}
  else if(d.a==='zapisz')oknoZ();
  else if(d.wcz){const x=C.docs[d.wcz];szt.close();if(x&&await zapisz({...czysta({...x,n:wlasna(x)}),z:d.wcz}))kom('Trasa wczytana.',p.p.length?['Cofnij',()=>zapisz(p)]:null)}
  else if(d.uz){const x=kopia(C.docs[d.uz]);try{await C.put([[d.uz,null]]);rysuj();kom('Usunięto zapisaną trasę.',['Cofnij',async()=>{await C.put([[d.uz,x]]).catch(()=>{});rysuj()}])}catch{}}
  else if(d.us){const [i,j]=ij(d.us);p.p[i].op.splice(j,1);if(!p.p[i].op.length)p.p.splice(i,1);await zapisz(p)}
  else if(d.zr){const [i,j]=ij(d.zr),w=W.p[i]?.op[j];const byl=kopia(p);Object.assign(p.p[i].op[j],{zr:1,q:w?.q||0,cena:w?.cena||0});if(await zapisz(p)&&W?.petla)kom('Oznaczono jako zrobione.',['Cofnij',()=>zapisz(byl)])}
  else if(d.od){const [i,j]=ij(d.od);p.p[i].op[j]={k:p.p[i].op[j].k,c:p.p[i].op[j].c,q:null};await zapisz(p)}
  else if(d.gora||d.dol){const i=+(d.gora??d.dol),n=d.gora?i-1:i+1;[p.p[i],p.p[n]]=[p.p[n],p.p[i]];await zapisz(p)}
  else if(d.co){const t=D?.T[d.co];if(!t)return;if(U.sys&&t.sys!==U.sys){U.sys=t.sys;$('zsy').value=t.sys}if(!pas(t)){U.rd=[...miejsca(),t.rodz];polaM()}U.gd=String(t.id);zapU();licz();lista();szczegol();kom(`Lista pokazuje teraz tylko to, co kupisz na ${t.n}.`,['Pokaż wszystko',()=>{U.gd='';zapU();lista()}])}
});
// Przeciąganie przystanku za uchwyt, myszką albo palcem. Z klawiatury to samo robią strzałki. Escape przerywa.
{const koniec=()=>{const c=ciag;ciag=null;if(!c)return;clearInterval(c.tim);c.li.classList.remove('cia');c.li.style.transform='';for(const x of c.l)x.classList.remove('przed','za');document.body.style.cursor='';return c};
const ruch=c=>{
  const sc=c.li.closest('.zsc'),b=sc.getBoundingClientRect(),sk=parseFloat(getComputedStyle($('zas')).zoom)||1;
  c.li.style.transform=`translateY(${(c.y-c.y0+sc.scrollTop*c.ws-c.s0*c.ws)/sk}px)`;
  // miejsce: przed pierwszym przystankiem, którego środek jest niżej niż kursor
  let n=c.l.findIndex(x=>{if(x===c.li)return false;const q=x.getBoundingClientRect();return c.y<q.top+q.height/2});if(n<0)n=c.l.length;
  if(n>=0&&c.l[n]&&c.zero&&n===0)n=1;
  const na=n>c.i?n-1:n;c.na=na;c.l.forEach((x,k)=>{x.classList.toggle('przed',na!==c.i&&k===n);x.classList.toggle('za',na!==c.i&&n===c.l.length&&k===n-1&&x!==c.li)});
  c.kr=c.y<b.top+50?-1:c.y>b.bottom-50?1:0;
};
$('ztr').addEventListener('pointerdown',e=>{
  const h=e.target.closest?.('.chw');if(!h||e.button||PR||ciag)return;e.preventDefault();if(document.activeElement?.dataset?.q)document.activeElement.blur();
  const li=h.closest('li'),l=[...$('ztr').querySelectorAll('li[data-prz]')],sc=li.closest('.zsc');
  ciag={i:+h.dataset.chw,na:+h.dataset.chw,li,l,y:e.clientY,y0:e.clientY,s0:sc.scrollTop,ws:parseFloat(getComputedStyle($('zas')).zoom)||1,zero:W?.p?.[0]?.t===0,id:e.pointerId,kr:0,plan:JSON.stringify(plan())};
  li.classList.add('cia');document.body.style.cursor='grabbing';ciag.tim=setInterval(()=>{if(ciag?.kr){sc.scrollTop+=ciag.kr*12;ruch(ciag)}},30);
});
addEventListener('pointermove',e=>{if(ciag&&e.pointerId===ciag.id){ciag.y=e.clientY;ruch(ciag)}});
addEventListener('pointerup',async e=>{if(!ciag||e.pointerId!==ciag.id)return;const c=koniec(),byl=plan();
  if(c.na===c.i||JSON.stringify(byl)!==c.plan){rysuj();return} // w trakcie przeciągania trasa mogła się zmienić
  const p=kopia(byl);p.p.splice(c.na,0,...p.p.splice(c.i,1));if(await zapisz(p))kom('Kolejność zmieniona.',['Cofnij',()=>zapisz(byl)])});
addEventListener('pointercancel',()=>{if(koniec())rysuj()});addEventListener('keydown',e=>{if(e.key==='Escape'&&koniec())rysuj()})}
$('zt').addEventListener('change',async e=>{const x=e.target.dataset.q;if(!x)return;const [i,j]=x.split(',').map(Number),p=kopia(plan()),q=Math.min(99999,+e.target.value.replace(/\D/g,'')||0);e.target.blur();last.ztr='';p.p[i].op[j].q=q||null;await zapisz(p)});
$('zpt').addEventListener('change',async e=>{const p=kopia(plan());p.petla=e.target.checked?1:0;e.target.blur();if(await zapisz(p))kom(p.petla?'Trasa jest teraz pętlą.':'Trasa skończy się na ostatnim przystanku.')});
$('zt').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.q)e.target.blur()});
$('zt').addEventListener('focusout',e=>{if(e.target.dataset?.q)setTimeout(rysuj)});
$('zbu').addEventListener('change',e=>{const d=e.target.value.replace(/\D/g,'');bud=d?Math.min(+d,1e10):null;e.target.blur();policz()});
// Kolumny wypełniają okno do dołu, cokolwiek jest nad nimi (pasek gry, ramka kiosku), więc strona się nie przewija
const mierz=()=>{const o=$('zko'),r=o.getBoundingClientRect();if(!r.width)return;const v=Math.ceil(r.top+scrollY+14)+'px';if(o.style.getPropertyValue('--zg')!==v)o.style.setProperty('--zg',v)};
{const ro=new ResizeObserver(mierz);for(const e of [...$('zko').parentElement.children,$('live'),document.querySelector('nav')])if(e&&e.id!=='zko')ro.observe(e);addEventListener('resize',mierz);addEventListener('hashchange',()=>setTimeout(mierz))}
const lad={};
function statekW(){
  const f=Object.keys(C.docs).filter(k=>k.startsWith('ships/')).map(k=>C.docs[k]).filter(x=>x.own!=='no').sort((a,b)=>a.added-b.added),w=C.wykryte?.()||[],s=H.S.statek,e=$('zsk');
  for(const x of [...f,...w])wezLad(x.id);
  const op=x=>`<option value="${E(x.id)}"${lad[x.id]&&!(lad[x.id].scu>0)?' disabled':''}>${E(x.name)}${lad[x.id]?lad[x.id].scu>0?`, ${F(lad[x.id].scu)} SCU`:', bez ładowni':''}</option>`,gr=(n,l)=>l.length?`<optgroup label="${n}">${l.map(op).join('')}</optgroup>`:'';
  if(document.activeElement!==e){set('zsk',(s?f.some(x=>x.id===s.id)?'':`<option value="${E(s.id)}">${E(s.n)}, ${s.cap} SCU</option>`:'<option value="">Wybierz statek</option>')+gr('Twój hangar',f)+gr('Widziane w grze',w)+'<option value="+">Dodaj inny statek…</option>');e.value=s?.id||''}
  $('zsp').hidden=!!s||!H.gotowe;
}
// statek widziany w grze trafia po wybraniu do hangaru jako własny; rodzaj można tam zmienić
$('zsk').addEventListener('change',async e=>{const v=e.target.value;e.target.blur();
  if(v==='+')C.dodajStatek();
  else if(v)try{const n=C.docs['ships/'+v]?null:C.wykryte().find(x=>x.id===v);if(n)await C.put([['ships/'+v,{id:v,name:n.name,own:'own',added:Date.now()}]]);await C.api('/api/statek-tras',{id:v});await C.wczytaj();kom('')}catch(x){kom(x.pokaz||x.message)}
  last.zsk='';statekW();licz();lista();szczegol();policz()});
function trasa(){
  statekW();if(document.activeElement!==$('zbu')){const b=F(bud??Math.max(0,(H.S.bal||0)-(H.S.res||0)));if($('zbu').value!==b)$('zbu').value=b}
  if(kl()!==klucz||W?.licze&&Date.now()-liczeT>4e3)policz();
  liczZapisane();
}

// ---------- pasek stanu gry; panel nad nim pokazuje się tylko wtedy, gdy czegoś wymaga: hasła, odpowiedzi albo nowej wersji
// odliczanie skoku albo załadunku w górnym pasku, na każdej zakładce
function timer(){
  const l=C.live,L=H.S.lad,zost=L?(L.do-Date.now())/1e3:0,q=l?.status==='ok'&&l.qt?.eta>0?l.qt:null;
  const [n,t]=q&&(q.state===4||zost<=0)?[`${q.state===4?'Skok':'Czas skoku'}${q.dest?' do '+q.dest:''}`,q.eta]:zost>0?[`${L.buy?'Załadunek':'Rozładunek'}, około`,zost]:PR&&!PR.bez?['Przykład: załadunek',270]:['',0];
  set('czas',n?`<span data-dym="${E(n)}">${E(n)}</span><b>${zegar(t)}</b>`:'');
}
// Progi ostrzeżeń o paliwie z ustawień, w procentach: [mało, bardzo mało]; 0 wyłącza. Korzysta z nich też Hangar.
const PROGI=[20,10],prog=x=>Number.isFinite(+x)?Math.max(0,Math.min(100,Math.round(+x))):null;
let pgi=PROGI;try{const p=JSON.parse(localStorage.getItem('sc-paliwo'));if(Array.isArray(p)&&p.length===2&&p.every(x=>typeof x==='number'&&prog(x)===x)&&(!p[0]||p[1]<=p[0]))pgi=p}catch{}
H.maloPaliwa=q=>{const r=Math.round(q*100);return pgi[1]&&r<=pgi[1]?2:pgi[0]&&r<=pgi[0]?1:0}; // q od 0 do 1; 2 = bardzo mało
$('uhf').insertAdjacentHTML('beforebegin',`<div role="group" aria-labelledby="upgn" id="upg"><b id="upgn">Ostrzeżenia o paliwie</b><small id="upgd">Od ilu procent zmienia się kolor paska paliwa. 0 wyłącza ostrzeżenie. Czerwone tło, gdy paliwa nie starczy na skok, działa zawsze.</small>${[['Mało, pomarańczowy','#ff9d45'],['Bardzo mało, czerwony','#ff4d5a']].map(([n,k],i)=>`<label><i style="background:${k}"></i><span>${n}</span><input type="number" min="0" max="100" step="1" inputmode="numeric" data-pg="${i}" aria-describedby="upgd">%</label>`).join('')}</div>`);
const pgU=()=>$('upg').querySelectorAll('input').forEach((e,i)=>{e.value=pgi[i]});pgU();
// czerwony nie może zaczynać się wyżej niż pomarańczowy, więc drugi próg idzie za zmienianym; puste pole wraca do domyślnej wartości
$('upg').addEventListener('change',e=>{const i=+e.target.dataset.pg,x=e.target.value===''?PROGI[i]:prog(e.target.value)??PROGI[i],n=[...pgi];n[i]=x;if(n[0]&&n[1]>n[0])n[1-i]=x;pgi=n;try{localStorage.setItem('sc-paliwo',JSON.stringify(pgi))}catch{}pgU();palGora()});
addEventListener('storage',e=>{if(e.key==='sc-paliwo')try{pgi=JSON.parse(e.newValue)||PROGI;pgU();palGora()}catch{}});
// Paliwo w górnym pasku: H wodorowe, Q kwantowe. Kolor według progów z ustawień; całe tło czerwone, gdy kwantowego nie starczy na skok.
function palGora(){
  const l=C.live,v=l?.status==='ok'?l.veh:null,S=C.stan?.statki||{},id=v?.id||Object.keys(S).sort((a,b)=>(b===H.statek().id)-(a===H.statek().id)||S[b].t-S[a].t)[0],zywe=v?.qf!=null,x=zywe?v:S[id],e=$('pal');
  const w=[['H','Paliwo wodorowe',x?.h2],['Q','Paliwo kwantowe',x?.qf]].filter(r=>r[2]!=null).map(([a,n,q])=>[a,n,Math.max(0,Math.min(100,q*100))]);e.hidden=!w.length;if(!w.length)return;
  const p=C.paliwo?.(),brak=p?.k==='zle';e.classList.toggle('brak',brak);e.classList.toggle('dawne',!zywe);
  set('pal',w.map(([a,,q])=>`<span>${a}<i style="--q:${q.toFixed(1)}%${['',';--k:#ff9d45',';--k:#ff4d5a'][H.maloPaliwa(q/100)]}"></i></span>`).join(''));
  const o=[...w.map(([,n,q])=>`${n}: ${Math.round(q)}%`),zywe?'':'Ostatni odczyt ze statku.',p?.a,p?.o].filter(Boolean).join('\n');if(e.dataset.dym!==o){e.dataset.dym=o;e.setAttribute('aria-label',o.replace(/\n/g,', '))}
  palD=`<div class="dpa">${w.map(([a,n,q])=>`<span><b>${a}</b> ${n}</span><b${['',' class="uw"',' class="zl"'][H.maloPaliwa(q/100)]}>${Math.round(q)}%</b><i style="--q:${q.toFixed(1)}%${['',';--k:#ff9d45',';--k:#ff4d5a'][H.maloPaliwa(q/100)]}"></i>`).join('')}</div>${p?.a?`<p class="dpu ${brak?'zl':'uw'}">${E(p.a)}</p>`:''}${p?.o?`<p>${E(p.o)}</p>`:''}${zywe?'':'<small>Ostatni odczyt ze statku.</small>'}`;
}
let palD='';H.dymki.pal=()=>palD;$('pal').tabIndex=0;
// przycisk cen: ile źródeł odpowiedziało z ilu; kiedy i które, mówi podpowiedź
let zceT=0;
function zrodlaP(){
  const b=$('zce'),l=D?.zr;if(b.disabled||Date.now()<zceT)return;
  const n=l?.filter(x=>x.ok).length;b.className=!l||n===l.length?'':n?'cz':'zle';set('zce',`Odśwież ceny${l?` <b>${n}/${l.length}</b>`:''}`);
  const o=(l||[]).map(x=>x.n+': '+(x.ok?'pobrano '+wiek(x.at):'nie odpowiada'+(x.at?', ostatnie dane: '+wiek(x.at):''))).join('\n');if(b.dataset.dym!==o)b.dataset.dym=o;
}
function pasek(){
  const l=C.live,ok=l?.status==='ok',a=C.docs['state/ask'],S=H.S;
  const musi=l?.status==='off'||l?.status==='haslo'||l?.status==='zle-haslo'||!!a||!$('lsv').hidden;
  document.body.classList.toggle('gra2',musi);zrodlaP();
  $('zs0').className='kr '+(ok?'ok':'nie');const t=$('ls').textContent;if($('zs0').textContent!==t)$('zs0').textContent=t;
  set('zs1',ok&&l.loc?.h?.length?`Miejsce <b>${E(l.loc.h.at(-1))}</b>`:musi?'':E(C.rada||''));
  set('zs2',S.bal!=null?`Saldo <b>${F(S.bal)}</b>`:'');
  const pl=ok?C.paliwo?.():null;set('zs3',pl?.a?`<span class="${pl.k==='zle'?'zl':'uw'}">${E(pl.a)}</span>`:'');
  const k=C.kiosk,BL={start:'Windows nie uruchomił odczytu','brak-ocr':'brak rozpoznawania tekstu w Windows'};$('zki').hidden=!k;$('zki').setAttribute('aria-pressed',String(!!k?.wl));const kt=`Odczyt kiosku: ${k?.wl?'włączony':'wyłączony'}`;if($('zki').textContent!==kt)$('zki').textContent=kt;
  // odczyt kiosku w jednym wpisie: ile z ilu towarów i co się dzieje; szczegóły są w podpowiedzi
  if(!k?.wl)set('zs5','');else{
    const il=k.tow?.length||0,brak=(k.tow||[]).filter(x=>x.q==null).map(x=>x.n),kiedy=k.t?dt(k.t):'',gotowe=k.n&&!brak.length;
    const [s,op,kl]=k.st==='blad'?['błąd odczytu',(BL[k.blad]||{czas:'Windows nie odpowiedział na czas','brak-gry':'nie widzę okna gry',zminimalizowana:'gra jest zminimalizowana'}[k.blad]||'nie udało się zrobić zrzutu')+'. Otwórz kiosk jeszcze raz.','uw']:
      k.st==='czeka'?['czekam na kiosk','Otwórz kiosk w grze, a panel odczyta ilości z ekranu.','']:
      k.faza==='bezMiejsca'?['nieznana stacja','Widzę listę, ale nie wiem, do której stacji ją przypisać, więc nic nie zapisuję.','uw']:
      gotowe?[`gotowe, ${kiedy}`,k.czyta?'Wszystko zapisane. Sprawdzam dalej, czy coś się zmienia.':'Odczyt zakończony, wszystko zapisane.','ok']:
      !k.czyta?k.n?[`zakończony, ${kiedy}`,'Brakujących nie było widać na ekranie.','uw']:['nic nie zapisano','Otwórz kiosk jeszcze raz i zostaw listę na ekranie około 15 sekund.','uw']:
      k.faza==='tlo'?['wróć do gry','Czytam tylko wtedy, gdy gra jest aktywnym oknem. Wróć do gry i zostaw kiosk na ekranie.','uw']:
      k.faza==='zapisane'?['przewiń listę','Brakujących jeszcze szukam, przewiń do nich listę.','uw']:
      k.faza==='szukam'?['szukam listy','Szukam listy „Shop inventory” na ekranie gry.','ja']:['czytam…','Zostaw listę towarów na ekranie.','ja'];
    set('zs5',`Odczyt kiosku ${il?`<b>${k.n||0} z ${il}</b> `:''}<span class="${kl}">${s}</span>`);
    const tyt=op+(brak.length&&k.n?` Brakuje: ${brak.join(', ')}.`:'');if($('zs5').dataset.dym!==tyt)$('zs5').dataset.dym=tyt;
  }
  if(k?.t&&k.t!==kioT){const p=kioT;kioT=k.t;if(p||kiedy&&k.t>kiedy)pobierz(true)}
}
$('zki').addEventListener('click',async()=>{try{await C.api('/api/kiosk',{wl:!C.kiosk?.wl});await C.wczytaj()}catch(x){kom(x.message)}});
$('zce').addEventListener('click',async()=>{const b=$('zce');b.disabled=true;set('zce','Pobieram…');let t='';
  try{const j=await C.api('/api/ceny',{});if(j.zr&&D)D.zr=j.zr;if(j.error)t='Raz na minutę';else{await C.wczytaj();await pobierz(true)}}catch{t='Nie udało się'}
  b.disabled=false;if(t){set('zce',t);zceT=Date.now()+3e3}else zrodlaP()});
let tuB='';
const krok=()=>{if(!H.gotowe)return;timer();palGora();
  // rozpoczęta trasa liczy się też na innych zakładkach, bo od niej zależy alarm paliwa
  if(!aktywna()){if(plan().od){if(!D&&Date.now()-kiedy>6e4)pobierz();if(kl()!==klucz||W?.licze&&Date.now()-liczeT>4e3)policz()}return}
  polaM();pasek();pobierz();const h=tuH();if(h!==tuB){tuB=h;lista();szczegol();rysuj()}trasa()};
// ---------- paliwo kwantowe: czy starczy na skok, który trwa albo jest wybrany, i na następny odcinek rozpoczętej trasy
C.paliwo=()=>{
  if(!H.gotowe)return null;
  const prc=x=>Math.max(0,Math.round(x*100))+'%',Gm=x=>F(Math.round(x))+' Gm';
  const l=C.live,mem=Object.entries(C.stan?.statki||{}).sort((a,b)=>(b[0]===H.statek().id)-(a[0]===H.statek().id)||b[1].t-a[1].t)[0];
  // poza statkiem gra nie podaje paliwa: liczy się ostatni zapamiętany stan
  const v=l?.veh?.qf!=null?l.veh:mem&&(!l?.veh||l.veh.id===mem[0])?{id:mem[0],qf:mem[1].qf}:null,z=v&&C.stan?.zuz?.[v.id];if(v?.qf==null)return null;
  if(!z)return {k:'?',t:'Jeszcze nie wiem',o:'Zużycie poznam podczas pierwszego skoku tym statkiem.'};
  const q=l?.qt?.dist>0&&(l.qt.state===3||l.qt.state===4)?l.qt:null,leci=q?.state===4;
  // odcinki trasy: od przystanku, na którym stoi gracz, albo od poprzedniego, gdy jeszcze do niego leci
  const P=plan().od&&W?.teraz!=null?W.p:[],i=W?.teraz??0,stoi=j=>!!P[j]?.t&&!!D?.T[P[j].t]&&tuT(D.T[P[j].t]),odc=j=>{while(P[j]?.dyst===0)j++;return P[j]?.dyst>0?{gm:P[j].dyst,cel:P[j].n}:null}; // kolejne przystanki na tej samej stacji to nie skok
  let zost=v.qf,gdzie='',n=null;
  if(leci){zost-=q.dist/1e9*z.r;
    if(zost<0)return {k:'zle',t:'Za mało',o:`Do celu ${Gm(q.dist/1e9)}, a paliwa starczy na ${Gm(v.qf/z.r)}.`,a:'Za mało paliwa kwantowego, żeby dokończyć ten skok!'};
    n=odc(i+1);gdzie=n?P[i].n:'';
  }else if(q)n={gm:q.dist/1e9,cel:q.dest};
  else if(stoi(i)){n=odc(i+1);gdzie=P[i].n}
  else if(i===0&&W?.powrot?.dyst>0&&W.kurs>1&&stoi(P.length-1)){n={gm:W.powrot.dyst,cel:P[0].n};gdzie=P.at(-1).n}
  else if(stoi(i-1)){n=odc(i);gdzie=P[i-1].n}
  if(!n)return {k:'?',t:'Jeszcze nie wiem',o:`Nie znam długości następnego skoku. Paliwa starczy na ok. ${Gm(zost/z.r)}.`};
  const p=n.gm*z.r,k=zost<p*1.05?'zle':zost<p*1.25?'styk':'ok',cel=n.cel?' do '+n.cel:'',tank=gdzie?` Zatankuj na ${gdzie}.`:' Zatankuj przed skokiem.';
  return {k,t:k==='zle'?'Za mało':k==='styk'?'Na styk':'Wystarczy',o:`${leci?'Po dolocie zostanie '+prc(zost)+', skok':'Skok'}${cel} zużyje ok. ${prc(p)} (${Gm(n.gm)}).`,
    a:k==='zle'?`Brakuje paliwa kwantowego na następny skok${cel}.${tank}`:k==='styk'?`Paliwa kwantowego na następny skok${cel} starczy na styk.${tank}`:''};
};
// mapa: przejście do listy tego, co można kupić w danym miejscu
const pokazT=id=>{const t=D?.T[id];if(!t)return false;if(U.sys&&t.sys!==U.sys){U.sys=t.sys;$('zsy').value=t.sys}if(!pas(t)){U.rd=[...miejsca(),t.rodz];polaM()}U.gd=String(t.id);zapU();location.hash='handel';licz();lista();szczegol();return true};
// mapa rysuje trasę także wtedy, gdy zakładka Handel jest zamknięta, więc tu też trzeba ją przeliczyć
const trasaM=()=>{if(H.gotowe&&(kl()!==klucz||W?.licze&&Date.now()-liczeT>4e3))policz();if(PR?.p)return {od:null,n:2,W:PR.W,pr:1};const p=plan();return {od:p.od,n:p.p.length,W:p.p.length&&W?.p?.length?W:null}};
C.zasoby={przyklad,naj,potencjal,filtr:()=>({sys:U.sys,rd:miejsca()}),pokazT,pobierz,trasaM,get D(){return D},get Z(){return Z},get W(){return W}};
setInterval(krok,1000);addEventListener('hashchange',krok);krok();
});
