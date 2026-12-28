# Patch notes

[Wersja polska](PATCHNOTES.md)

Downloads are on the [releases page](https://github.com/boo314/StarCitizenCommandCenter/releases). You run the installer of a newer version the same way as the first one.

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
