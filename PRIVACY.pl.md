# Polityka prywatności: Astra Hub

[English version](PRIVACY.md)

W skrócie: Twoje dane zostają na tym komputerze. Astra Hub nie ma własnego serwera, kont, reklam ani statystyk użycia, więc AstraSoft niczego od Ciebie nie dostaje.

## Co panel czyta

- **Telemetria gry.** Miejsce, saldo, statek, paliwo, zdrowie i wyposażenie postaci, śledzony kontrakt. Gra podaje je tylko na tym komputerze, a panel łączy się z nią Twoim hasłem telemetrii.
- **Log gry i jego starsze kopie.** Transakcje, zakupy, wynajmy, zlecenia, loty i statki. W logu są też nazwy graczy. Twojej panel używa tylko do odróżnienia Twoich statków od cudzych i jej nie zapisuje.
- **To, co wpiszesz sam.** Trasy, ich nazwy, statki w hangarze i ustawienia.

## Odczyt kiosku

Domyślnie jest wyłączony. Włączasz go i wyłączasz przyciskiem „Odczyt kiosku” w zakładce Handel.

- **Kiedy działa.** Zaczyna, gdy w logu gry widać, że otworzyłeś kiosk. Robi zrzut co kilka sekund, dopóki widzi listę towarów, najwyżej przez 15 minut.
- **Co obejmuje zrzut.** Tylko obszar okna gry i tylko wtedy, gdy gra jest aktywnym oknem. Jeśli coś jest wyświetlone na grze, na przykład czat, nakładka Discorda albo powiadomienie, też znajdzie się na zrzucie.
- **Co się z nim dzieje.** Tekst rozpoznaje Windows na tym komputerze, a zrzut jest od razu kasowany. Gdyby odczyt został przerwany, resztki usunie następne uruchomienie panelu.
- **Co zostaje.** Nazwa towaru, liczba SCU, stacja i godzina. Reszta rozpoznanego tekstu przepada. Zrzut ani odczyt nie są nigdzie wysyłane.

## Z czym panel łączy się w internecie

Panel pobiera z internetu ceny i dane o grze. Nie wysyła przy tym salda, transakcji, nazwy gracza, hasła ani zrzutów. Jak przy każdym połączeniu, te serwisy widzą Twój adres IP i to, o co panel pyta:

- **UEX:** ceny, stacje i statki; pyta też o stacje z Twoich tras i statki, które oglądasz lub masz w hangarze
- **SC Trade Tools:** ostatnie zgłoszenia cen
- **Star Citizen Wiki:** dane i zdjęcia statków, nazwy towarów, które kupujesz, frakcje i kontrakty, które otwierasz
- **Roberts Space Industries:** mapa układów, bez logowania na Twoje konto
- **GitHub:** sprawdzanie i pobieranie nowych wersji

Każdy z tych serwisów ma własną politykę prywatności. Linki, które klikniesz, otwierają się w Twojej przeglądarce.

## Gdzie są Twoje dane

- **Na dysku.** W folderze „dane” aplikacji, w podfolderze „centrum-lokalne”. Pliki nie są zaszyfrowane, także hasło telemetrii, więc nikomu nie wysyłaj tego folderu.
- **Dostęp.** Panel działa pod adresem 127.0.0.1, więc nie widać go z sieci ani z internetu. Inne programy na tym komputerze mogą go odczytać.
- **Usuwanie.** Odinstalowanie aplikacji zostawia Twoje dane. Żeby je skasować, zamknij Astra Hub i usuń folder „dane”.

Pytania możesz zadać na GitHubie. Gdy zmieni się to, co panel czyta lub z czym się łączy, zmieni się też ten tekst. Stan na 29 grudnia 2026.
