# Zasady bezpieczeństwa

[English version](SECURITY.md)

## Wspierane wersje

Poprawki bezpieczeństwa dostaje tylko [najnowsze wydanie](https://github.com/AstraSoftLabs/AstraHub/releases/latest). Jeśli masz starszą wersję, także z datą w numerze (2026.12.29.1 i wcześniejsze), najpierw zaktualizuj huba i sprawdź, czy problem nadal występuje.

## Jak zgłosić lukę

**Nie opisuj luki w publicznym zgłoszeniu.** Wyślij ją prywatnie:

1. Otwórz [formularz prywatnego zgłoszenia](https://github.com/AstraSoftLabs/AstraHub/security/advisories/new). Potrzebujesz konta na GitHubie. Ten sam formularz jest w zakładce **Security and quality** → **Report a vulnerability**.
2. Opisz problem po polsku lub angielsku:
   - wersja Astra Hub (na dole ustawień) i wersja Windows,
   - kroki, które pozwalają odtworzyć problem,
   - co mógłby dzięki niemu zrobić atakujący,
   - propozycja poprawki, jeśli ją masz.
3. Wyślij zgłoszenie. Widzisz je tylko Ty i opiekunowie projektu.

Jeśli nie możesz użyć formularza, załóż [publiczne zgłoszenie](https://github.com/AstraSoftLabs/AstraHub/issues/new) z samą prośbą o prywatny kontakt, bez szczegółów problemu.

**Nie dołączaj prywatnych danych.** Pomiń hasło telemetrii, folder `centrum-lokalne/dane/` i zrzuty ekranu, na których widać Twoje konto. W przykładach użyj zmyślonych danych.

## Co dzieje się dalej

Astra Hub to darmowy projekt robiony po godzinach, więc to cele, a nie gwarancje:

- odpowiadamy w ciągu 7 dni,
- piszemy, czy potwierdzamy problem i co z nim zrobimy,
- wydajemy poprawkę jako nową wersję i opisujemy problem w [komunikacie bezpieczeństwa](https://github.com/AstraSoftLabs/AstraHub/security/advisories),
- podajemy Cię w komunikacie jako osobę zgłaszającą, chyba że wolisz zostać anonimowo.

Zachowaj szczegóły dla siebie do czasu wydania poprawki. Nie wypłacamy nagród.

## Co zgłaszać tutaj

Przykłady problemów, o których chcemy wiedzieć:

- inny program, strona lub komputer może odczytać dane z huba albo nim sterować,
- hasło telemetrii, saldo, dziennik lub zrzuty ekranu opuszczają Twój komputer,
- hub instaluje aktualizację spoza tego repozytorium albo zmienioną po drodze,
- dane z gry lub serwisu internetowego mogą uruchomić kod w hubie,
- problem w instalatorze albo w budowaniu wydań na GitHubie.

Gdzie indziej zgłoś:

- **zwykłe błędy i pomysły:** [publiczne zgłoszenie](https://github.com/AstraSoftLabs/AstraHub/issues),
- **grę, jej telemetrię i konto RSI:** Cloud Imperium Games,
- **UEX, SC Trade Tools i Star Citizen Wiki:** właściciele tych serwisów,
- **sam Electron:** [projekt Electron](https://github.com/electron/electron/security/policy). Daj nam jednak znać, jeśli hub potrzebuje nowszej wersji.

## Znane ograniczenia

- Wydania nie są jeszcze podpisane, więc Windows może ostrzegać przed instalacją. Pobieraj Astra Hub tylko z tego repozytorium. Strona wydania pokazuje sumę SHA-256 każdego pliku.
- Hasło telemetrii jest zapisane zwykłym tekstem w folderze `centrum-lokalne/dane/`. Może je odczytać każdy, kto ma dostęp do Twojego konta Windows.
- Hub uruchamia lokalny serwer, z którym może się połączyć tylko Twój komputer (adres 127.0.0.1).

Co hub czyta, zapisuje i wysyła, opisuje [polityka prywatności](PRIVACY.pl.md).
