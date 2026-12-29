# Patchnotes

[English version](PATCHNOTES.en.md)

Pliki do pobrania są w [wydaniach](https://github.com/AstraSoftLabs/AstraHub/releases). Instalator nowszej wersji uruchamia się tak samo jak pierwszy.

## 1.0.0

Pierwsza pełna wersja Astra Hub: darmowej aplikacji dla Windows, która czyta dane ze Star Citizen i pomaga w handlu. Tylko czyta. Niczego w grze nie klika i nie zmienia.

**Handel**
- **Lista towarów** ze średnimi cenami, różnicą cen i stacjami, które kupują i sprzedają każdy towar. Możesz filtrować stacje, placówki i miasta, a „Tu jestem” ustawia Twoje obecne miejsce.
- **Szczegóły cen:** wykres cen z różnicą od średniej, zapasem, popytem i Twoimi transakcjami.
- **Układanie trasy.** Zakupy i sprzedaże dodajesz przyciskami „+ Kup” i „+ Sprzedaj”. Trasa może mieć wiele towarów i przystanków, a ich kolejność zmienisz, przeciągając je myszką.
- **Automatyczny postęp.** Zakupy i sprzedaże w grze same odhaczają kroki, a przystanek, na którym jesteś, ma oznaczenie „Jesteś tutaj”.
- **Pętla trasy.** Po skończonym kursie następny zaczyna się sam i widać zysk z poprzednich.
- **Zapisane trasy** z nazwami, potencjalnym zyskiem i średnim czasem.
- **Twoje ceny się liczą.** Twoje transakcje z ostatnich 7 dni poprawiają zgłoszenia graczy i są zaznaczone na żółto.
- **Czytanie kiosku,** domyślnie wyłączone. Gdy otworzysz kiosk z towarami, hub odczyta zapasy ze zrzutu ekranu na Twoim komputerze i od razu ten zrzut usunie.

**Lot i ładunek**
- **Liczniki** skoku kwantowego i załadunku, widoczne w każdej zakładce.
- **Paliwo w górnym pasku:** wodór i paliwo kwantowe, z alarmem, gdy nie wystarczy na następny skok.
- **Okno cargo** z rysunkiem, jak skrzynie mieszczą się w Twoim statku. „Sync cargo” dodaje do trasy towar, który masz już na pokładzie.

**Statystyki**
- Zysk, marża, średnie ceny, stacje i transakcje dla każdego towaru.

**Mapa**
- Układy gwiezdne z tunelami skokowymi, planetami, stacjami i placówkami, z wyszukiwarką i szczegółami każdego miejsca.
- Twoja trasa z numerami przystanków i Twój statek w drodze podczas skoku.

**Hangar**
- Twoje statki: stan, zasięg na obecnym paliwie i wyniki w handlu.
- **Porównaj i kup:** porównaj statki ze swoim, zobacz, gdzie kupić lub wynająć je w grze, i ustaw jeden jako cel.

**Postać**
- Stan postaci, historia salda, zakupy i kontrakty.
- Reputacja u frakcji, liczona z kontraktów w dzienniku gry, i lista możliwych kontraktów.

**Narzędzia**
- Katalog stron i programów społeczności. Ulubione możesz przypiąć, a przestarzałe mają ostrzeżenie.

**Powiadomienia i ustawienia**
- Pięć dźwięków, na przykład koniec lotu lub załadunku. Każdy możesz wyłączyć.
- Lista ostatnich zdarzeń pod dzwonkiem. Liczbę obok niego też możesz wyłączyć.
- Samouczki krok po kroku w zakładkach Handel, Statystyki, Mapa i Hangar.
- Język polski i angielski, które przełączysz w dowolnej chwili.

**Dane i aktualizacje**
- Dane na żywo pochodzą z oficjalnej telemetrii Star Citizen. Transakcje zrobione przy wyłączonym hubie są dopisywane z dziennika gry.
- Ceny pochodzą z UEX i SC Trade Tools, a dane statków ze Star Citizen Wiki.
- Hub informuje o nowych wersjach i instaluje je dopiero po kliknięciu.
- Saldo, dziennik i hasło zostają na Twoim komputerze. Polityka prywatności jest na dole ustawień.
- Kod jest otwarty na licencji MIT, a instalator buduje z niego GitHub.

**Warto wiedzieć**
- Potrzebujesz Windows 10 lub 11 i Star Citizen Alpha 5.0 lub nowszej.
- Ceny i zapasy zgłaszają gracze, więc mogą być nieaktualne. Czasy załadunku i zysk na godzinę są szacunkowe.
- Instalator nie jest jeszcze podpisany, więc Windows może pokazać ostrzeżenie. Wybierz „Więcej informacji”, a potem „Uruchom mimo to”.

## 2026.12.29

Panel nazywa się teraz **Astra Hub** i działa jako osobna aplikacja, a nie w przeglądarce. Tę wersję trzeba zainstalować ręcznie. O następnych hub powie sam.

**Nowości**
- **Własne okno i ikona.** Aplikacja uruchamia się ikoną „Astra Hub”, a zamknięcie okna wyłącza cały panel. Dane z poprzedniej wersji zostają, a ustawienia przeniosą się przy pierwszym uruchomieniu.
- **Aktualizacje po kliknięciu.** Hub sprawdza nowe wersje przy starcie i co 6 godzin, pokazuje listę zmian i instaluje je, gdy to potwierdzisz. Jeśli nowa wersja nie ruszy, wróci poprzednia.
- **Pętla na trasie.** Po skończonym kursie następny zaczyna się sam. Widać numer kursu i zarobek z poprzednich.
- **Cargo i paliwo na górnym pasku.** Zajętość ładowni osobno dla każdego statku oraz paliwo wodorowe i kwantowe, z ostrzeżeniem, gdy nie starczy go na skok.
- **Panel powiadomień i nowe dźwięki.** Osobny dźwięk na koniec lotu, koniec załadunku i kolejne etapy czytania kiosku. Każdy wyłączysz w ustawieniach.
- **Statek na mapie w czasie skoku,** z odliczaniem do celu.
- **Nazwy zapisanych tras.** Wczytaną trasę możesz też nadpisać.
- **Przeciąganie przystanków** myszką, także w trakcie trasy.

**Zmiany**
- Trasa startuje z pustą ładownią, a puste pole przy zakupie oznacza całe wolne miejsce. Zapas i popyt są tylko informacją.
- Rozładunek nie ma już licznika i nie wchodzi do czasu tras, bo w grze nie blokuje teraz statku.
- Ceny graczy są pomarańczowe, a Twoje żółte. Przy Twoich danych widać, ile mają dni.
- Przystanek, na którym jesteś, ma napis „Tu jesteś”, a zrobione kroki „Kupione” lub „Sprzedane”.
- „Odśwież ceny” pokazuje, ile źródeł odpowiedziało. Duży panel gry w Handlu pojawia się tylko wtedy, gdy jest potrzebny.
- Postać pokazuje pod „Handel” zysk ze sprzedaży i wartość niesprzedanego towaru.
- Panel jest większy o 5%, a wszystkie dymki wyglądają tak samo.

**Poprawki**
- Zakup odrzucony przez kiosk nie trafia już do cargo.
- „Sync cargo” uzupełnia zakup przy właściwym przystanku, zamiast dodawać go na początku trasy.
- Odczyt kiosku nie zmienia już daty zgłoszenia innych graczy.
- Powiadomienie o końcu lotu podaje dokładne miejsce.

## 2026.12.28.3

Przebudowane zakładki Postać i Narzędzia. Obie są teraz widoczne dla każdego.

**Nowości**
- **Reputacja u 42 frakcji.** Punkty, progi rang i to, ile brakuje do następnej. Gra nie podaje reputacji, więc panel sumuje punkty za zlecenia z logu gry 5.0. Rangę zdobytą wcześniej ustawisz przy frakcji.
- **Możliwe kontrakty.** Rodzaje zleceń każdej frakcji: wymagana ranga, układ, czas, ładunek i punkty. Możesz zostawić tylko te dla swojej rangi. To lista z plików gry, a nie podgląd mobiGlas.

**Zmiany**
- **Postać** ma układ jak Handel: stan postaci, historia (saldo, zlecenia, zakupy, zdarzenia), reputacja i statystyki gry.
- **Narzędzia** mają pasek przypiętych, kategorie, listę i szczegóły wybranego narzędzia. „Tych nie używaj” to teraz jedna z kategorii.
- Przełącznik „Funkcje eksperymentalne” zniknął z ustawień, bo nie ma już ukrytych zakładek.

**Poprawki**
- W angielskiej wersji Narzędzi brakowało opisu aktualności przy narzędziach niezależnych od patcha.

## 2026.12.28.2

Samouczki dla nowych graczy.

**Nowości**
- **Samouczek krok po kroku** w zakładkach Handel, Statystyki, Mapa i Hangar, po polsku i angielsku. Otwiera go przycisk „?”.
- Jeśli nie masz jeszcze własnych danych, samouczek pokazuje przykładowe. Znikają po jego zamknięciu.
- Samouczki można wyłączyć w ustawieniach.

**Zmiany**
- Dymki na osi cen w szczegółach towaru pojawiają się od razu i pokazują cenę, różnicę od średniej, stację, zapas i Twoje transakcje.
- Ustawienia zajmują mniej miejsca.

## 2026.12.28.1

Nowy Hangar, widoczny dla każdego.

**Nowości**
- **Hangar w układzie jak Handel:** Twoje statki, ich stan, wyniki i zasięg na obecnym paliwie.
- **Porównaj i kup.** Zestawia statki z tym, który masz zaznaczony, i pozwala ustawić cel zakupu. Potencjalny zysk liczy z Twojego najlepszego towaru, ładowni statku i dostępności towaru.
- Filtr „Tylko z ceną w grze”.
- Miejsca zakupu i wynajmu statków otwierają się na mapie.
- Starsze transakcje przypiszesz do statków po jednej, z podpowiedzią z logu gry.

**Zmiany**
- Lista statków pochodzi ze Star Citizen Wiki, więc są na niej także statki bez zgłoszonej ceny, np. Railen. Nazwy i zdjęcia prowadzą na strony statków.
- „Używaj w Handlu” od razu otwiera Handel z wybranym statkiem.

## 2026.12.28

Mapa układów i dokładniejsze zapisane trasy.

**Nowości**
- **Mapa:** 90 układów z tunelami, planety, stacje i placówki ze szczegółami oraz wyszukiwarka. Otwiera się na układzie, w którym jesteś.
- **Trasa na mapie.** Trasa ułożona w Handlu z numerami przystanków, także przez tunele do innych układów.
- Zapisane trasy pokazują potencjalny zysk i średni czas. Czas pochodzi z Twoich przelotów, a gdy ich brak, z szacunku.
- Hasło telemetrii i sygnał dźwiękowy zmienisz w ustawieniach.

**Zmiany**
- Licznik skoku i załadunku jest w górnym pasku, na każdej zakładce.
- Stacje, placówki i miasta wybierasz w filtrach w dowolnej kombinacji.
- Usunięta zakładka „Handel old”.

## 2026.12.27

Nowy Handel, statystyki, wersja angielska i instalator.

**Nowości**
- **Handel 2.0.** Dla każdego towaru średnie ceny, spread i stacje z zapasem. Z tego układasz własną trasę z wieloma towarami i przystankami, a panel odhacza kroki na podstawie logu gry.
- **Statystyki:** zysk, marża, średnie ceny, stacje i transakcje dla każdego towaru.
- **Twoje transakcje w cenach.** Własne ceny z ostatnich 7 dni łączą się ze zgłoszeniami graczy i są wyróżnione na żółto.
- **Odczyt zapasu z kiosku,** domyślnie wyłączony. Panel robi zrzut okna gry, odczytuje ilości na Twoim komputerze i kasuje zrzut.
- **Sync cargo** dodaje do trasy towar, który masz już na pokładzie.
- **Język angielski.** Przełącznik PL/EN jest w prawym górnym rogu.
- **Instalator Windows** z wbudowanym Node.js i ikoną na pulpicie. Nie wymaga uprawnień administratora.
- Zapisane trasy, przyciski „Tu jestem” i „Wyczyść” oraz ustawienia pod zębatką.

**Zmiany**
- Pasek zakładek jest przyklejony do góry ekranu.
- Postać, Hangar i Narzędzia są w tej wersji ukryte jako eksperymentalne. Włączysz je w ustawieniach.

**Poprawki**
- Gdy nie da się kupić towaru, panel podaje prawdziwy powód, np. pełny skup, zamiast zawsze pisać o saldzie.
- Transakcje z Pyro Gateway wliczają się do statystyk.

## 2026.12.23

Pierwsza wersja, jako paczka ZIP. Wymaga zainstalowanego Node.js 22 lub nowszego.

- **Połączenie z grą** przez telemetrię Alpha 5.0: saldo, miejsce, statek i stan postaci na żywo.
- **Handel:** trasy i pojedyncze skoki liczone z cen UEX i SC Trade Tools, dla statku z Twojego hangaru.
- **Dziennik.** Zakupy, sprzedaże i zlecenia zapisują się same. Transakcje zrobione przy wyłączonym panelu dopisują się z logu gry.
- **Liczniki** skoku i załadunku z sygnałem dźwiękowym oraz alarm, gdy nie wystarczy paliwa kwantowego.
- **Zakładki** Postać, Hangar i Narzędzia.
- Twoje dane i hasło zostają na Twoim komputerze.
