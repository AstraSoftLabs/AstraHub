# Astra Hub

[Wersja polska](README.pl.md)

A Windows app that reads data from Star Citizen (Alpha 5.0 or newer) and helps you trade: it suggests routes, works out profit, watches your quantum fuel and counts down flights and loading. It only reads data. It never clicks or changes anything in the game. The app is available in English and Polish.

![Trade tab: commodity list, prices per station and a looped route with cargo on board](screenshots/trade-en.png)

![Statistics tab: profit per commodity, price charts and transaction history](screenshots/statistics-en.png)

*Screenshots use made-up balance and transactions.*

## Getting started

You need Windows 10 or 11. The installer contains everything (the app runs on [Electron](https://www.electronjs.org/)).

1. Download the [installer](https://github.com/AstraSoftLabs/AstraHub/releases/latest/download/Astra-Hub.msi) and double-click it. It does not need administrator rights. It is not signed, so Windows may show a warning: choose “More info”, then “Run anyway”.
2. The app opens in its own window. Later, start it with the “Astra Hub” icon on your desktop.
3. Click **EN** in the top right corner to switch to English.
4. In the game, open Options → Comms, FOIP, VR & Head Tracking and set Game Telemetry to Yes. Leave Local Services Access on Local Only.
5. Copy the passphrase with the Game Telemetry Passphrase button and paste it into the app.

The app tells you about new versions: it checks the releases in this repository at startup and every 6 hours, and installs one only after you click. It sends no game or app data when it does.

Already have Node.js 22 or newer? You can use the [ZIP package](https://github.com/AstraSoftLabs/AstraHub/releases/latest/download/Astra-Hub.zip): unpack it and run `centrum-lokalne/Astra Hub.cmd` (or `node centrum-lokalne/serwer.mjs`). This version opens in your browser.

Full player guide: [INSTRUCTIONS.txt](INSTRUCTIONS.txt). Changes in each version: [PATCHNOTES.en.md](PATCHNOTES.en.md).

## Privacy

Your balance, journal and telemetry passphrase are saved only in the `centrum-lokalne/dane/` folder on your computer. It is created on first start and excluded from the repository by `.gitignore`. Do not add it by hand and do not send it to anyone. Read the full [privacy policy](PRIVACY.md); it is also in the app, at the bottom of Settings.

Found a security problem? Report it privately, as described in the [security policy](SECURITY.md).

## Data sources

Prices and stock come from players ([UEX](https://uexcorp.space), [SC Trade Tools](https://sc-trade.tools)), and commodity names from the [Star Citizen Wiki](https://api.star-citizen.wiki). Map data comes from UEX and the [ARK Starmap](https://robertsspaceindustries.com/starmap). They may be out of date. Loading times and profit per hour are estimates.

## Code

The code and its comments are in Polish; the English text is in `centrum-lokalne/en.json`. The Polish [README](README.pl.md) lists what each file does and how a release is made. GitHub Actions builds the installer from this repository (`budowa/zrob-msi.py`) with the official Electron release.

## Code signing policy

Releases are not signed yet. We are applying to the SignPath Foundation program. If the project is accepted: free code signing provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/).

- Committers, reviewers and approvers: [boo314](https://github.com/boo314)
- Every release is built by [GitHub Actions](.github/workflows/release.yml) from the source code in this repository, and each signing request is approved by hand.
- Privacy policy: [PRIVACY.md](PRIVACY.md). The app downloads prices and game data from the services listed there. It does not send your balance, transactions, player name, passphrase or screenshots.

## License

The code is available under the [MIT License](LICENSE.txt). It does not cover the parts made by others:

- the Saira typeface: SIL Open Font License 1.1, full text in `centrum-lokalne/saira.json`,
- Electron and Chromium in the installer: their licenses are in the app’s `okno` folder,
- data downloaded from the services above, which stays under their own terms,
- names and trademarks from Star Citizen, which belong to Cloud Imperium Games.

This is an unofficial fan project, not affiliated with Cloud Imperium Games.
