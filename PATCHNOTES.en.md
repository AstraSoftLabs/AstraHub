# Patch notes

[Wersja polska](PATCHNOTES.md)

Downloads are on the [releases page](https://github.com/AstraSoftLabs/AstraHub/releases). You run the installer of a newer version the same way as the first one.

## 1.0.0

The first full version of Astra Hub: a free Windows app that reads data from Star Citizen and helps you trade. It only reads. It never clicks or changes anything in the game.

**Trade**
- **Commodity list** with average prices, spread and the stations that buy and sell each one. You can filter by stations, outposts and cities, and “I am here” sets your current location.
- **Price details:** a price chart with the difference from the average, stock, demand and your own transactions.
- **Route builder.** Add purchases and sales with “+ Buy” and “+ Sell”. A route can have many commodities and stops, and you can drag stops to change their order.
- **Automatic progress.** Purchases and sales made in the game tick off the steps, and the stop you are at is marked “You are here”.
- **Route loop.** When a run is finished, the next one starts by itself and shows the profit from earlier runs.
- **Saved routes** with names, potential profit and average time.
- **Your prices count.** Your transactions from the last 7 days correct the player reports and are shown in yellow.
- **Kiosk reader,** off by default. When you open a commodity kiosk, the hub reads the stock from a screenshot on your computer and deletes the screenshot right away.

**Flight and cargo**
- **Timers** for quantum travel and loading, visible in every tab.
- **Fuel in the top bar:** hydrogen and quantum fuel, with an alarm when there is not enough for the next jump.
- **Cargo window** with a drawing of how the crates fit in your ship. “Sync cargo” adds goods you already have on board to the route.

**Statistics**
- Profit, margin, average prices, stations and transactions for each commodity.

**Map**
- Star systems with jump tunnels, planets, stations and outposts, with a search and details of each place.
- Your route with numbered stops, and your ship on the way during a jump.

**Hangar**
- Your ships with their condition, range on current fuel and trading results.
- **Compare and buy:** compare ships with yours, see where to buy or rent them in the game and set one as your goal.

**Character**
- Your character’s condition, balance history, purchases and contracts.
- Reputation with factions, worked out from contracts in the game log, and a list of possible contracts.

**Tools**
- A catalogue of community sites and programs. You can pin your favourites, and outdated ones have a warning.

**Notifications and settings**
- Five sounds, for example for the end of a flight or loading. You can turn each one off.
- A list of recent events under the bell. The number next to it can be turned off.
- Step-by-step tutorials for the Trade, Statistics, Map and Hangar tabs.
- English and Polish, which you can switch at any time.

**Data and updates**
- Live data comes from the official Star Citizen telemetry. Trades made while the hub was off are added from the game log.
- Prices come from UEX and SC Trade Tools, and ship data from the Star Citizen Wiki.
- The hub tells you about new versions and installs one only after you click.
- Your balance, journal and passphrase stay on your computer. The privacy policy is at the bottom of Settings.
- The code is open under the MIT license, and GitHub builds the installer from it.

**Good to know**
- You need Windows 10 or 11 and Star Citizen Alpha 5.0 or newer.
- Prices and stock are reported by players, so they may be out of date. Loading times and profit per hour are estimates.
- The installer is not signed yet, so Windows may show a warning. Choose “More info”, then “Run anyway”.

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
