// Nowa wersja panelu: przycisk w górnym pasku, panel z listą zmian i sekcja w ustawieniach. Pobieranie i podmiana plików: aktualizacja.mjs.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C.H,$=i=>document.getElementById(i);if(!H?.szuflada)return;
const {E}=H,st=document.createElement('style');st.textContent=`
#akb{min-height:36px;padding:0 12px;border:1px solid var(--coral);border-radius:8px;background:var(--coral);color:var(--dark);font-size:15px;font-weight:700;white-space:nowrap}#akb:hover{background:#ffab8d}#akb[hidden]{display:none}#akb.zle{background:none;color:#ffb35c;border-color:#ffb35c}
#akw{margin:0 0 4px;font-size:21px;font-weight:700}#aki{margin:0 0 14px;font-size:15px;color:var(--dim)}#akg{width:100%;min-height:46px}#akg[hidden]{display:none}#aks{margin:10px 0 0;font-size:15px;line-height:1.4;min-height:21px}#aks.zl{color:#ff8087}
#ako{margin-top:16px;padding-top:4px;border-top:1px solid var(--line);font-size:15px;line-height:1.45}#ako:empty{display:none}#ako h3{margin:16px 0 6px;font-size:17px}#ako ul{margin:0;padding-left:20px}#ako li{margin:6px 0;color:var(--dim)}#ako li b{color:var(--ink)}#ako p{margin:12px 0 0;max-width:none}
#uak{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}#uak b{font-size:15px}#uak small{grid-column:1;font-size:13px;line-height:1.35;color:var(--dim)}#uak button{grid-column:2;grid-row:1/3;min-height:36px;padding:0 12px;font-size:14px}
#usf{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 14px;align-items:center;margin-top:10px;padding:16px 0 4px;border-top:1px solid var(--line);font-size:13px;line-height:1.45;color:var(--dim)}#usf svg{width:58px;height:auto;grid-row:1/5}#usf b{font-size:17px;color:var(--ink)}#usf a{color:var(--cyan)}#usf small{grid-column:1/-1;margin-top:8px;font-size:12px}`;document.head.append(st);
$('pow').insertAdjacentHTML('beforebegin','<button type="button" id="akb" aria-haspopup="dialog" hidden></button>');
const pan=H.szuflada('akp','p','460px','Aktualizacja','<p id="akw"></p><p id="aki"></p><button type="button" class="main" id="akg"></button><p id="aks" role="status"></p><div id="ako"></div>');document.querySelector('.uch[data-szuf=akp]').remove();
$('uhf').insertAdjacentHTML('afterend','<div id="uak"><b>Aktualizacje</b><small id="uas" role="status"></small><button type="button" id="uab">Sprawdź</button></div>');
// stopka: kto to zrobił, wersja, data i kod źródłowy
$('ustaw').firstElementChild.insertAdjacentHTML('beforeend','<footer id="usf"><b>Astra Hub</b><span>Stworzone przez AstraSoft</span><span id="usw"></span><span id="usp"></span><small>Nieoficjalny projekt fanowski, niezwiązany z Cloud Imperium Games. <a href="https://github.com/AstraSoftLabs/AstraHub" target="_blank" rel="noopener">Kod i wydania na GitHubie</a></small></footer>');
{const s=$('sygnet').cloneNode(true);s.removeAttribute('id');s.removeAttribute('role');s.removeAttribute('aria-label');s.setAttribute('aria-hidden','true');$('usf').prepend(s)}
async function stopka(){try{const {wyd:w}=await C.api('/api/aktualizacja');if(!w)return;$('usw').textContent=w.w?`Wersja ${w.n?`${w.n} (${w.w})`:w.w}`+(w.rob?' z nowszymi zmianami':''):'';$('usp').textContent=w.d?`Data produkcji: ${new Date(w.d+'T12:00').toLocaleDateString('pl-PL',{day:'numeric',month:'long',year:'numeric'})}`:''}catch{}}
let S=null,trwa=false,blad='',szuka=false;
const txt=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t};
// lista zmian z wydania: nagłówki **…**, punkty „- ”, pogrubienia i linki jako zwykły tekst
const linia=s=>E(s.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1')).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'$1');
function opisH(t){let w='',ul=false;for(const s of String(t||'').split('\n').map(s=>s.trim()).filter(Boolean)){const p=s.match(/^[-*] (.+)/),n=s.match(/^\*\*([^*]+)\*\*$|^#+ (.+)/);if(ul&&!p){w+='</ul>';ul=false}if(p){if(!ul){w+='<ul>';ul=true}w+=`<li>${linia(p[1])}</li>`}else w+=n?`<h3>${E(n[1]||n[2])}</h3>`:`<p>${linia(s)}</p>`}return w+(ul?'</ul>':'')}
function rysuj(){
  const a=C.akt,b=$('akb');
  const co=trwa||a?.st==='restart'?'trwa':a?.po||(['gotowa','instalator','link'].includes(a?.st)?'nowa':'');b.hidden=!co;b.className=co==='cofnieta'?'zle':'';
  txt('akb',co==='nowa'?'Nowa wersja':co==='ok'?'Co nowego':co==='cofnieta'?'Aktualizacja nieudana':co?'Aktualizuję…':'');
  $('uab').hidden=!a?.ta;$('uab').disabled=szuka||a?.st==='sprawdzam';txt('uab',co==='nowa'?'Pokaż':'Sprawdź');
  txt('uas',!a?.ta?'Aktualizacje są wyłączone, żeby nie nadpisać zmian.':szuka||a.st==='sprawdzam'?'Sprawdzam…':a.st==='aktualna'?'To najnowsza wersja.':a.st==='blad'?'Nie udało się sprawdzić. Spróbuj później.':a.nowa?`Dostępna jest wersja ${a.nowa}.`:'Nowe wersje sprawdzam przy starcie i co 6 godzin.');
  if(!pan.open||!S)return;
  const po=S.po,g=$('akg');txt('akw',po==='ok'?`Masz wersję ${S.ta}`:S.nowa?`Wersja ${S.nowa}`:'');
  txt('aki',po==='ok'?'Aktualizacja się udała. Oto zmiany:':po==='cofnieta'||S.st==='cofnieta'?`Nowa wersja nie uruchomiła się, więc wróciła poprzednia: ${S.ta}. Twoje dane są bez zmian. Możesz pobrać instalator.`:S.st==='instalator'?'Ta wersja zmienia też samo okno aplikacji, więc potrzebny jest instalator. Twoje dane zostaną.':S.st==='link'?'Pobierz ją ze strony wydania. Twoje dane zostaną.':`Masz wersję ${S.ta}. Nowa jest już pobrana, a jej instalacja trwa kilka sekund. Twoje dane zostaną.`);
  g.hidden=po==='ok';g.disabled=trwa;txt('akg',trwa?'Aktualizuję…':S.st==='gotowa'?'Zaktualizuj i uruchom ponownie':'Otwórz stronę pobierania');
  txt('aks',trwa?'Za chwilę Astra Hub uruchomi się ponownie.':blad);$('aks').className=blad&&!trwa?'zl':'';
  const o=opisH(window.naJezyk&&S.opis?.en||S.opis?.pl);if($('ako').dataset.o!==o){$('ako').dataset.o=o;$('ako').innerHTML=o}
}
async function otworz(){blad='';try{S=await C.api('/api/aktualizacja')}catch(e){return}const d=$('ustaw');if(d.open)d.close();if(!pan.open)pan.showModal();rysuj()}
$('akb').addEventListener('click',otworz);
pan.addEventListener('close',()=>{if(S?.po){C.api('/api/aktualizacja',{widziane:1}).catch(()=>{});S=null}});
$('akg').addEventListener('click',async()=>{
  if(S?.st!=='gotowa'){open(S.strona,'_blank','noopener');return}
  trwa=true;blad='';rysuj();try{await C.api('/api/aktualizuj',{});setTimeout(()=>{trwa=false;rysuj()},6e4)}catch(e){trwa=false;blad=e.message}rysuj()});
$('uab').addEventListener('click',async()=>{if(['gotowa','instalator','link','cofnieta'].includes(C.akt?.st))return otworz();szuka=true;rysuj();try{await C.api('/api/aktualizacja',{})}catch{}szuka=false;rysuj()});
$('ust').addEventListener('click',()=>{rysuj();stopka()});setInterval(rysuj,1000);rysuj();
});
