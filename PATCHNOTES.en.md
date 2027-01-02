# Patch notes

[Wersja polska](PATCHNOTES.md)

Downloads are on the [releases page](https://github.com/AstraSoftLabs/AstraHub/releases). You run the installer of a newer version the same way as the first one.

## 1.0.2

**New**
- “Sync cargo” in the cargo panel compares your hold with the game: transactions in the log, destroyed ships and the last crate list from a kiosk. Cargo that the kiosk did not show is removed from the list.
- “Reset” in the cargo panel clears the whole hold, and × removes a single item. You can undo this for 24 hours with “Restore”.
- When your ship is destroyed, its cargo disappears from the hold by itself.
- In Settings you can choose at what fuel percentage the bar turns orange and red. The defaults are 20% and 10%, and 0 turns a warning off. Hangar uses the same levels.

**Changed**
- Statistics subtract the cost of cargo lost with a destroyed ship from your profit, and the loss appears in the list of transactions. The ship's result in Hangar includes it too, so your profit may be lower after the update.

**Fixed**
- A purchase refused by the game, for example for lack of funds, no longer starts the loading timer.
- After two purchases in a row, the hold no longer shows too little cargo.

## 1.0.1

**Fixed**
- Trade no longer offers only the Argo RAFT. The “Ship” field now lists the ships from your hangar and the ones you fly in the game. Pick a ship seen in the game and it is added to your hangar.
- If you have not picked a ship, the hub uses the one with the largest cargo hold from your hangar. With an empty hangar it asks you to choose.
- You can change the ship with cargo on board. Before, the field could stay locked for good, for example after losing a ship with its cargo.
- Adding ships works even when the Star Citizen Wiki ship database is down. The hub now includes its own ship list for such cases.

**New**
- “Add another ship…” in the “Ship” field takes you straight to the form in Hangar.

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
