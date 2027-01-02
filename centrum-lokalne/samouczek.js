// Samouczek: podświetla kolejne części zakładki i je objaśnia. Nowa zakładka potrzebuje tylko swojej listy w KROKI.
// Zakładka może mieć C.<nazwa>.przyklad(true/false): pokazuje na czas samouczka przykład tam, gdzie gracz nie ma jeszcze danych.
// Krok: [tytuł, tekst, selektory, widok]; widok to nazwa dla C.<zakładka>.widok(). Krok, którego elementu nie widać, wypada. Podświetla pierwszy widoczny element z listy. Samouczek niczego nie klika i nie zmienia.
addEventListener('DOMContentLoaded',()=>{
const C=window.centrumLokal,H=C?.H,$=i=>document.getElementById(i);if(!H||!$('ust'))return;
const KROKI={zasoby:[
['Jak działa Handel','Po lewej wybierasz zasób, pośrodku stacje, a po prawej układasz z nich trasę. Czego jeszcze nie masz, pokażę na przykładzie. Samouczek niczego nie zmienia, a wrócisz do niego przyciskiem „?” w prawym górnym rogu.',['#zko']],
['Stan gry','Miejsce, saldo i paliwo przychodzą same z gry, gdy jest uruchomiona. Ceny pochodzą od graczy (UEX i SC Trade Tools) i odświeżają się co godzinę. „Odśwież ceny” pobiera je od razu, a liczba obok mówi, ile źródeł odpowiedziało.',['#zst']],
['1. Zawęź listę','Wybierz układ i rodzaje miejsc, do których chcesz latać. „Tu jestem” pokazuje tylko to, co kupisz na stacji, na której stoisz, a „Wyczyść” wraca do wszystkich stacji.',['#zl .zfi']],
['2. Wybierz zasób','Spread to różnica między średnią ceną sprzedaży i kupna. „Za ładunek” to zysk z najlepszej pary stacji dla Twojego statku, więc od tej kolumny najlepiej zacząć. Kliknij nagłówek, żeby posortować, a wiersz, żeby zobaczyć szczegóły.',['#zl .zsc']],
['Czy to się opłaca','Tu widać średnie ceny i spread wybranego zasobu. Kolorem żółtym panel zawsze oznacza Twoje własne transakcje i odczyty. „Dodaj najlepszą parę” od razu wstawia do trasy zakup i sprzedaż.',['#zd']],
['3. Wybierz stacje','Przy każdej stacji jest cena, zapas i wiek zgłoszenia. Im starsze zgłoszenie, tym mniej pewne. „+ Kup” dodaje do trasy zakup, a w tabeli niżej „+ Sprzedaj” dodaje sprzedaż. Możesz łączyć wiele zasobów i przystanków.',['#zdt .zdz','#zd']],
['Statek i budżet','Od nich zależy, ile towaru zmieści się na trasie i na ile Cię stać. Budżet bierze się z salda w grze. Inny statek dodasz w zakładce Hangar.',['#zt .zkn']],
['4. Ułóż trasę','Tu pojawiają się przystanki. Strzałki zmieniają ich kolejność, a puste pole przy zakupie oznacza całe wolne miejsce w ładowni. „Co tu kupić?” pokazuje na liście po lewej towary z tej stacji.',['#ztr .zpr','#ztr']],
['Sprawdź wynik','Zysk zakłada pełną ładownię i uwzględnia ceny oraz opłatę za załadunek, ale nie paliwo. Czas i zysk na godzinę to szacunki. Jeśli czegoś brakuje, na przykład miejsca sprzedaży, pod kwotami pojawi się ostrzeżenie.',['#zts','#ztr']],
['5. Ruszaj','Gdy trasa jest gotowa, kliknij „Zacznij trasę”. Od tej chwili zakupy i sprzedaże w grze same odhaczają kroki. Masz już towar na statku? „Sync cargo” dodaje go do trasy jako kupiony. „Zapisz” zachowuje trasę na później, z nazwą albo bez.',['#ztg']],
['Czas załadunku','Po zakupie panel odlicza tutaj czas załadunku. Licznik widać na każdej zakładce. Sygnał na koniec odliczania włączysz w ustawieniach pod zębatką.',['#czas:not(:empty)','#rog']],
['Zapisane trasy','Ten panel przechowuje Twoje trasy razem z zyskiem przy obecnych cenach i średnim czasem. „Wczytaj” wstawia trasę z powrotem, a po zmianach „Zapisz” pozwoli ją nadpisać.',['.uch[data-szuf=ztras]','#ztg [data-szuf=ztras]']],
['Dokładniejsze zapasy','Zapasy od graczy bywają stare. Po włączeniu odczytu kiosku panel robi zrzut okna gry, gdy otworzysz w niej kiosk z towarami, odczytuje z niego zapas i od razu kasuje zrzut. Nic nie jest wysyłane. To już wszystko, powodzenia na trasie!',['#zki']]
],
statystyki:[
['Jak działają Statystyki','Tu widać, ile naprawdę zarabiasz na handlu. Zakupy i sprzedaże dopisują się same z gry, także te zrobione przy wyłączonym panelu, gdy tylko uruchomisz go ponownie. Jeśli nie masz jeszcze transakcji, pokażę to na przykładzie.',['#hst>div']],
['Wybierz okres','Okres zmienia wszystkie liczby i wykresy na tej zakładce. „Dziś” liczy się od północy. Zysk trafia do dnia sprzedaży, nawet jeśli towar był kupiony wcześniej.',['#hok']],
['Podsumowanie','Zysk z handlu to przychód ze sprzedaży minus koszt zakupu i opłaty za załadunek. Nie obejmuje paliwa. „Zysk na SCU” pozwala porównać kursy niezależnie od tego, ile towaru mieści statek.',['#ssm']],
['Twoje towary','Każdy wiersz to jeden towar, a pasek pokazuje jego zysk na tle najlepszego. Kliknij nagłówek, na przykład „Na SCU”, żeby posortować listę. Kliknij wiersz, żeby zobaczyć szczegóły towaru.',['#sli .sps']],
['Szczegóły towaru','Zysk, marża i średnie ceny wybranego towaru. Jeśli część czeka jeszcze na sprzedaż albo panel nie zna kosztu zakupu, pod kafelkami pojawi się o tym informacja.',['#sdk']],
['Ceny w czasie','Jedna linia to ceny, po których kupujesz, a druga te, po których sprzedajesz. Im większy odstęp między nimi, tym więcej zarabiasz na SCU. Najedź na punkt, żeby zobaczyć stację, ilość i datę.',['#sde .wyk section:first-child']],
['Zysk z każdej sprzedaży','Jeden słupek to jedna sprzedaż. Porównaj ilości, zanim ocenisz słupek: niski może oznaczać mały ładunek, a nie złą cenę.',['#sde .wyk section:last-child']],
['Najlepsze stacje','To średnie ceny z Twoich transakcji na każdej stacji. „Najtaniej” i „najdrożej” podpowiadają, gdzie następnym razem kupić i sprzedać. Zakładka Handel też korzysta z tych danych i zaznacza je na żółto.',['#sde .smi']],
['Lista transakcji','Od najnowszej, z ceną, opłatą i zyskiem. Czegoś brakuje? Kliknij „Synchronizuj z grą”, a panel porówna listę z logiem gry. To już wszystko!',['#shi']]
],
mapa:[
['Jak działa Mapa','Tu są wszystkie układy, planety, stacje i tunele między nimi. Mapa otwiera się na układzie, w którym jesteś, a gdy panel tego nie wie, na Stanton. Po samouczku wróci do obecnego widoku.',['#map>div']],
['Poruszanie się','Przeciągnij mapę, żeby ją przesunąć, a kółkiem myszy przybliż lub oddal. Prawy przycisk myszy obraca widok. Na ekranie dotykowym przesuwasz jednym palcem, a przybliżasz dwoma.',['#map>div']],
['Przyciski widoku','„Całość” pokazuje cały układ, a „Gdzie jestem” prowadzi do Twojego miejsca, gdy gra jest połączona. Po obróceniu mapy pojawi się tu też „Resetuj obrót”.',['#mzo']],
['Legenda','Objaśnia znaki w bieżącym widoku. Zielony trójkąt to Twoje miejsce w grze. Po przejściu do galaktyki legenda się zmienia.',['#mle']],
['Galaktyka','Większe kropki w okręgu to układy dostępne w grze, a jasne linie to działające tunele. Reszta jest dopiero zapowiedziana. Kliknij układ, żeby zobaczyć szczegóły, albo kliknij dwa razy, żeby do niego wejść.',['#map>div'],'galaktyka'],
['Zmiana układu','Tymi przyciskami przełączasz się między galaktyką a układami dostępnymi w grze. Do galaktyki wrócisz też, gdy mocno oddalisz mapę.',['#mna']],
['Wyszukiwarka','Wpisz co najmniej dwie litery nazwy układu, planety, stacji albo placówki. Kliknij wynik albo naciśnij Enter, żeby przejść do pierwszego z listy.',['#msz']],
['Szczegóły miejsca','Ten panel otwiera się po kliknięciu miejsca na mapie. Pokazuje jego usługi, położenie i sklepy. „Co tu kupić?” otwiera Handel z listą towarów z tej stacji.',['#mpa:not(.zam)','#map>div'],'miejsce'],
['Trasa z Handlu','„Trasa” rysuje na mapie trasę ułożoną w zakładce Handel. Żółte numery to kolejne przystanki, a w panelu są zysk, czas i długość lotów. Jeśli nie masz jeszcze trasy, widzisz przykład. To już wszystko, udanych lotów!',['#map>div'],'trasa']
],
hangar:[
['Jak działa Hangar','Tu są Twoje statki, ich stan i zarobki, a także porównanie ze statkami, które możesz kupić. Jeśli nie masz jeszcze statków na liście, na czas samouczka zobaczysz przykładowe.',['#hkl']],
['Pasek floty','Pokazuje, czy panel jest połączony z grą, ile masz statków i ile SCU mieszczą razem. „Wartość” to suma najniższych cen Twoich statków w grze, bez wynajętych.',['#hpa']],
['Dodawanie statku','Wpisz nazwę statku i zaznacz, czy jest Twój, czy wynajęty. Gdy wsiądziesz w grze do nowego statku, panel sam zapyta, czyj on jest.',['#hdb']],
['Moje statki','Kliknij statek, żeby zobaczyć jego szczegóły. Żółta kwota to Twój średni zysk z kursu tym statkiem. Zanim coś nim sprzedasz, widzisz potencjalny zysk. Znak „w Handlu” ma statek, dla którego Handel liczy trasy.',['#hli']],
['Wybrany statek','Najważniejsze dane: ładownia, największa skrzynia, załoga i czas odbioru z ubezpieczenia. Statek z Handlu ma tu „Otwórz Handel”, a każdy inny „Używaj w Handlu”, czyli licz trasy dla niego. „Na mapie” pokazuje, gdzie ostatnio stał.',['#hgl']],
['Szczegóły statku','„Stan” pokazuje kadłub, osłony i paliwo, na żywo albo z ostatniego odczytu. Dalej są wyposażenie i dane fabryczne. W „Cenach w grze” kliknij miejsce, żeby zobaczyć je na mapie.',['#hzk']],
['Twoje wyniki','Zysk, liczba sprzedaży i średnia z kursu wybranym statkiem. Liczą się same od pierwszej sprzedaży. Gdy panel nie wie, którym statkiem był ładunek, wskażesz go w „Transakcje i statki”.',['#hwy']],
['Zasięg na paliwie','Lista stacji, do których dolecisz z obecnego miejsca statku. Pasek pokazuje, ile paliwa kwantowego zostanie po locie, a pomarańczowy albo czerwony ostrzega, że mało. Panel musi najpierw zmierzyć zużycie podczas dłuższego skoku.',['#hza']],
['Porównaj i kup','Tu porównasz statki z całej gry. Filtry zawężają listę, a kliknięcie nagłówka kolumny ją sortuje. „Zwrot” to liczba kursów, po których statek się spłaci. „Ustaw cel” zapisuje statek, na który zbierasz.',['#hpor'],'porownaj'],
['Cel zakupu','Wybrany cel widać pod listą statków: ile jeszcze brakuje, ile to kursów i gdzie jest najtaniej. Kliknięcie miejsca otwiera mapę. To już wszystko, udanych zakupów!',['#hce','#hs1']]
]};
const st=document.createElement('style');st.textContent=`
#pom{display:grid;place-items:center;width:40px;min-height:36px;padding:0;border:1px solid var(--line);border-radius:8px;background:none;color:var(--dim);font-size:20px;font-weight:700;line-height:1}#pom:hover{color:var(--ink);background:var(--up)}#pom[hidden]{display:none}
#sam{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;overflow:hidden}#sam::backdrop{background:none}
#sar{position:fixed;border:2px solid var(--coral);border-radius:12px;box-shadow:0 0 0 200vmax #04081ac4;pointer-events:none;box-sizing:border-box;transition:all .25s}
#sak{position:fixed;box-sizing:border-box;width:min(430px,calc((100vw - 24px)/var(--pw)));max-height:calc((100dvh - 24px)/var(--pw));overflow-y:auto;padding:18px 22px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,#18244a,#0c1430);color:var(--ink);box-shadow:0 12px 40px #000a}
#sak header{display:flex;justify-content:space-between;gap:12px;align-items:baseline}#sak h2{margin:0;font-size:23px;line-height:1.2}#sak header span{font-size:14px;color:var(--dim);white-space:nowrap;font-variant-numeric:tabular-nums}#sak p{margin:10px 0 16px;font-size:17px;line-height:1.45;max-width:none}#sak footer{display:flex;gap:8px}#sak footer button{min-height:42px;border-width:1px;font-size:16px;padding:4px 16px}#sak footer [data-s=x]{margin-right:auto;border-color:#0000;color:var(--dim);padding-left:0}#sak [hidden]{display:none}
@media(prefers-reduced-motion:reduce){#sar{transition:none}}`;document.head.append(st);
const p=document.createElement('button');p.type='button';p.id='pom';p.textContent='?';p.dataset.dym='Samouczek tej zakładki';p.setAttribute('aria-label','Samouczek tej zakładki');p.setAttribute('aria-haspopup','dialog');$('pow').before(p);
const d=document.createElement('dialog');d.id='sam';d.setAttribute('aria-labelledby','sat');d.setAttribute('aria-describedby','sax');
d.innerHTML='<div id="sar"></div><div id="sak"><header><h2 id="sat"></h2><span id="san"></span></header><p id="sax" aria-live="polite"></p><footer><button type="button" data-s="x"></button><button type="button" data-s="w">Wstecz</button><button type="button" class="main" data-s="d"></button></footer></div>';document.body.append(d);
const KL='centrum-samouczek';let byly={};try{byly=JSON.parse(localStorage.getItem(KL)||'{}')||{}}catch{}
let L=null,i=0,licz=0;const prz=s=>d.querySelector(`[data-s=${s}]`),tab=()=>document.body.dataset.tab;
const widac=e=>e&&e.getClientRects().length&&e.getBoundingClientRect().width>0;
const cel=()=>{for(const s of L[i][2]){const e=document.querySelector(s);if(widac(e))return e}return null};
const pas=e=>e.closest('#zk,.szuf')?0:$('zk').getBoundingClientRect().bottom;
// widoczna część elementu: przycięta do okna i do przewijanej kolumny, w której leży
function ramka(e){
  let {left:l,top:t,right:r,bottom:b}=e.getBoundingClientRect();const o=e.parentElement?.closest('.zsc,.sps,.hsc')?.getBoundingClientRect();
  if(o){l=Math.max(l,o.left);t=Math.max(t,o.top);r=Math.min(r,o.right);b=Math.min(b,o.bottom)}
  return {l:Math.max(4,l-6),t:Math.max(4,pas(e)+2,t-6),r:Math.min(innerWidth-4,r+6),b:Math.min(innerHeight-4,b+6)};
}
function ustaw(){
  if(!d.open)return;const e=cel(),k=$('sak'),R=$('sar'),W=innerWidth,Y=innerHeight,{width:w,height:h}=k.getBoundingClientRect(),pw=parseFloat(getComputedStyle(k).zoom)||1,m=14,ogr=(x,a,b)=>Math.max(a,Math.min(b,x));
  let x=(W-w)/2,y=(Y-h)/2;
  if(e){const q=ramka(e);Object.assign(R.style,{left:q.l+'px',top:q.t+'px',width:Math.max(0,q.r-q.l)+'px',height:Math.max(0,q.b-q.t)+'px'});
    const sx=ogr((q.l+q.r-w)/2,12,W-w-12),sy=ogr(q.t,12,Y-h-12);
    if(q.r+m+w<=W-8){x=q.r+m;y=sy}else if(q.l-m-w>=8){x=q.l-m-w;y=sy}else if(q.b+m+h<=Y-8){x=sx;y=q.b+m}else if(q.t-m-h>=8){x=sx;y=q.t-m-h}else{x=sx;y=Y-h-12}
  }else Object.assign(R.style,{left:'50%',top:'50%',width:0,height:0});
  k.style.left=x/pw+'px';k.style.top=y/pw+'px';
}
function pokaz(){
  const [t,x]=L[i],o=i===L.length-1;$('sat').textContent=t;$('sax').textContent=x;$('san').textContent=`${i+1} / ${L.length}`;
  prz('x').textContent=i?'Zakończ':'Nie teraz';prz('x').hidden=o;prz('w').hidden=!i;prz('d').textContent=!i?'Zaczynamy':o?'Gotowe':'Dalej';$('sak').scrollTop=0;
  // na telefonie objaśnienie zajmuje dół ekranu, więc element przewija się pod pasek zakładek
  C[tab()]?.widok?.(L[i][3]||null);
  // mapa zawsze wypełnia okno, a przewijanie przesunęłoby jej wnętrze
  if(i&&tab()!=='mapa'){const e=cel();e?.scrollIntoView({block:innerWidth<=1179?'start':'nearest',behavior:'instant'});const br=e?pas(e)+12-e.getBoundingClientRect().top:0;if(br>0)scrollBy({top:-br,behavior:'instant'})}
  ustaw();prz('d').focus({preventScroll:true});
}
function otworz(){if(wyl||!KROKI[tab()]||d.open)return;C[tab()]?.przyklad?.(true);L=KROKI[tab()].filter(k=>k[3]||k[2].some(s=>widac(document.querySelector(s))));i=0;byly[tab()]=1;try{localStorage.setItem(KL,JSON.stringify(byly))}catch{}d.showModal();pokaz();clearInterval(licz);licz=setInterval(ustaw,250)}
const idz=n=>{if(n<0)return;if(n>=L.length)d.close();else{i=n;pokaz()}};
d.addEventListener('close',()=>{if(d.open)return;clearInterval(licz);for(const t in KROKI)C[t]?.przyklad?.(false);p.focus({preventScroll:true})});
d.addEventListener('click',e=>{const s=e.target.dataset?.s;if(s==='x')d.close();else if(s==='w')idz(i-1);else if(s==='d')idz(i+1)});
d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();d.close()}else if(e.key==='ArrowRight'){e.preventDefault();if(i<L.length-1)idz(i+1)}else if(e.key==='ArrowLeft'){e.preventDefault();idz(i-1)}});
p.addEventListener('click',otworz);addEventListener('resize',ustaw);
// wyłącznik w ustawieniach; domyślnie włączone
const KW='centrum-samouczek-wyl';let wyl=false;try{wyl=localStorage.getItem(KW)==='1'}catch{}
const lw=document.createElement('label');lw.className='ust';lw.innerHTML='<b>Samouczki</b><input type="checkbox" role="switch" id="usa" aria-describedby="usad"><small id="usad">Przycisk „?” i samouczek przy pierwszym wejściu na zakładkę.</small>';$('uhf').before(lw);
$('usa').checked=!wyl;$('usa').addEventListener('change',e=>{wyl=!e.target.checked;try{localStorage.setItem(KW,wyl?'1':'0')}catch{}zakl()});
const zakl=()=>{p.hidden=wyl||!KROKI[tab()]};addEventListener('hashchange',()=>{if(d.open)d.close();zakl()});zakl();
// za pierwszym razem otwiera się sam, ale dopiero gdy zakładka ma już dane i nic innego nie jest otwarte
setInterval(()=>{const t=tab();if(wyl||!H.gotowe||!KROKI[t]||byly[t]||document.hidden||document.querySelector('dialog[open]'))return;if(!C[t]?.D||C[t].zajeta||!C.live||C.live.status==='haslo')return;otworz()},1500);
});
