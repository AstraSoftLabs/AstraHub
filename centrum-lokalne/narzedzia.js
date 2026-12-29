// Zakładka „Narzędzia”: katalog narzędzi społeczności w układzie takim jak Handel. C to kategorie, T narzędzia, BAD to, czego nie używać.
addEventListener('DOMContentLoaded',()=>{
const C={
 cargo:['Transport i handel','#ff7a59'],
 misje:['Misje i crafting','#9be7ee'],
 statki:['Statki i uzbrojenie','#f1cfa3'],
 mapy:['Mapy, czas i Pyro','#f59ab5'],
 gornik:['Górnictwo i salvage','#d9b3ff'],
 sprzet:['Przedmioty i wygląd postaci','#ffd1c2'],
 flota:['Hangar i zakupy za prawdziwe pieniądze','#b9d4ff'],
 ster:['Sterowanie i nakładki','#ffb38a'],
 baza:['Wiedza i oficjalne strony','#e8e0dc']
};
// s: ok = dane 5.0 potwierdzone, nv = wersji nie znaleziono, old = dane starsze, of = oficjalne, na = wersja danych bez znaczenia
// k: w = strona, p = program do pobrania, r = rozszerzenie przeglądarki
const T=[
['cargodeck','SC CargoDeck','https://sccargodeck.com/en','cargo','ok','Ceny z 22.12.2026','w','Układa trasy hauling i handlu. Pokazuje ładownię statku w 3D i szacowany zysk na godzinę.',''],
['uex','UEX','https://uexcorp.space/','cargo','ok','Część wpisów z 4.10.3','w','Ceny towarów, trasy handlowe, rafinerie, paliwo oraz ceny kupna i wynajmu statków.',''],
['sctrade','SC Trade Tools','https://sc-trade.tools/','cargo','nv','Ceny od graczy, co godzinę','w','Szuka najlepszej trasy handlowej i miejsca, gdzie najdrożej sprzedasz ładunek.','Strona ostrzega przed handlem w Levski: hangar może zniszczyć statek z ładunkiem.'],
['carborn','Route Optimizer','https://carborn.com/','cargo','nv','Zna trasy w Pyro, Stanton i Nyx','w','Ustala najszybszą kolejność odbiorów i dostaw dla kilku zleceń naraz. Ma na liście Rafta.',''],
['schaulers','Schaulers','https://schaulers.space/app','cargo','ok','Podaje 5.0 na stronie','w','Planer tras i tablica zleceń dla przewoźników, także w grupie.','Opcja Datalink czyta plik Game.log z komputera. Bez niej strona też działa.'],
['sccargo','sc-cargo.space','https://sc-cargo.space/','cargo','nv','','w','Pokazuje siatkę ładowni i podpowiada, w które pojazdy wejdą dane kontenery.',''],
['gridopt','Cargo Grid Optimizer','https://sc-cargo-grid-optimizer.alwaysdata.net/','cargo','nv','Strona z 2025','w','Podpowiada, jak ułożyć skrzynie, żeby wypełnić ładownię. Ma na liście Rafta.',''],
['hermes','Hermes Cargo Planner','https://www.joeface.gg/planner.html','cargo','nv','','w','Układa skrzynie i trasę, ale tylko dla statku RSI Hermes.',''],

['scmdb','SCMDB','https://scmdb.net/','misje','ok','Build 5.0.0','w','Baza misji: stawka, reputacja, wymagana ranga, ilość ładunku i szacowany zarobek na godzinę.','Zarobek na godzinę to szacunek z czasów graczy.'],
['sccraft','SC Craft Tools','https://sc-craft.tools/','misje','nv','1711 schematów w bazie','w','Schematy craftingu z filtrami. Pokazuje potrzebne surowce i misje, z których je dostaniesz.',''],
['sccrafter','SC Crafter','https://www.sccrafter.com/','misje','nv','','w','Prosta wyszukiwarka schematów z listą części i misji, które je dają.',''],
['craftlab','SC Crafting Lab','https://sccraftlab.com/','misje','nv','','w','Schematy, statki, komponenty i misje w jednym miejscu. Pozwala planować crafting.','Przeglądanie bez konta. Zapis wymaga konta.'],
['forge','Forge','https://seeknd.github.io/Forge/','misje','nv','','w','Kalkulator craftingu: wybierasz przedmioty i dostajesz sumę potrzebnych materiałów.',''],
['scfinder','SC Finder','https://scblueprintfinder.duckdns.org/','misje','old','Strona podaje 4.10.1','w','Wyszukiwarka schematów oraz wymiany u Wikelo: co oddać i za jaką reputację.',''],
['verseintel','Verse Intel','https://verse-intel.pages.dev/','misje','nv','Wzmianka o 5.0','w','Przewodnik po misjach Wikelo, craftingu i układzie Pyro, z lokalizatorem przedmiotów.','Opis w wyszukiwarce wskazuje na 4.6, więc sprawdzaj dane w grze.'],

['erkul','Erkul','https://www.erkul.games/','statki','ok','Build 5.0.0','w','Kalkulator uzbrojenia i komponentów. Pokazuje obrażenia, tarcze i wytrzymałość.',''],
['spviewer','SPViewer','https://www.spviewer.eu/','statki','ok','5.0.0 LIVE','w','Porównuje osiągi statków: prędkość, zużycie paliwa, zasięg i ładowność.',''],
['fleetyards','FleetYards','https://fleetyards.net/','statki','ok','Build 5.0.0','w','Baza statków ze zdjęciami i danymi, z możliwością prowadzenia listy własnej floty.',''],
['adi','ADI Ship Maps','https://maps.adi.sc/','statki','nv','','w','Plany pokładów dużych statków, takich jak Idris, Perseus czy Hammerhead.',''],
['starhead','StarHead','https://www.star-head.de/','statki','nv','','w','Zestaw narzędzi: układanie ładunku w 3D, uzbrojenie statków, mapa i trasy handlowe.',''],

['verseguide','VerseGuide','https://verseguide.com/','mapy','ok','Podaje 5.0.0','w','Przewodnik po miejscach w Stanton, Pyro i Nyx. Wyznacza trasę lotu do celu na planecie.',''],
['cstone','Cornerstone','https://cstone.space/','mapy','nv','','w','Trasy przez pas asteroid Aaron Halo i opisy powierzchni planet.',''],
['versetime','VerseTime','https://dydrmr.github.io/VerseTime/','mapy','nv','Ma miejsca w Pyro i Nyx','w','Lokalna godzina oraz czas wschodu i zachodu słońca w miejscu lądowania.',''],
['exec','Executive Hangar Timer','https://exectimer.com/','mapy','old','4.10.3, synchronizacja 27.11.2026','w','Odlicza, kiedy w Pyro otworzy się Executive Hangar.','Nie był synchronizowany po wejściu 5.0, więc czas może się nie zgadzać.'],
['czsync','Contested Zone Timer','https://robertsspaceindustries.com/community-hub/post/contested-zone-cloud-sync-timer-and-key-dashboard-T3p1MXx7Yi3CM','mapy','ok','Opis zaktualizowany do 5.0','w','Liczniki Executive Hangar i skarbca Ruin Station oraz mapy stref spornych w Pyro.','Otwiera wpis autora w Community Hub, a z niego przejdziesz do narzędzia.'],
['longshot','Longshot Timers','https://longshot-web.pages.dev/','mapy','nv','','w','Wspólne liczniki stref spornych dla załogi: Checkmate, Orbituary, Ruin Station.',''],
['snare','SnarePlan','https://snareplan.dolus.eu/','mapy','nv','','w','Planuje ustawienie pułapki kwantowej na trasie przelotu. Przydaje się też, by poznać ryzykowne trasy.',''],

['scminer','SCMINER','https://scminer.rocks/','gornik','ok','Podaje 5.0','w','Rozpoznaje rudę po sygnaturze skanu, pokazuje, gdzie jej szukać, i liczy zlecenia w rafinerii.',''],
['bedrock','Bedrock','https://the-forsaken.org/bedrock','gornik','ok','Podaje 5.0','w','Mówi, czy Twój laser rozbije skałę, co w niej jest i gdzie najlepiej sprzedać rudę.',''],
['motherlode','Motherlode','https://cryon.rocks/','gornik','nv','','w','Następca Regolith: zlecenia, rafineria, ceny rud, salvage i podział zysku w załodze.','Kalkulatory bez konta. Historia sesji wymaga konta.'],
['rocks','Rocks Syndicate','https://www.rocksyndicate.com/','gornik','old','Strona podaje 4.10','w','Kalkulator rozbijania skał, lokalizacje rud i premie rafinerii.',''],
['datahub','SC DataHub','https://sc-datahub.com/tools','gornik','old','Strona podaje 4.10.3','w','Kalkulator górniczy, baza rud, metody rafinacji i dane sprzętu.','Korzystaj z wersji w przeglądarce. Przy aplikacji Windows autor zapowiada możliwe ostrzeżenie SmartScreen.'],
['warchest','Elguapo’s Warchest','https://github.com/Elguapoe/ElguapoesWarchest-Releases/releases/latest','gornik','na','Wydanie z 17.12.2026','p','Program dla górników: dziennik rafinerii, kalkulator skał i dobór wyposażenia.',''],
['redmonster','Red Monster','https://redmonstergaming.com/mining-cheat-sheets/','gornik','old','Autor opisuje stan z 4.0','w','Ściągi z podstaw górnictwa i salvage w formie tabel.','Dobre do nauki zasad, nie do sprawdzania lokalizacji i cen.'],

['finder','Universal Item Finder','https://finder.cstone.space/','sprzet','nv','Dane od graczy','w','Podpowiada, w którym sklepie kupisz broń, pancerz lub komponent i za ile.','Tu znajdziesz ręczny tractor beam potrzebny do zleceń Red Wind.'],
['armory','Armory','https://armory.thespacecoder.space/','sprzet','nv','Ceny od graczy','w','Składa zestaw wyposażenia postaci: kombinezon, pancerz i broń.',''],
['chars','Star Citizen Characters','https://www.star-citizen-characters.com/','sprzet','nv','','w','Biblioteka gotowych postaci od graczy do wczytania w grze.','Wymaga skopiowania pliku do folderu gry.'],
['prison','Prison Time Calculator','https://quelquun667.github.io/awesome-star-citizen/prison/','sprzet','nv','','w','Liczy, ile rudy trzeba wydobyć, żeby skrócić wyrok w więzieniu Klescher.',''],

['ccu','CCU Game','https://ccugame.app/','flota','na','','w','Szuka najtańszej drogi ulepszeń do wybranego statku.','Dotyczy zakupów za prawdziwe pieniądze.'],
['hangarlink','Hangar Link','https://hangar.link/','flota','na','','w','Pokazuje Twoją flotę w skali i pozwala ją udostępnić.','Pełne funkcje wymagają danych z Twojego hangaru RSI.'],
['citizenshub','Citizens’ Hub','https://citizenshub.app/','flota','na','','w','Planowanie ulepszeń, podgląd sklepu, mapa i zarządzanie flotą.','Ma też część handlową za prawdziwe pieniądze.'],
['scorg','SCOrg.Tools CCU','https://scorg.tools/ccu','flota','na','','w','Tabela aktualnych wartości statków, które można ulepszyć.',''],
['xplor','HangarXPLOR','https://github.com/dolkensp/HangarXPLOR','flota','na','Zmiany z 5.11.2026','r','Rozszerzenie Chrome, które ułatwia przeglądanie hangaru na stronie RSI.','Działa na stronie, na której jesteś zalogowany do konta RSI.'],

['binds','Subliminal Bindings','https://subliminal.gg/bindings/','ster','old','Strona podaje 4.10.0','w','Gotowe ustawienia joysticków dla popularnych modeli.','Zapłata według uznania.'],
['boxxy','Boxxy Binder','https://github.com/BoxximusPrime/Boxxy-Binder/releases/latest','ster','na','Wydanie z 19.10.2026','p','Edytuje klawisze, mysz i joystick poza grą, w czytelnym oknie.',''],
['jdiag','Joystick Diagrams','https://joystick-diagrams.com/','ster','na','Wydanie z 11.08.2026','p','Tworzy ściągę do wydruku z przypisaniem przycisków na Twoim joysticku.',''],
['gremlin','JoystickGremlinEx','https://github.com/muchimi/JoystickGremlinEx','ster','na','Zmiany z 22.12.2026','p','Zaawansowane mapowanie joysticków, krzywe i makra.','Dla zaawansowanych.'],
['opentrack','opentrack','https://github.com/opentrack/opentrack/releases','ster','na','','p','Śledzenie ruchu głowy, także do rozglądania się w kokpicie.','Program ogólny, nie tylko do Star Citizen.'],
['tablet','Tablet Deck','https://nodiecode.github.io/tablet-deck/','ster','na','Zmiany z 26.10.2026','p','Zamienia tablet lub telefon w panel przycisków do statku.','Wymaga programu na Windows.'],
['citizenpad','CitizenPad','https://citizenpad.com/','ster','na','','p','Panel przycisków na telefon lub tablet, z trasami handlowymi i cenami z UEX.','Start jest darmowy, część funkcji może być płatna.'],
['stardeck','StarDeck','https://github.com/cig-oss/sc-stardeck-plugin','ster','na','Zmiany z 18.12.2026','p','Wtyczka z konta cig-oss do Elgato Stream Deck: przyciski i wskaźniki z gry.','Wymaga Stream Decka i włączenia telemetrii w grze.'],
['arkanis','Arkanis Overlay','https://arkanis.cc/overlay/','ster','na','Wydanie z 28.09.2026','p','Nakładka na grę: szukanie przedmiotów, cen i miejsc bez wychodzenia z gry.',''],
['versekit','VerseKit','https://versekit.xharig.com/','ster','ok','Wydanie z 22.12.2026','p','Nakładka ze schematami, craftingiem, rafineriami i trasami. Otwarty kod.','Mały projekt, jeszcze mało znany.'],
['wingman','Wingman AI','https://www.wingman-ai.com/','ster','na','','p','Sterowanie głosem: mówisz polecenie, a program naciska klawisze.','Program sam naciska klawisze w grze. Przed użyciem sprawdź zasady gry.'],
['starstrings','StarStrings','https://github.com/MrKraken/StarStrings','ster','ok','Wydanie z 19.12.2026','p','Dopisuje w grze przydatne informacje do nazw misji i komponentów.','Podmienia plik tekstów gry i wymaga aktualizacji po każdym patchu.'],
['smart','Smart Citizen','https://github.com/Osiris-DevWorks/smart-citizen/releases/latest','ster','na','Wydanie z 21.12.2026','p','Podobne do StarStrings, ale z własnym oknem i wyborem, co dopisać.','Podmienia plik tekstów gry. Nie używaj razem ze StarStrings.'],

['wiki','Star Citizen Wiki','https://starcitizen.tools/','baza','nv','Ma stronę o 5.0.0','w','Największa encyklopedia gry: statki, miejsca, mechaniki i lista zmian w patchach.','Część wpisów pochodzi z 4.10.3.'],
['wikiapi','Wiki API','https://api.star-citizen.wiki/','baza','nv','Wymienia 5.0 i 4.10.3','w','Dane z plików gry: misje, przedmioty i statki, z wyborem wersji.',''],
['status','RSI Status','https://status.robertsspaceindustries.com/','baza','of','','w','Czy serwery i logowanie działają. Sprawdź tu najpierw, gdy gra się nie łączy.',''],
['patch','Patch Notes','https://robertsspaceindustries.com/patch-notes','baza','of','','w','Oficjalna lista zmian w każdym patchu.',''],
['council','Issue Council','https://issue-council.robertsspaceindustries.com/','baza','of','','w','Zgłaszanie błędów i sprawdzanie, czy inni mają ten sam problem.',''],
['starmap','ARK Starmap','https://robertsspaceindustries.com/starmap','baza','of','','w','Oficjalna mapa galaktyki w 3D.','Bardziej do poznania świata niż do planowania lotu.'],
['matrix','Ship Matrix','https://robertsspaceindustries.com/ship-matrix','baza','of','','w','Oficjalne dane statków producenta gry.','Aktualizowana wolniej niż SPViewer.'],
['roadmap','Roadmap','https://robertsspaceindustries.com/roadmap/progress-tracker','baza','of','','w','Nad czym pracują twórcy gry.',''],
['spectrum','Spectrum','https://robertsspaceindustries.com/spectrum','baza','of','','w','Oficjalne forum i czat graczy oraz organizacji.',''],
['reddit','r/starcitizen','https://www.reddit.com/r/starcitizen/','baza','na','Nie sprawdzano automatycznie','w','Największe forum graczy na Reddicie: nowości, porady i zgłoszenia problemów.','']
].map(a=>({id:a[0],n:a[1],u:a[2],c:a[3],s:a[4],v:a[5],k:a[6],d:a[7],w:a[8]}));
const BAD=[
['Imperial News Network','Domena imperialnews.network prowadzi teraz na stronę hazardową. Nie wchodź.'],
['Star Binder','Domena starbinder.space przekierowuje na obcy, zaparkowany adres. Użyj Boxxy Binder.'],
['Regolith','Zakończył działalność. Zamiast niego: SCMINER, Bedrock albo Motherlode.'],
['Hardpoint.io','Strona działa, ale pokazuje dane z wersji 3.20. Użyj Erkul.'],
['SCunpacked','Strona działa, ale pokazuje dane z wersji 3.17.4. Użyj SCMDB lub SPViewer.'],
['Subliminal Loadouts','Gotowe uzbrojenie jest dopiero zapowiadane. Działa tylko część z joystickami.'],
['sc-hauling.tools','Nie odpowiadała w kilku próbach. Może wrócić. Użyj CargoDeck lub Route Optimizer.'],
['Starship42, HorizonOS, VerseNavigator','Strony nie odpowiadały podczas sprawdzania.'],
['Star Compendium, SCTool, MyRSI','Nie udało się ich sprawdzić, bo blokują automatyczny odczyt. Mogą działać normalnie.']
];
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
