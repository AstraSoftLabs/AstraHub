# Privacy policy: Astra Hub

[Wersja polska](PRIVACY.pl.md)

In short: your data stays on this computer. Astra Hub has no server of its own, no accounts, no ads and no usage statistics, so AstraSoft receives nothing from you.

## What the panel reads

- **Game telemetry.** Place, balance, ship, fuel, your character’s health and gear, and the tracked contract. The game shares them only on this computer, and the panel connects with your telemetry passphrase.
- **The game log and its older copies.** Transactions, purchases, rentals, contracts, flights and ships. The log also contains player names. The panel uses yours only to tell your ships from other people’s and does not save it.
- **What you enter yourself.** Routes, their names, ships in your hangar and settings.

## Kiosk reader

It is off by default. You turn it on and off with the “Kiosk reader” button in the Trade tab.

- **When it works.** It starts when the game log shows that you opened a kiosk. It takes a screenshot every few seconds while it can see the list of goods, for up to 15 minutes.
- **What the screenshot covers.** Only the area of the game window, and only while the game is the active window. Anything shown over the game, such as chat, the Discord overlay or a notification, is also in the screenshot.
- **What happens to it.** Windows recognises the text on this computer and the screenshot is deleted right away. If a reading is interrupted, the next start of the panel removes what is left.
- **What is kept.** The commodity name, the number of SCU, the station and the time. The rest of the recognised text is discarded. Neither the screenshot nor the reading is sent anywhere.

## What the panel connects to online

The panel downloads prices and game data from the internet. It does not send your balance, transactions, player name, passphrase or screenshots. As with any connection, these services see your IP address and what the panel asks for:

- **UEX:** prices, stations and ships; it also asks about stations on your routes and ships you view or have in your hangar
- **SC Trade Tools:** recent price reports
- **Star Citizen Wiki:** ship data and photos, names of the goods you buy, factions and contracts you open
- **Roberts Space Industries:** the star map, without signing in to your account
- **GitHub:** checking for new versions and downloading them

Each of these services has its own privacy policy. Links you click open in your browser.

## Where your data is

- **On your drive.** In the app’s “dane” folder, inside “centrum-lokalne”. The files are not encrypted, and that includes the telemetry passphrase, so do not send this folder to anyone.
- **Access.** The panel runs at 127.0.0.1, so it cannot be seen from your network or the internet. Other programs on this computer can read it.
- **Deleting.** Uninstalling the app leaves your data in place. To erase it, close Astra Hub and delete the “dane” folder.

You can ask questions on GitHub. When the panel starts reading or connecting to something else, this text will change too. As of 29 December 2026.
