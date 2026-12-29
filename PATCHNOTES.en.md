# Patch notes

[Wersja polska](PATCHNOTES.md)

Downloads are on the [releases page](https://github.com/AstraSoftLabs/AstraHub/releases). You run the installer of a newer version the same way as the first one.

## 1.0.0

The first full version of Astra Hub. The project has a new address: [AstraSoftLabs/AstraHub](https://github.com/AstraSoftLabs/AstraHub). From this version on, the hub looks for updates there.

**New**
- **Cargo hold drawing.** The cargo window shows how the crates fit in your ship. Each commodity has its own colour.
- **Privacy policy.** At the bottom of Settings you can read what the hub reads, how the kiosk reader works and what the hub connects to online. AstraSoft receives no data from you.
- **Footer in Settings:** version, production date and a link to GitHub.
- **Turn off the number next to the bell.** Notifications still go to the list.
- **Player guide in English** in the INSTRUCTIONS.txt file.

**Changes**
- The typeface is now part of the app, so the hub no longer connects to Google.
- The code has an open MIT license.
- The installer is built on GitHub from the public code. Before each release it is installed and started on a clean Windows system.
- Versions are now numbered 1.0.0, 1.0.1 and so on, instead of using the date.

## 2026.12.29

The panel is now called **Astra Hub** and runs as its own app instead of in the browser. You need to install this version by hand. The hub will tell you about the next ones itself.

**New**
- **Its own window and icon.** The “Astra Hub” icon starts the app, and closing the window stops the whole panel. Data from the previous version stays, and your settings move over on the first start.
- **Updates with one click.** The hub checks for new versions at startup and every 6 hours, shows what changed and installs the update when you confirm. If the new version does not start, the previous one comes back.
- **Route loop.** When a run is finished, the next one starts by itself. You can see the run number and the profit from earlier runs.
- **Cargo and fuel in the top bar.** Cargo hold use for each ship, plus hydrogen and quantum fuel, with a warning when there is not enough for the jump.
- **Notification panel and new sounds.** Separate sounds for the end of a flight, the end of loading and each stage of the kiosk reading. You can turn each one off in the settings.
- **Your ship on the map during a jump,** with a countdown to the destination.
- **Names for saved routes.** You can also overwrite a route you loaded.
- **Drag stops** with the mouse, also while a route is running.

**Changes**
- A route starts with an empty hold, and an empty amount when buying means all the free space. Stock and demand are only information.
- Unloading no longer has a timer and does not count towards route time, because it does not block the ship in the game right now.
- Prices from other players are orange and yours are yellow. Your data also shows how many days old it is.
- The stop you are at is marked “You are here”, and finished steps say “Bought” or “Sold”.
- “Refresh prices” shows how many sources answered. The large game panel in Trade appears only when it is needed.
- Under “Trade”, Character shows the profit on sales and the value of unsold goods.
- The panel is 5% larger, and all tooltips look the same.

**Fixes**
- A purchase rejected by the kiosk no longer ends up in your cargo.
- “Sync cargo” fills in the purchase at the right stop instead of adding it at the start of the route.
- A kiosk reading no longer changes the date of other players’ reports.
- The end-of-flight notification gives the exact place.

## 2026.12.28.3

Rebuilt Character and Tools tabs. Both are now visible to everyone.

**New**
- **Reputation with 42 factions.** Points, rank thresholds and how much is left to the next rank. The game does not share reputation, so the panel adds up points for contracts in the 5.0 game log. A rank earned earlier can be set in the faction.
- **Possible contracts.** Contract types for each faction: required rank, system, time, cargo and points. You can show only those for your rank. The list comes from the game files and is not a live view of mobiGlas.

**Changes**
- **Character** now has the same layout as Trade: character status, history (balance, contracts, purchases, events), reputation and game statistics.
- **Tools** has a bar with pinned tools, categories, a list and details of the selected tool. “Don’t use these” is now one of the categories.
- The “Experimental features” switch is gone from the settings, because no tabs are hidden any more.

**Fixes**
- In the English version of Tools, the data version label was missing for tools that do not depend on the patch.

## 2026.12.28.2

Tutorials for new players.

**New**
- **Step-by-step tutorial** in the Trade, Statistics, Map and Hangar tabs, in Polish and English. The “?” button opens it.
- If you have no data of your own yet, the tutorial shows examples. They disappear when you close it.
- Tutorials can be turned off in the settings.

**Changes**
- Tooltips on the price axis in commodity details appear at once and show the price, difference from the average, station, stock and your transactions.
- The settings take up less space.

## 2026.12.28.1

A new Hangar, visible to everyone.

**New**
- **Hangar with the same layout as Trade:** your ships, their status, results and range on current fuel.
- **Compare and buy.** Compares ships with the one you have selected and lets you set a purchase goal. Potential profit is based on your best commodity, the ship’s cargo capacity and commodity availability.
- “Only with an in-game price” filter.
- Places to buy and rent ships open on the map.
- Older transactions can be assigned to ships one by one, with a hint from the game log.

**Changes**
- The ship list comes from Star Citizen Wiki, so it also includes ships with no reported price, such as the Railen. Names and pictures lead to the ship pages.
- “Use in Trade” opens Trade with the selected ship right away.

## 2026.12.28

A system map and more detailed saved routes.

**New**
- **Map:** 90 systems with jump tunnels, planets, stations and outposts with details, and a search. It opens on the system you are in.
- **Route on the map.** The route built in Trade with numbered stops, also through tunnels to other systems.
- Saved routes show potential profit and average time. The time comes from your own flights, or from an estimate if there are none.
- The telemetry passphrase and the sound signal can be changed in the settings.

**Changes**
- The jump and loading timer is in the top bar, on every tab.
- Stations, outposts and cities can be combined freely in the filters.
- The “Trade old” tab has been removed.

## 2026.12.27

A new Trade tab, statistics, an English version and an installer.

**New**
- **Trade 2.0.** Average prices, spread and stations with stock for each commodity. You build your own route from them, with many commodities and stops, and the panel ticks off the steps based on the game log.
- **Statistics:** profit, margin, average prices, stations and transactions for each commodity.
- **Your transactions in prices.** Your own prices from the last 7 days are combined with player reports and highlighted in yellow.
- **Reading stock from the kiosk,** off by default. The panel takes a screenshot of the game window, reads the amounts on your computer and deletes the screenshot.
- **Sync cargo** adds the goods you already have on board to the route.
- **English language.** The PL/EN switch is in the top right corner.
- **Windows installer** with Node.js included and a desktop icon. No administrator rights needed.
- Saved routes, “I am here” and “Clear” buttons, and settings under the gear icon.

**Changes**
- The tab bar stays at the top of the screen.
- Character, Hangar and Tools are hidden as experimental in this version. You can turn them on in the settings.

**Fixes**
- When a commodity cannot be bought, the panel gives the real reason, such as full demand, instead of always mentioning the balance.
- Transactions from Pyro Gateway are included in the statistics.

## 2026.12.23

The first version, as a ZIP package. Requires Node.js 22 or newer to be installed.

- **Connection to the game** through Alpha 5.0 telemetry: live balance, location, ship and character status.
- **Trade:** routes and single jumps calculated from UEX and SC Trade Tools prices, for a ship from your hangar.
- **Log.** Purchases, sales and contracts are saved automatically. Transactions made while the panel was off are added from the game log.
- **Timers** for jumps and loading with a sound signal, and an alarm when there is not enough quantum fuel.
- **Tabs** for Character, Hangar and Tools.
- Your data and passphrase stay on your computer.
