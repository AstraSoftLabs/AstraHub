# Astra Hub

[English version](README.md)

Aplikacja dla Windows, która czyta dane z gry Star Citizen (Alpha 5.0 lub nowsza) i pomaga w handlu: proponuje trasy, liczy zysk, pilnuje paliwa kwantowego, odlicza lot i załadunek. Tylko czyta dane, niczego w grze nie klika i nie zmienia.

![Zakładka Handel: lista towarów, ceny na stacjach i trasa w pętli z ładunkiem na pokładzie](screenshots/trade-pl.png)

![Zakładka Statystyki: zysk z każdego towaru, wykresy cen i historia transakcji](screenshots/statistics-pl.png)

*Saldo i transakcje na zrzutach są zmyślone.*

## Uruchomienie

Potrzebujesz Windows 10 lub 11. Instalator ma w środku wszystko, czego trzeba (aplikacja działa na [Electronie](https://www.electronjs.org/)).

1. Pobierz [instalator](https://github.com/AstraSoftLabs/AstraHub/releases/latest/download/Astra-Hub.msi) i kliknij go dwa razy. Nie wymaga uprawnień administratora. Nie jest podpisany, więc Windows może ostrzec: wybierz „Więcej informacji”, potem „Uruchom mimo to”.
2. Panel otworzy się sam we własnym oknie. Później uruchamia go ikona „Astra Hub” na pulpicie.
3. W grze otwórz Options → Comms, FOIP, VR & Head Tracking i ustaw Game Telemetry na Yes. Local Services Access zostaw na Local Only.
4. Skopiuj hasło przyciskiem Game Telemetry Passphrase i wklej je w panelu.

O nowej wersji panel powie sam: sprawdza wydania w tym repozytorium przy starcie i co 6 godzin, a instaluje dopiero po kliknięciu. Nie wysyła przy tym żadnych danych z gry ani z panelu.

Masz już Node.js 22 lub nowszy? Możesz użyć [paczki ZIP](https://github.com/AstraSoftLabs/AstraHub/releases/latest/download/Astra-Hub.zip): rozpakuj ją i uruchom `centrum-lokalne/Astra Hub.cmd` (albo wpisz `node centrum-lokalne/serwer.mjs`). Ta wersja otwiera panel w przeglądarce.

Pełna instrukcja dla gracza: [INSTRUKCJA.txt](INSTRUKCJA.txt). Zmiany w kolejnych wersjach: [PATCHNOTES.md](PATCHNOTES.md).

## Pliki

| Plik | Do czego służy |
|---|---|
| `centrum-dowodzenia.html` | strona panelu: wspólne style i lista skryptów |
| `centrum-lokalne/okno.cjs` | okno aplikacji (Electron); uruchamia i zamyka serwer |
| `centrum-lokalne/serwer.mjs` | lokalny serwer; czyta telemetrię gry z `127.0.0.1:2942` |
| `centrum-lokalne/dziennik-gry.mjs` | czyta `Game.log` i jego kopie |
| `centrum-lokalne/automat.mjs` | zamienia zmiany salda i wpisy z logu na zakupy, sprzedaże i zlecenia |
| `centrum-lokalne/zasoby.js` | zakładka „Handel”: zasoby, średnie ceny, spread i własna trasa z wieloma przystankami |
| `centrum-lokalne/statystyki.js` | zakładka „Statystyki”: zysk, średnie ceny, stacje i transakcje dla każdego towaru |
| `centrum-lokalne/mapa.js` | zakładka „Mapa”: układy, tunele, planety i miejsca ze szczegółami |
| `centrum-lokalne/mapa.mjs` | dane mapy z UEX i ARK Starmap |
| `centrum-lokalne/plan.mjs` | liczy własną trasę i odhacza jej kroki na podstawie dziennika |
| `centrum-lokalne/kiosk.mjs`, `kiosk.ps1` | opcjonalny odczyt zapasu z kiosku: zrzut okna gry, rozpoznanie tekstu przez Windows, skasowanie zrzutu; domyślnie wyłączony |
| `centrum-lokalne/trasy.mjs` | ceny, zapasy i odległości z UEX oraz czas i opłata załadunku |
| `centrum-lokalne/sctt.mjs` | ceny i zapasy z SC Trade Tools |
| `centrum-lokalne/paliwo.mjs` | paliwo kwantowe |
| `centrum-lokalne/statki.mjs` | katalog i szczegóły statków |
| `centrum-lokalne/lokalne.js` | rdzeń strony: dane z serwera, stan gry na żywo i sekcja połączenia; ładuje się przed zakładkami |
| `centrum-lokalne/jezyk.mjs`, `jezyk.js`, `en.json` | wersja angielska: słownik i przełącznik PL/EN; nowy tekst w kodzie wymaga wpisu w `en.json` |
| `centrum-lokalne/handel.js` | części wspólne zakładek: wysuwane panele, wykresy, sygnał dźwiękowy |
| `centrum-lokalne/hangar.js` | zakładka „Hangar”: Twoje statki, ich stan, wyniki i zasięg oraz porównanie statków do kupienia |
| `centrum-lokalne/frakcje.mjs` | reputacja u frakcji: punkty ze zleceń w logu gry, progi rang ze Star Citizen Wiki |
| `centrum-lokalne/postac.js` | zakładka „Postać”: stan postaci, historia salda, zlecenia, zakupy i reputacja |
| `centrum-lokalne/zakladki.js` | pasek zakładek i ustawienia |
| `centrum-lokalne/narzedzia.js` | zakładka „Narzędzia” i lista narzędzi społeczności |
| `centrum-lokalne/uklad.mjs`, `ladownia.js` | rozkład skrzyń i rysunek ładowni |
| `centrum-lokalne/aktualizacja.mjs`, `aktualizuj.js` | aktualizacja po kliknięciu i stopka ustawień |
| `centrum-lokalne/prywatnosc.js` | polityka prywatności; musi zgadzać się z kodem |
| `budowa/` | budowanie instalatora MSI, używane przez GitHub Actions |
| `centrum-lokalne/samouczek.js` | samouczek zakładek (przycisk „?”): lista kroków i podświetlanie |

## Prywatność

Saldo, dziennik i hasło telemetrii zapisują się tylko w folderze `centrum-lokalne/dane/`. Powstaje on przy pierwszym uruchomieniu i jest wykluczony z repozytorium przez `.gitignore`. Nie dodawaj go ręcznie i nikomu nie wysyłaj. Pełna [polityka prywatności](PRIVACY.pl.md) jest też w aplikacji, na dole ustawień.

Lukę w zabezpieczeniach zgłoś prywatnie. Jak to zrobić, opisują [zasady bezpieczeństwa](SECURITY.pl.md).

## Źródła danych

Ceny i zapasy pochodzą od graczy ([UEX](https://uexcorp.space), [SC Trade Tools](https://sc-trade.tools)), a nazwy towarów z [Star Citizen Wiki](https://api.star-citizen.wiki). Dane mapy pochodzą z UEX i [ARK Starmap](https://robertsspaceindustries.com/starmap). Mogą być nieaktualne. Czas załadunku i zysk na godzinę to szacunki.

To nieoficjalny projekt fanowski, niezwiązany z Cloud Imperium Games.

## Nowe wydanie

Wypchnięcie znacznika `v*` (np. `v1.0.1`) uruchamia `.github/workflows/release.yml`. GitHub buduje instalator i ZIP z plików tego repozytorium, instaluje, uruchamia i odinstalowuje hub na czystym Windows, a potem publikuje oba pliki w Releases z opisem z `PATCHNOTES.md` i `PATCHNOTES.en.md`. Gdy którykolwiek krok się nie uda, wydanie nie powstaje.

Instalator robi `budowa/zrob-msi.py`. Electrona pobiera z jego oficjalnego wydania i sprawdza sumą z `budowa/electron.json`. Samo budowanie, bez publikowania, można uruchomić ręcznie w zakładce Actions.

Wersje mają numery `główna.mniejsza.poprawka`.

## Licencja

Kod jest dostępny na [licencji MIT](LICENSE.txt). Nie obejmuje ona cudzych części:

- czcionka Saira: SIL Open Font License 1.1, pełny tekst w `centrum-lokalne/saira.json`,
- Electron i Chromium w instalatorze: ich licencje są w folderze `okno` aplikacji,
- dane pobierane z wymienionych serwisów, na warunkach tych serwisów,
- nazwy i znaki ze Star Citizen, które należą do Cloud Imperium Games.
