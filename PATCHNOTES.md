# Patchnotes

[English version](PATCHNOTES.en.md)

Pliki do pobrania są w [wydaniach](https://github.com/AstraSoftLabs/AstraHub/releases). Instalator nowszej wersji uruchamia się tak samo jak pierwszy.

## 1.0.2

**Nowości**
- „Sync cargo” w panelu cargo porównuje ładownię z grą: z transakcjami w logu, zniszczonymi statkami i ostatnią listą skrzyń z kiosku. Towar, którego kiosk nie pokazał, usuwa z listy.
- „Reset” w panelu cargo czyści całą ładownię, a × usuwa jedną pozycję. Przez dobę możesz to cofnąć przyciskiem „Przywróć”.
- Gdy Twój statek zostanie zniszczony, jego towar sam znika z ładowni.
- W Ustawieniach wybierzesz, od ilu procent paliwa pasek robi się pomarańczowy i czerwony. Domyślnie to 20% i 10%, a 0 wyłącza ostrzeżenie. Te same progi działają w Hangarze.

**Zmiany**
- Statystyki odejmują od zysku koszt towaru straconego ze zniszczonym statkiem, a strata jest widoczna na liście transakcji. Wynik statku w Hangarze też ją uwzględnia, więc po aktualizacji zysk może być niższy.

**Poprawki**
- Zakup odrzucony przez grę, na przykład z braku środków, nie uruchamia już licznika załadunku.
- Po dwóch zakupach pod rząd ładownia nie pokazuje już za małej ilości towaru.

## 1.0.1

**Poprawki**
- W Handlu do wyboru nie jest już tylko Argo RAFT. Pole „Statek” pokazuje statki z Twojego hangaru i te, którymi latasz w grze. Statek widziany w grze po wybraniu trafia do hangaru.
- Gdy nie wybierzesz statku, hub bierze z hangaru ten z największą ładownią. Przy pustym hangarze prosi o wybór.
- Statek można zmienić także z towarem na pokładzie. Wcześniej pole mogło zostać zablokowane na stałe, na przykład po utracie statku razem z towarem.
- Dodawanie statków działa także wtedy, gdy baza statków Star Citizen Wiki ma awarię. Hub ma na taki wypadek własną listę.

**Nowości**
- „Dodaj inny statek…” w polu „Statek” prowadzi od razu do formularza w Hangarze.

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
