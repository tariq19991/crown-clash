# Crown Clash — Card Battle Game
<a href="https://imgbb.com/"><img src="https://i.ibb.co/Dfy4Jw1H/cover-630x500.png" alt="cover 630x500" border="0"></a>

**Live Online Demo (Render):** https://crown-clash-w7is.onrender.com  
**itch.io Page:** https://tariq1999.itch.io/crown-clash  
**Game Jolt Page:** https://gamejolt.com/games/crown-clash/1143924  
**GitHub Repository:** https://github.com/tariq19991/crown-clash  
**Windows Installer (GitHub Release):** https://github.com/tariq19991/crown-clash/releases/latest/download/CrownClash_Setup_1.0.50.exe

**Version:** 1.0.50  
**Developer:** Tariq Elghol  
**Contact:** gm@futuresparkjo.com

Crown Clash is a fast-paced, real-time card battle game (Arabic / English) built with Phaser 3, a custom deterministic battle engine and Socket.io online multiplayer. Build your deck from 30 cards, unlock 7 arenas, climb the Legendary League, complete daily quests and challenge friends or players online.

---

## 1. System Requirements

| Item | Requirement |
|---|---|
| Operating System | Windows 10 / 11 (64-bit recommended) |
| Disk Space | ~250 MB free space |
| Browser | Chrome, Edge or Firefox (latest version) |
| Internet | Only needed for the online (Socket.io) mode. The installed Windows app connects to the public online server (`https://crown-clash-w7is.onrender.com`) for online matches; everything else — Phaser 3, the Cairo font, card art, sounds and the local game server — is bundled locally, so all single-player modes work fully offline. |
| Manual source install only | Node.js 18 or newer (the Windows Setup includes a bundled Node.js runtime, so no separate Node.js installation is required) |

---

## 2. Installing with the Setup Wizard (Recommended)

1. Double-click **`CrownClash_Setup_1.0.50.exe`**.
2. The **Crown Clash Setup** wizard opens in English:
   - **Welcome** — game overview, version 1.0.50 and developer contact information.
   - **Destination & Options** — choose the installation folder (default: `%LOCALAPPDATA%\Programs\CrownClash`) and select:
     - Create a Desktop shortcut
     - Create a Start Menu shortcut
     - Launch Crown Clash after setup
   - **Installing** — files are extracted (the installer bundles the game, its assets and a private Node.js runtime, so nothing else is needed).
   - **Finish** — confirms the installation. You can launch the game or open this guide directly from the final screen.
3. After installation, start the game from the **Desktop** or **Start Menu** shortcut **Crown Clash** (or run `Launch Crown Clash.bat` inside the installation folder).
4. The launcher starts a small local server (minimized console window **Crown Clash Server**) and opens the game in its **own app window** using Microsoft Edge / Google Chrome app mode (`--app=http://localhost:3000`) — no browser tabs and no address bar. If neither Edge nor Chrome is installed it falls back to your default browser. All required libraries (Phaser 3, Cairo font) are stored locally inside the installation folder, so no internet connection is needed for single-player modes.

> Keep the **Crown Clash Server** window open while playing. Closing it stops the game server.

### Silent Installation (optional)

For automated or unattended installation you can run the setup from a command prompt:

```bat
CrownClash_Setup_1.0.50.exe /S /D=C:\Path\To\CrownClash
```

`/S` runs without the wizard and `/D=` sets the destination folder (defaults to `%LOCALAPPDATA%\Programs\CrownClash`). Desktop and Start Menu shortcuts are created automatically.

### Uninstalling

- Open the Windows Start Menu → **Uninstall Crown Clash**, **or**
- Delete the `Crown Clash` shortcuts from the Desktop / Start Menu and remove the installation folder.

---

## 3. Manual / Portable Installation (from the source folder)

If you prefer to run the game directly from the project folder:

1. Install **Node.js 18+** from <https://nodejs.org> (only needed once).
2. Open the game folder in File Explorer.
3. Double-click **`Launch Crown Clash.bat`** (or the Arabic launcher **`تشغيل اللعبة.bat`**).
   - The launcher checks port `3000`, starts `node server.js` in a new window if needed, waits two seconds and opens **http://localhost:3000** in your default browser.
4. Alternatively, open a terminal in the game folder and run:

   ```bat
   npm install
   npm start
   ```

   Then open **http://localhost:3000** in your browser. Keep the server window open while playing.

### Multiplayer on your local network

Players on the same network can open `http://<your-computer-ip>:3000` in their browser. Online matchmaking uses Socket.io for a **2 vs 2** match and every player needs only a **4-card deck** (up to 8 cards). If fewer than 4 real players are waiting, the server fills the empty slots with AI bots after **15 seconds**, so you can always start a match. The installed Windows app (and copies opened from `localhost` or a LAN address) automatically connects to the public online server `https://crown-clash-w7is.onrender.com`, so desktop and web players share the same matchmaking queue.

### Install as an app on phones (PWA)

Crown Clash includes a Web App Manifest and app icons. Open the game on your phone using the server address (for example `http://<your-computer-ip>:3000`), then choose **Add to Home Screen** (iOS Safari) or **Install app** (Android Chrome). The game then launches full-screen without browser bars using `assets/ui/app_icon.png` as its app icon.

---

## 4. How to Play

### The Main Menu

| Area | Description |
|---|---|
| Top bar | Level, Gold, Gems, **Guide** (interactive help) and the **EN / ع** language switch (English ⇄ Arabic, switches text direction automatically) |
| Profile row | Player name, Clan name, Trophies, **Friends**, **Battle Log** (last 20 battles), **Settings** (name, sound, language) and **Pass Royale** |
| Center | Current Arena, **Trophy Road** (7 arenas), **Special Events** and **Legendary League** (unlocks at 1100 trophies) |
| Chest slots | Up to 4 chests; tap a ready chest to open it |
| Bottom bar | **Battle!** button, **Deck** preview and five tabs: **Shop, Cards, Battle, Clan, Events** |

### Battles
<a href="https://ibb.co/DP8h9zX5"><img src="https://i.ibb.co/DP8h9zX5/01-main-menu.png" alt="01-main-menu" border="0"></a> <a href="https://ibb.co/ycKwHC7m"><img src="https://i.ibb.co/ycKwHC7m/02-card-collection.png" alt="02-card-collection" border="0"></a>

- Press **Battle!** to choose **vs AI** (Easy / Medium / Legendary depending on your progress) or **Online** (Socket.io, 2 vs 2 — bots automatically complete the teams when needed).
- Drag a card from your hand onto your half of the arena to deploy it. Your hand holds 4 cards and shows the next card beside it.
- Spend **Elixir** (regenerates over time, double in the last minute) to play cards. Destroy enemy towers to collect **crowns**; destroy the King's Tower to win the match.
- Each player starts with a **4-card deck**. Win battles to earn trophies; at 100 trophies Arena 2 unlocks and your deck grows automatically, reaching 8/8 at 250 trophies. Online play works with any deck of **4 to 8 cards** — the starting 4-card deck is enough.
- **Champions** (Little Prince, Golden Knight, Archer Queen, Barbarian King) have a special ability button above the Elixir bar.
- Battle HUD: timer, crowns, mute button, 4 interactive emotes and **Surrender**.

### Cards & Deck
<a href="https://ibb.co/21KkHVZj"><img src="https://i.ibb.co/21KkHVZj/barbarian-barrel.png" alt="barbarian-barrel" border="0"></a> <a href="https://ibb.co/G3Vdz1k6"><img src="https://i.ibb.co/G3Vdz1k6/barbarian-king.png" alt="barbarian-king" border="0"></a> <a href="https://ibb.co/PsFFkZb4"><img src="https://i.ibb.co/PsFFkZb4/electro-wizard.png" alt="electro-wizard" border="0"></a> <a href="https://ibb.co/wZ4JT3yG"><img src="https://i.ibb.co/wZ4JT3yG/giant.png" alt="giant" border="0"></a> <a href="https://ibb.co/fzNWWcnN"><img src="https://i.ibb.co/fzNWWcnN/golden-knight.png" alt="golden-knight" border="0"></a>

- 30 cards: 19 troops/buildings, 4 Champions with special abilities and 7 spells, balanced to Tournament Standard values with +10% HP and damage per upgrade level (max level 11).
- Tap the **(i)** button on any card to inspect its stats, description and upgrade cost.
- Upgrade cards with Gold; choose up to 8 cards with at most one Champion.
- **Tower Skins:** 6 royal themes for your towers.
- **Free Training Sandbox:** infinite Elixir, passive opponent, no rewards/trophies — ideal for testing decks.

### Modes & Progression

- **7 Arenas** (Training Camp → Legendary Arena) with unique battlefield themes and card unlocks.
- **Legendary League:** 6 ranks (Challenger I → Ultimate Champion), Golden Step protection (3 consecutive wins), promotion rewards and a Top 10 leaderboard.
- **8 Special Events** (vs AI and Online): Elixir Madness, Random Troop Drop, Sudden Death, Random Draft, 7x Elixir, Mirror Battle, Elixir Clash in the Center and Touchdown Mode.
- **Daily Quests:** 4 active quests each day, 10-quest pool, 100 quest points unlock the Royal Quest Chest, reroll button available.
- **Rewards:** Pass Royale (10 tiers), 7-Day Login Rewards (Shop), Daily Gift, Victory Chests and Trophy Road rewards.
- **Clan:** interactive clan chat, card requests, gold donations and friendly battles.

---

## 5. Language

The interface starts in **English (left-to-right)** by default, including after installation. Click the language button in the top bar (it shows **ع** while English is active) or go to **Settings → Language** to switch to Arabic (right-to-left); the button then shows **EN** to switch back. A manual choice is saved with your progress.

---

## 6. Troubleshooting

| Problem | Solution |
|---|---|
| Browser does not open / "can't connect" | Make sure the **Crown Clash Server** window is running. Wait 2–3 seconds and refresh `http://localhost:3000`. |
| Port 3000 already in use | Close any other game/server window using port 3000, then launch again. |
| The page looks outdated after an update | Hard refresh with **Ctrl + F5**. |
| Online "Find Players" keeps searching | Matchmaking waits up to **15 seconds** for real players and then fills the remaining slots with bots. Check the waiting message for the countdown; if an error appears, make sure you have at least **4 cards** in your deck. |
| Online button disabled / message about 4 cards | Keep at least **4 cards** in your deck (Cards tab). Decks of 4–8 cards are all accepted online. |
| Language looks reversed | Use the **EN / ع** button in the top bar to switch direction; clear cache or press Ctrl+F5 if needed. |
| Reset progress | Open Settings in your browser's site data for `localhost:3000` and delete the local storage key `clashCards_save_v1` (this clears coins, cards, trophies, quests and settings). |
| Windows Firewall prompt | Allow Node.js on private networks if you want friends on your LAN to join online games. |

---

## 7. Project Structure

```
Crown Clash/
├─ index.html                 Main game UI, styles, Phaser battle scene and game logic
├─ engine.js                  Deterministic battle engine (shared by browser and server)
├─ server.js                  Express + Socket.io server (port 3000, 2 vs 2 rooms, 9 modes)
├─ assets/
│  ├─ i18n.js                 Arabic / English dictionary and live translation engine
│  ├─ cards/                  Card artwork (30 cards)
│  ├─ units/                  Transparent battlefield character sprites
│  ├─ arenas/                 Arena illustrations (arena_1.png … arena_7.png)
│  ├─ leagues/                League rank badges (league_1.png … league_6.png)
│  ├─ ui/                     Icons, logos, loading background, chests, app icon (PWA icons + manifest)
│  ├─ fonts/                  Cairo font (woff2) and local @font-face stylesheet — works offline
│  ├─ vendor/                 Phaser 3.80.1 (phaser.min.js) bundled locally — works offline
│  ├─ isometric/              Isometric tower art
│  └─ portraits/              Source portraits
├─ package.json               Project metadata and dependencies
├─ Launch Crown Clash.bat     Portable launcher (starts server + opens app window)
├─ README.md                  This guide
├─ DEPLOYMENT.md              GitHub + Render deployment guide (Arabic)
├─ render.yaml                Render Blueprint (free Web Service)
├─ .gitignore                 Files excluded from Git (node_modules, installers, temp)
└─ installer/                 Setup wizard source and build script
```

---

## 8. Deploy Online (GitHub + Render)

The project is ready to be published as a free **Render Web Service**:

- **`server.js`** listens on `process.env.PORT || 3000` bound to `0.0.0.0` and serves `/`, `/index.html`, `/engine.js`, `/assets/*`, `/favicon.ico`, the PWA manifest and a `/healthz` health check on the same HTTP server as Socket.io.
- **`package.json`** defines `"scripts": { "start": "node server.js" }` and `"engines": { "node": "22.x" }`.
- **`render.yaml`** is a ready Render Blueprint (free plan, `npm install` build, `npm start` start command, `/healthz` health check).
- **`.gitignore`** excludes `node_modules/`, installers (`*.exe`), build artifacts and temporary files.
- **`index.html`** connects to Socket.io with `io()` and loads `/socket.io/socket.io.js` from the same origin — no `localhost` URLs are hard-coded, so online play works automatically on any domain.
- **`DEPLOYMENT.md`** contains the complete Arabic step-by-step guide for GitHub and Render.

Quick start:

1. Push the repository to GitHub (see `DEPLOYMENT.md` for Git commands or manual upload).
2. On <https://dashboard.render.com> choose **New + → Blueprint**, select the repository and click **Apply**.
3. Open the generated URL (for example `https://crown-clash.onrender.com`). Online multiplayer works through Socket.io on the same domain.

> Free Render services sleep after ~15 minutes of inactivity, so the first visit may take 30–60 seconds. Multiplayer rooms live in server memory. Online matchmaking is 2v2: every player needs only **4 cards** (up to 8), and if fewer than 4 real players are waiting the server fills the empty slots with bots after **15 seconds**.

## 9. Credits & Contact

**Crown Clash — Card Battle Game**  
Version 1.0.50  
**Developer:** Tariq Elghol  
**Email:** gm@futuresparkjo.com

© 2027 Tariq Elghol. All rights reserved.
