// Rdzeń strony: dane z serwera panelu, stan na żywo z gry i sekcja połączenia. Zakładki korzystają z window.centrumLokal.
{
const $=i=>document.getElementById(i);
let docs={},rev=0,gotowe=false,live={status:'laczy'},stan=null,glog=null,kio=null,car=null,akt=null,off=false,askId='';
// stan dziennika i jego wpisy; nowa tablica powstaje tylko po zmianie danych, więc zakładki porównują ją przez ===
const ZERO={bal:null,step:0,hold:0,res:10000},RAFT={n:'Argo RAFT',cap:192,box:32};
let S=ZERO,G=[];
const E=s=>String(window.naJezyk?naJezyk(s):s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const F=n=>Math.round(n).toLocaleString('pl-PL',{useGrouping:'always'});
// H: wspólne części zakładek; handel.js i ladownia.js dopisują tu swoje
const H={E,F,statek:()=>S.statek||RAFT,get S(){return S},get G(){return G},get gotowe(){return gotowe}};
window.centrumLokal={H,get docs(){return docs},get live(){return off?{status:'off'}:live},get kiosk(){return kio},get cargo(){return car},get akt(){return akt},get stan(){return stan},get log(){return glog},api:(u,b)=>api(u,b),put:o=>put(o),wczytaj:()=>load(),cofnij:()=>cofnij(),odswiez:null,get rada(){return off?'':HINT[live.status]||''}};
const api=async(u,b)=>{const r=await fetch(u,b?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}:{});const j=await r.json();if(j?.error&&window.naJezyk)j.error=naJezyk(j.error);if(!r.ok)throw Error(j.error||'błąd');return j};
const nowe=()=>{S={...ZERO,...docs['state/main']};G=Object.keys(docs).filter(k=>k.startsWith('log/')).map(k=>({...docs[k],id:k.slice(4)}));gotowe=true;draw()};
const load=async()=>{const j=await api('/api/db');docs=j.docs;rev=j.rev;nowe()};
// zapis: [ścieżka, dane albo null]
const put=async ops=>{
  try{const j=await api('/api/db',{ops,rev});for(const [p,d] of ops)d===null?delete docs[p]:docs[p]=structuredClone(d);rev=j.rev;nowe()}
  catch(e){await load().catch(()=>{});throw e}
};
// Cofa ostatni wpis dziennika. Saldo podaje gra, a wybrany statek zmienia się tylko z ładunkiem na pokładzie.
async function cofnij(){
  const e=G.reduce((a,x)=>!a||x.t>a.t?x:a,null);if(!e)return;
  const n={...S,...e.prev};if(live.status==='ok'&&!off)n.bal=S.bal;if(!n.hold)n.statek=S.statek;delete n.expect;delete n.lad;
  await put([['state/main',n],['log/'+e.id,null],...(e.pp&&n.route?[['prices/'+n.route,e.pp]]:[])]);
}

const css=`#ls{display:flex;align-items:center;gap:12px}#ls::before{content:'';width:12px;height:12px;border-radius:50%;flex:none;background:#8895b8}#live.gra #ls::before{background:#5fe3a1;box-shadow:0 0 0 5px #5fe3a130,0 0 14px #5fe3a1}#live.brak #ls::before{background:#ffb52e}
#lsv{margin:12px 0 0;padding:12px 16px;border-radius:4px;background:var(--sand);color:var(--dark);font-weight:600}
#lh{display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;justify-content:space-between}#lh h2{margin:0}
#ld{margin-top:16px;padding:14px 16px;background:var(--sand);color:var(--dark);border-radius:4px}#ld button{color:var(--dark);border-color:#8d6a45}#ld button:hover{background:#ffe5c2}#ld .flex{margin-top:10px}
#ld input{background:#fff;color:var(--dark);border-color:#8d6a45}#ld label{color:var(--dark);flex:0 1 170px}
#lp{margin-top:14px}#lp ol{margin:0 0 12px;padding-left:22px}`;
const html=`<div><div id="lh"><h2 id="ls">Łączę z grą…</h2></div><p id="lsv" role="alert" hidden>Działa stara wersja panelu, więc nowe opcje i filtry nie są uwzględniane. Uruchom ponownie Astra Hub, żeby włączyć nową. Dane zostaną.</p><p id="lm" class="dim" role="status"></p>
<div id="lp" hidden><ol><li>W grze otwórz Options, Comms, FOIP, VR &amp; Head Tracking i przewiń na koniec.</li><li>Ustaw Game Telemetry na Yes. Local Services Access zostaw na Local Only.</li><li>Kliknij Game Telemetry Passphrase, żeby skopiować hasło, i wklej je tutaj.</li></ol>
<form id="lf" class="flex" style="max-width:560px"><label for="lpw">Hasło telemetrii z gry<input id="lpw" type="password" autocomplete="off" maxlength="128"></label><button class="main">Połącz</button></form></div>
<form id="ld" hidden><b id="lt"></b><div class="flex"><label for="lq">Liczba SCU<input id="lq" inputmode="numeric" autocomplete="off"></label><button class="main">Zapisz</button><button type="button" id="ln0">To nie był handel</button></div></form></div>`;
const ST={laczy:'Łączę z grą…',czeka:'Łączę z grą…',haslo:'Połącz panel z grą','zle-haslo':'Hasło nie pasuje','brak-gry':'Czekam na grę',cisza:'Gra nie wysyła danych','blad-danych':'Nieznany format danych'};
const HINT={'zle-haslo':'Skopiuj hasło z gry jeszcze raz.','brak-gry':'Uruchom grę i sprawdź, czy opcja Game Telemetry jest ustawiona na Yes. Panel połączy się sam.',cisza:'To normalne podczas ładowania. Panel czeka na kolejne dane.','blad-danych':'Gra mogła zmienić telemetrię w nowym patchu. Panel działa dalej bez danych na żywo.'};
function draw(){
  const l=live,ok=l.status==='ok';
  $('ls').textContent=off?'Serwer panelu nie działa':ok?(l.gra===3?'Połączono z grą':'Połączono, gra jest w menu lub się ładuje'):ST[l.status]||'Brak połączenia';
  const need=l.status==='haslo'||l.status==='zle-haslo';
  $('lp').hidden=off||!need;
  if(off)$('lm').textContent='Uruchom ponownie Astra Hub. Nie wpisuj teraz zmian.';
  else if(!$('lm').dataset.k)$('lm').textContent=HINT[l.status]||'';
  $('live').classList.toggle('gra',ok&&!off&&l.gra===3);$('live').classList.toggle('brak',off||!ok);
  const a=docs['state/ask'];
  $('ld').hidden=!a||off;
  if(a&&askId!==a.id+a.d){askId=a.id+a.d;$('lq').value=a.q;
    $('lt').textContent=`Saldo ${a.d<0?'spadło':'wzrosło'} o ${F(Math.abs(a.d))} aUEC na ${a.miejsce}. Ile SCU ${a.c} ${a.buy?'kupiłeś':'sprzedałeś'}?`}
}
// odmierzanie w osobnym wątku: w karcie zasłoniętej przez grę przeglądarka spowalnia zwykłe liczniki nawet do minuty
const zegar=new Worker('/zegar.js');zegar.onmessage=()=>poll();
async function poll(){
  try{
    const j=await api('/api/live');off=false;live=j.live;kio=j.kiosk||null;car=j.cargo||null;akt=j.akt||null;$('lsv').hidden=j.stara===false;stan=j.stan||null;glog=j.log||null;
    if(j.rev!==rev)await load();
  }catch(e){off=true}
  draw();window.centrumLokal.odswiez?.();window.centrumLokal.tyk?.();zegar.postMessage(0);
}
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const s=document.createElement('section');s.className='band';s.id='live';s.innerHTML=html;document.body.prepend(s);
$('lf').addEventListener('submit',async e=>{e.preventDefault();const v=$('lpw').value.trim();if(!v)return;try{await api('/api/haslo',{haslo:v});$('lpw').value='';live={status:'czeka'};draw()}catch(x){note(x.message)}});
const odp=async q=>{try{await api('/api/odp',{q});await load();draw()}catch(x){note(x.message)}};
$('ld').addEventListener('submit',e=>{e.preventDefault();const q=parseInt($('lq').value,10);if(q>0)odp(q)});
$('ln0').addEventListener('click',()=>odp(null));
let nt;const note=(t,ms=8000)=>{const m=$('lm');m.textContent=t;m.dataset.k=1;clearTimeout(nt);nt=setTimeout(()=>{delete m.dataset.k;m.textContent='';draw()},ms)};
poll();
}
