# itch.io Post — Crown Clash (English only)

This folder contains everything needed to publish **Crown Clash — Card Battle Game** on itch.io: the post copy, the cover image and 9 real game screenshots.

---

## 1) Page Fields (copy & paste)

| Field | Value |
|---|---|
| **Title** | `Crown Clash — Card Battle Game` |
| **Short description / tagline** | `Fast-paced card battles with 30 cards, 4 Champions, 7 arenas, 8 events, daily quests & online 2v2. English & Arabic. Free for Windows.` |
| **Project kind** | Downloadable (Windows) |
| **Pricing** | Free (or Name your own price) |
| **Platform** | Windows |
| **Genre** | Strategy / Card Game |
| **Tags** | card game, strategy, real-time, pvp, online multiplayer, singleplayer, tower defense, arena, clash, windows, english, arabic, indie, 2d |
| **Version** | 1.0.50 |
| **Release status** | Released |
| **Developer / Credits** | Tariq Elghol |
| **Contact / Support** | gm@futuresparkjo.com |
| **Upload file** | `CrownClash_Setup_1.0.50.exe` (Windows installer, ~88 MB) |
| **Cover image** | `cover_1260x1000.png` (also `cover_630x500.png`) |
| **Screenshots** | Upload the 9 PNG files in `screenshots/` in the order below |

---

## 2) Full Description (paste into the itch.io Description editor)

> Tip: a plain-text version without Markdown symbols is in `description_plain.txt`.

# Crown Clash — Card Battle Game

**Build your deck. Rule the arena.**

Crown Clash is a fast-paced real-time card battle game for Windows. Collect 30 unique cards, unlock 7 arenas, master 4 Champions with game-changing abilities, and battle the AI or real players online — all wrapped in a polished royal interface available in **English and Arabic**.

Whether you have five minutes or five hours, every match is a tense duel of Elixir management, card placement and clever counters.

## Features

- **30 Cards** — 19 troops & buildings, 4 Champions and 7 spells, balanced to Tournament Standard with +10% HP and damage per upgrade level (max level 11).
- **4 Champions with Special Abilities** — Little Prince, Golden Knight, Archer Queen and Barbarian King. Trigger their unique ability at the perfect moment to flip a battle.
- **7 Arenas & Trophy Road** — progress from Training Camp to Legendary Arena. Each arena has its own battlefield theme and unlocks new cards.
- **Legendary League** — 6 ranks from Challenger I to Ultimate Champion, Golden Step protection, promotion rewards and a World Top 10 leaderboard (unlocks at 1,100 trophies).
- **8 Special Events** — Elixir Madness, Random Troop Drop, Sudden Death, Random Draft, 7x Elixir, Mirror Battle, Elixir Clash in the Center and Touchdown Mode. Play against AI or online.
- **Daily Quests & Rewards** — 4 daily quests from a pool of 10, a 100-point Royal Quest Chest, Pass Royale (10 tiers), 7-Day Login Rewards, a Daily Gift and Victory Chests.
- **Online 2v2 Multiplayer** — real-time matches powered by Socket.io. Team up with friends or queue solo: you only need a **4-card deck** (up to 8 cards), and if the lobby is not full after 15 seconds, AI bots fill the empty slots automatically. The Windows app and the web version share the same online server, so desktop and browser players can match together.
- **Clan System** — clan chat, card requests, gold donations and friendly battles.
- **Tower Skins** — 6 royal themes to customize your towers.
- **Free Training Sandbox** — infinite Elixir, passive opponent, no rewards lost: test any deck freely.
- **Royal Battle Experience** — battle intro banner, animated unit sprites, champion ability button, emote bubbles with opponent replies, audio mute toggle, Web Audio sound effects and a glowing Victory / Defeat end screen with crowns and rewards.
- **Two Languages** — full English (LTR, default on first launch) and Arabic (RTL) interface with a one-click language switch.
- **Fully Offline Single-Player** — Phaser 3, Cairo font and all assets are bundled locally. No internet is needed for AI battles, events or the sandbox; internet is only required for online multiplayer.
- **No External Dependencies** — the Windows installer includes a private Node.js runtime. No Node.js, no browser extensions, no extra downloads.

## How to Play

- Drag a card from your hand onto your half of the arena to deploy it. Your hand holds 4 cards and previews the next card.
- Spend **Elixir** to play cards. Elixir regenerates over time and flows twice as fast in the last minute.
- Destroy enemy towers to earn **crowns**. Destroy the enemy King's Tower for an instant 3-crown victory.
- Enemies wake the King's Tower when it is damaged — time your push carefully.
- Every card has its own role: tanks absorb tower fire, ranged troops deal damage from behind, spells clear swarms and Champions provide powerful abilities.
- You start with a 4-card deck. Win battles to earn trophies; new arenas unlock additional cards and your deck grows automatically to 8 cards at 250 trophies. Online play accepts any deck of 4–8 cards, and bots complete teams when needed.

### Controls

| Action | Control |
|---|---|
| Select / deploy a card | Click or drag a card from your hand, then click the arena (keys 1–4 also select cards) |
| Champion ability | Ability button above the Elixir bar |
| Emotes | Emote button (💬) → choose 👑 😂 😭 🔥 |
| Mute / unmute | Speaker button (🔊 / 🔇) in the battle HUD |
| Surrender | Surrender button in the battle HUD |

## Installation (Windows)

1. Download **CrownClash_Setup_1.0.50.exe**.
2. Run the installer. If Windows SmartScreen shows a warning because the installer is not code-signed, click **More info → Run anyway**.
3. Follow the **Crown Clash Setup** wizard: Welcome → choose install folder and shortcuts → Install → Finish.
4. Launch **Crown Clash** from the Desktop or Start Menu shortcut. The game starts a small local server (minimized **Crown Clash Server** window) and opens in its own app window using Edge/Chrome app mode — no browser tabs or address bar.
5. Keep the minimized server window open while playing; closing it stops the game.

**Requirements:** Windows 10 or 11 (64-bit), ~250 MB free disk space. A Chromium-based browser (Microsoft Edge or Google Chrome) is recommended for the dedicated app window; otherwise the game opens in your default browser. Internet is only needed for online multiplayer.

**Silent install (optional):**

```
CrownClash_Setup_1.0.50.exe /S /D=C:\Path\To\CrownClash
```

**Uninstall:** Start Menu → **Uninstall Crown Clash**, or delete the shortcuts and installation folder.

**Run from source (developers):** install Node.js 18+, run `npm install`, then `npm start` (or `Launch Crown Clash.bat`) and open `http://localhost:3000`.

## System Requirements

| | Minimum |
|---|---|
| OS | Windows 10 / 11 (64-bit) |
| Disk | ~250 MB free space |
| Display | 1280×720 or higher (portrait-friendly UI) |
| Browser | Microsoft Edge or Google Chrome recommended |
| Internet | Only for online multiplayer |

## Screenshots

1. **Main Menu** — Your profile, Pass Royale, Trophy Road, Legendary League and chest slots. (`screenshots/01_main_menu.png`)
2. **Card Collection** — 30 cards, deck builder, Tower Skins and Free Training Sandbox. (`screenshots/02_card_collection.png`)
3. **Events & Challenges** — 8 special events playable vs AI or Online. (`screenshots/03_events_and_modes.png`)
4. **Trophy Road** — 7 arenas from Training Camp to Legendary Arena. (`screenshots/04_trophy_road.png`)
5. **Battle Gameplay** — Live real-time battle with troops, towers, Elixir bar and card hand. (`screenshots/05_battle_gameplay.png`)
6. **Royal Victory Screen** — Glowing victory banner, three crowns, Reward Chest, Trophies and Gold. (`screenshots/06_victory_screen.png`)
7. **Daily Quests & Challenges** — Complete quests, earn points and claim the Royal Quest Chest. (`screenshots/07_daily_quests.png`)
8. **Legendary League** — 6 ranks, promotion rewards and World Top 10 leaderboard. (`screenshots/08_legendary_league.png`)
9. **Interactive Game Guide** — Built-in guide that teaches the game in under a minute. (`screenshots/09_game_guide.png`)

## Troubleshooting

- **The page does not open / connection refused:** make sure the **Crown Clash Server** window is still running, wait 2–3 seconds and refresh `http://localhost:3000`.
- **Port 3000 already in use:** close other game/server windows using that port and launch again.
- **Game looks outdated after an update:** hard refresh with **Ctrl + F5**.
- **Online search keeps waiting:** online matchmaking is 2v2 and requires at least 4 cards in your deck. It waits up to 15 seconds for real players, then fills the remaining slots with bots and starts automatically.
- **Reset progress:** clear site data / local storage for `localhost:3000` (key `clashCards_save_v1`).

## Version 1.0.50

- Full English + Arabic localization with automatic RTL/LTR switching.
- Royal Victory / Defeat end screen with crowns and rewards.
- Emote bubbles (👑 😂 😭 🔥) with opponent replies and audio toggle.
- Offline single-player: Phaser 3 and Cairo font bundled locally.
- Dedicated app window launch (Edge/Chrome app mode).
- 8 special events, daily quests, Pass Royale, 7-Day Login Rewards, Tower Skins, Free Training Sandbox.
- Windows installer with bundled Node.js runtime.

## Credits & Contact

**Crown Clash — Card Battle Game**  
Version 1.0.50  
**Developer:** Tariq Elghol  
**Email:** gm@futuresparkjo.com

Thank you for playing! If you enjoy Crown Clash, please leave a comment or share your favourite deck and Champion.

---

## 3) Screenshot Files & Captions (upload in this order)

| # | File | Caption |
|---|---|---|
| 1 | `screenshots/01_main_menu.png` | Main Menu — profile, Pass Royale, Trophy Road and chests |
| 2 | `screenshots/02_card_collection.png` | 30-card collection, Tower Skins and Free Training Sandbox |
| 3 | `screenshots/03_events_and_modes.png` | 8 Special Events vs AI or Online |
| 4 | `screenshots/04_trophy_road.png` | Trophy Road — 7 arenas to unlock |
| 5 | `screenshots/05_battle_gameplay.png` | Live real-time battle gameplay |
| 6 | `screenshots/06_victory_screen.png` | Royal Victory screen with crowns and rewards |
| 7 | `screenshots/07_daily_quests.png` | Daily Quests & the Royal Quest Chest |
| 8 | `screenshots/08_legendary_league.png` | Legendary League — 6 ranks and World Top 10 |
| 9 | `screenshots/09_game_guide.png` | Built-in interactive game guide |

**Cover:** `cover_1260x1000.png` (preferred) or `cover_630x500.png`.

---

## 4) Publish Checklist (itch.io)

1. Go to itch.io → **Upload new project**.
2. **Title:** Crown Clash — Card Battle Game. **Project kind:** Downloadable. **Pricing:** Free (or Name your own price).
3. Paste the **Short description** and **Full Description** above (plain version: `description_plain.txt`).
4. Set **Platform:** Windows. Add **Tags** and select **Genre:** Strategy (or Card Game).
5. Under **Uploads**, add `CrownClash_Setup_1.0.50.exe` and mark it as a Windows download (version 1.0.50, size ~88 MB).
6. Under **Cover image**, upload `cover_1260x1000.png` (or `cover_630x500.png`).
7. Under **Screenshots**, upload the 9 PNG files from `screenshots/` in the order listed and paste each caption.
8. Fill **Credits** with: `Tariq Elghol — Developer · gm@futuresparkjo.com`.
9. If itch.io asks about AI-generated content or any other disclosure, answer truthfully according to how the project's assets were created.
10. Save, preview the page, then set **Visibility: Public** and publish.
