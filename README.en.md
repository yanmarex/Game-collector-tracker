# 🎮 Video Game Collector Tracker

🌐 **English** · [Español](README.md)

Your video game shelf in a single HTML file: track what you're playing, what you've finished, what's waiting in your backlog and what you want to buy. No accounts, no server, and your data never leaves your device.

## Table of contents

1. [Getting started](#getting-started)
2. [Add a game](#add-a-game)
3. [Views, search and filters](#views-search-and-filters)
4. [Wishlist](#wishlist)
5. [Timer and session journal](#timer-and-session-journal)
6. [Statistics](#statistics)
7. [Goals and achievements](#goals-and-achievements)
8. [Rankings: tier list and personal top](#rankings-tier-list-and-personal-top)
9. [What to play? and challenges](#what-to-play-and-challenges)
   - [Public profile](#read-only-public-profile)
10. [Custom lists and bulk selection](#custom-lists-and-bulk-selection)
11. [Backups](#backups)
    - [Undo and redo](#undo-and-redo)
12. [Trash](#trash)
13. [Language](#language)
14. [Keyboard shortcuts](#keyboard-shortcuts)
15. [Privacy and where your data is stored](#privacy-and-where-your-data-is-stored)
16. [Deployment](#deployment)
17. [FAQ](#faq)

---

## Getting started

1. Open `game-collector-tracker.html` in your browser (double-click it, or visit your hosting if you've already deployed it).
2. Click **+ New game** (or press `N`) and add your first game.
3. Click the pencil next to "**Player**'s backlog" to set your name.
4. In the top-right corner there are three buttons: **share summary** (copies a text with your numbers), **sound** (effects on/off) and **light/dark theme**.

The top panel (HUD) shows at a glance your total games, completed, playing, backlog and hours played.

There is a **dark theme** and a **light theme**; switch with the button in the top-right corner.

The app also works on mobile.

---

## Add a game

Click **+ New game** (`N`). Only the **title** is required; everything else is optional.

| Field | What it's for |
|---|---|
| **Title and cover** | Suggestions appear as you type the title; you can look up the cover with [RAWG.io](https://rawg.io/apidocs) (you need a free API key, asked only the first time) or leave it empty. |
| **Console / Ownership** | Platform, and whether you own it physically, digitally or via subscription. |
| **Rating** | 1 to 5 stars. You can also rate by category: story, gameplay, graphics and music. |
| **Hours played** | "Base" hours. Sessions you log are added on top. |
| **Estimated average length** | Filled in automatically when you pick a RAWG suggestion; it feeds the "What to play?" suggestion. |
| **Status** | Completed, Playing, Backlog or Wishlist. |
| **Dates** | Start and end. When you mark a game as completed, the end date is filled with today. |
| **Edition and series** | Mark whether it's a **collector's edition**, has **DLC** or is **sealed**, and type the **series** it belongs to (series you already use are suggested). Ignores case and accents: "zelda" and "Zelda" are the same series. |
| **Replayability (NG+)** | Mark whether you replayed it and how many times. |
| **Tags and lists** | Genres, free-form tags and your own lists. |
| **Trophies** | Earned / total, and platinum. |
| **Endings** | How many endings the game has and which ones you got (with date, note and whether it was in NG+). |
| **Review** | Free text. |

### Duplicate warning

While you type the title, the app warns you if you already own (or already want) a game with the **same title and console**. When saving a new one it asks for confirmation; the same game on another console doesn't count as a duplicate.

### The game card

The **View** button opens a card-style sheet with the cover, status and key data. From there you can **download it as a PNG image**, start the timer, open the sessions or edit the game.

---

## Views, search and filters

### Three views

The buttons next to the search box switch between **cards**, **compact list** and **board (kanban)**. The board has one column per status, and you can **drag** games between columns to change their status or reorder them (there are also arrows to do it by keyboard or on mobile). The order inside "Backlog" is your personal priority.

### Quick edit

Without opening the form, on cards and in the list view you can:

- **Change the rating:** click a star (click the same one again to clear it).
- **Change the status:** click the status label and pick one. Moving to *Completed* fills the end date with today; leaving *Wishlist* clears its prices.
- **Add hours:** the **＋ h** button adds a session for today (+0.5, +1, +2 or any amount you type, up to 24). If the game was in the backlog it moves to *Playing*.

Every change shows a notice with **Undo**. On the **board** you can also rate and add hours from the card itself (change the status by dragging).

### Search and sort

- The search box (`/`) looks at title, console and tags, and **ignores accents and case**: "pokemon" finds "Pokémon".
- Sort by recently added, name, rating, hours or **personal priority** ("what I play next").
- The **All / Completed / Playing / Backlog / Wishlist** tabs and the **Favorites** filter narrow the list.
- Click tags to filter by genre; you can combine several.
- The **Series** row shows each series as `completed/owned` (for example "Zelda · 2/3"); click one to see only its games. You can also click the series on a card. Search finds games by series.

**Large collections:** the cards and list views draw games in chunks of 150 and each board column in chunks of 60 (more load as you reach the end, or with "Show more"), so they stay smooth with thousands of games. "All" in bulk selection loads everything selected.

### Advanced filters

The **Filters** button lets you narrow by **hours** (minimum and maximum), **minimum rating**, **completion year**, **platinum/trophies** and **endings**. Active filters appear as chips you can remove with one click.

---

## Wishlist

For games you **don't own yet**. They don't count towards your total, statistics, achievements or rankings, so your backlog stays clean.

1. Create a game and choose the **Wishlist** status.
2. Two fields appear: **target price** (the most you'd pay) and **current price** (the last one you saw).
3. If the current price is equal to or lower than the target, the card shows **On sale!** (and 🔥 on the board).
4. **Price history:** every time you change the current price it is saved with its date (one entry per day; correcting it the same day replaces it). The card shows **▼/▲ %** versus the previous entry and a **Lowest** tag when it's the lowest price you've seen. Saving a price that reaches your target, or a new lowest, shows a notice.
5. To log a price without opening the form, use the **💲** button on the card (or `P` with the card focused). The edit form shows the list and a chart of the history, with ✓ on prices that reach your target, and each entry can be removed with ×.
6. The history is included in the JSON backup. Moving the game to your collection ("I got it!") clears it, like the prices.
7. When you buy it, click **I got it!**: it moves to your backlog (with an undo option).

Useful details:

- Wishlist games **don't show up in "All"**, but they **do appear in search results** when you type something.
- In Statistics you'll see how many wishlist games you have, the total target cost and which ones are on sale.
- Pick the **currency** (`$`, `€`, `£`, `Bs`, `¥`, `R$`, `S/`, `CHF`, `CA$`) with the selector next to the prices. It only changes the symbol and doesn't convert amounts. It's saved in the browser and also included in the JSON backup: importing into an empty collection (a new device) or with "Replace everything" restores it; merging into an existing collection keeps the one you already have.

---

## Timer and session journal

Track how much you really play.

- **Timer:** in a game's card click the clock, or use `T`. If one is running, `T` stops it and saves the session. With no game open, `T` starts the timer for your only "Playing" game. The timer **survives a page reload**.
- **Manual sessions:** in each game's session journal you add a date, hours and a short note (80 characters). Future dates and sessions longer than 24 h are not accepted.
- Session hours are added to the game's base hours.

Sessions feed the activity calendar, streaks, the hours-per-month chart and the hours and days goals.

---

## Statistics

**Statistics** button.

- **Summary:** total hours, average per game, completed and average rating.
- **Activity calendar:** a year of sessions, "contributions" style, with current streak, best streak, days played and your best day. Click a day to see what you played.
- **Hours per month:** bars for the last 12 months, with the total, the average and the most active month. It only counts hours from **dated sessions**.
- **Series and editions:** how many collector's editions, sealed games and games with DLC you have, and the progress of each series (completed / owned, plus wishlisted). Click a series to filter it.
- **Wishlist:** count, target cost and sales.
- Completion rate, most-played game, completed by console, average completion time, endings, trophies and rating by category.
- **Your gaming year:** a summary of the year with the most games finished, downloadable as an image to share.

---

## Goals and achievements

**Achievements** button.

### Goals by period

Create goals with **+ New goal** by combining a type and a period:

| Type | Calculated from |
|---|---|
| **Complete games** | The completion date of completed games. |
| **Play hours** | Your logged sessions. |
| **Play distinct days** | Days with at least one session. |

| Period | Example |
|---|---|
| **This week** (Monday to Sunday) | "Play 15 h this week" |
| **This month** | "Play 10 days this month" |
| **This quarter** | "Complete 3 games this quarter" |
| **This year** | "Complete 12 games this year" |

Each goal shows its progress, how much is left and the days remaining. They **reset on their own** when each period starts.

### Achievements

31 unlockable achievements ("First Cartridge", "Platinum", "Backlog Zero", "Consistent"…) with a progress bar toward the ones you're missing.

**Sharing an achievement:** when you unlock one, the notice has a **Share** button that creates a PNG card (icon, name, description, your `n / 31` progress and your name). You can also click 📤 on any unlocked achievement in the achievements window. On mobile it opens the share menu; on desktop it downloads the image.

---

## Rankings: tier list and personal top

**Rankings** button.

- **Tier list (S–D):** drag games onto each row, or tap a game and then the destination row (handy on mobile). By default it offers your completed games; you can widen it to all your games.
- **Personal top:** your ordered list, by year or all-time. **Auto-fill** adds the best-rated games until the top is full.
- Both can be **exported as a PNG image**.

---

## What to play? and challenges

### What to play?

Choose how much time you have (**30 min, 1 hour, 2-3 hours, all afternoon**) and the app suggests a game from your backlog. It takes into account estimated length, your priority and how long it has been waiting. You can ask for another suggestion, open it, or start playing with the timer.

### Challenge card

Pick up to 5 games from your backlog, write a message and generate an **image** to challenge a friend to complete them.

### Read-only public profile

The **Profile** button creates a version of your collection to show your friends. It **never includes** reviews, prices, notes, sessions, dates or your personal lists.

1. Type the **name** to display (by default, the one from your backlog title).
2. Choose which games to include (**Completed, Playing, Backlog**, and optionally **Wishlist**, title only) and which data to show (**rating, hours, platinums, series**). Your selection is remembered.
3. Download:
   - **Page (HTML):** a single read-only file with thumbnail covers, status filters and a search box. You can send it or upload it to any hosting; it follows the visitor's light/dark theme.
   - **Image (PNG):** a grid of up to 45 covers with your numbers, great for social media or messaging. On mobile it opens the share menu.

The page is a **snapshot**: it doesn't update by itself. Generate a new one whenever you want to refresh it.

---

## Custom lists and bulk selection

- **Lists:** with **Manage lists** you create your own collections ("Co-op", "For vacation"…). A game can be in several, and lists work as a filter.
- **Select** (`S`): pick several games (or **All** the visible ones) and change their status, console or format, add or remove them from a list, give them a tag, mark them as favorites or delete them in bulk. Bulk actions can be **undone**.

---

## Backups

Your data lives in the browser, so **make backups**. The app reminds you: after 7 days without a backup (or sooner if you've changed a lot) a notice appears, becoming more insistent at 3 weeks.

| Button | What it does |
|---|---|
| **JSON** | Downloads a full backup (games, covers, goals, lists and rankings). This is the format for importing again. |
| **Share backup** | Opens the mobile share menu (Drive, WhatsApp, email…). Only appears in browsers that support it. |
| **CSV** | To open in Excel or Google Sheets (includes series, collector's edition, DLC and sealed). Protected against formula injection. |
| **Auto** | Automatic backup to a file on your computer every time you change something. Only on compatible desktop browsers (Chrome, Edge); elsewhere the button doesn't appear. |
| **Import** | Loads a JSON backup (see below). |

### Import without losing what you have

When you choose a file, the app **shows a summary before touching anything**:

- How many games the file contains, how many are **new**, how many are **duplicates** (same id, or same title and console) and how many are discarded as invalid.
- Three modes:
  1. **Merge: add only the new ones** (default). Doesn't touch your collection.
  2. **Merge and update duplicates.** Replaces duplicates with the file's version.
  3. **Replace everything.** Deletes your current collection and loads the file's; warns if it has fewer games than you currently have.
- A line shows the **result** ("14 games (+3)") before you confirm.
- After importing, an **Undo** appears, which restores games, goals, rankings and lists.

Safety limits: 150 MB and 5000 games per file; imported content is sanitized before being saved.

---

## Undo and redo

The **↶ / ↷** buttons in the toolbar (or `Ctrl`+`Z` and `Ctrl`+`Shift`+`Z`; `⌘` on Mac) undo and redo the last **30 changes**. The button tells you which change it will undo.

They cover: additions and form edits, quick edits, favorites, sessions and timer, board moves, **deletions** (they come back in place, with their cover), **bulk actions** and **"I got it!"**.

- **The history survives reloading the page**, so you can close the app and keep undoing. It's only saved when it's small (up to about 400 KB); a huge change, like deleting thousands of games at once, can be undone during that session but not after a reload.
- The **Undo** notices that appear after each action still work; if you made another change in the meantime, use ↶.
- The shortcuts don't act while you're typing in a field or a dialog is open.
- Importing, replacing or resetting the collection clears the history.
- Emptying the trash or deleting from it is permanent and can't be undone.

---

## Trash

Deleted games go to the **trash** (bucket icon) and are kept for **30 days**. From there you can restore them or empty it. Deleting one also offers "Undo".

---

## Language

The app is available in **Spanish** and **English**. On first visit it uses your browser's language (Spanish if it's Spanish; English otherwise). Switch at any time with the **ES/EN** button in the top-right corner: the page reloads and your choice is remembered. Your data isn't translated: titles, tags, reviews and lists stay as you wrote them.

To share a link in a specific language, add `?lang=en` or `?lang=es` to the address (for example, `https://your-site/index.html?lang=en`).

---

## Keyboard shortcuts

| Key | Action |
|---|---|
| `N` | Add a new game |
| `/` | Search your collection |
| `T` | Start or stop the timer |
| `S` | Toggle bulk selection |
| `Ctrl`+`Z` / `Ctrl`+`Shift`+`Z` | Undo / redo |
| `←` `↑` `↓` `→` `Home` `End` | In cards and list: move between games (more load when you reach the end) |
| `Enter` | In cards and list: open the focused game's sheet |
| `1`–`5` / `0` | In cards and list: rate the focused game / clear the rating |
| `C` / `H` | In cards and list: change-status / add-hours menu (arrows and `Enter` to choose, `Esc` to close) |
| `E` / `F` / `Del` | In cards and list: edit / favorite / delete (with "Undo") |
| `←` `↑` `↓` `→` | On the board: move between cards (`Enter` opens the card) |
| `Alt`+`←` `↑` `↓` `→` | On the board: move the focused card to another column (←/→) or change its priority (↑/↓). A screen reader announces the new column and position |
| `?` | Show the shortcuts help |
| `Esc` | Close dialog / exit selection |

All dialogs are keyboard accessible: focus stays trapped inside while they're open, and they close with `Esc`. When they close, focus returns to the game (or button) you opened them from, even if the list was redrawn after saving.

---

## Privacy and where your data is stored

- **Everything stays in your browser.** No server, accounts or analytics.
- Games, goals, lists and settings are saved in `localStorage`; covers in `IndexedDB` (so many more games fit). The app also requests **persistent storage** so the browser doesn't wipe your data when space runs low.
- Fonts are **embedded in the file**: no requests are made to Google Fonts or any other site.
- The only possible external connection is the cover search, which talks to `api.rawg.io` only if you use it.
- A security policy (CSP) limits what the page can load, and everything you type or import is escaped before being displayed.
- Data is **per browser and per address**: if you open the app in another browser, another device or from another URL, it will start empty. Use a JSON backup to move it.

---

## Deployment

It's a single static file. Any file hosting works (GitHub Pages, Netlify, Cloudflare Pages, your own server):

1. Upload `game-collector-tracker.html` (you can rename it to `index.html`).
2. Use **HTTPS**.
3. If you can configure headers, add `X-Content-Type-Options: nosniff` and `Content-Security-Policy: frame-ancestors 'none'` (the latter can't be set inside the HTML).

---

## FAQ

**I opened the app and it's empty.** Data is per browser and per URL. Check that you're using the same browser and the same address, or import a JSON backup.

**A banner says it can't save.** The browser has storage blocked (private mode or cookie settings). The app keeps working in memory, but **you'll lose your data when you close it**: export a backup before leaving.

**I don't see the "Share backup" or "Auto" button.** They depend on the browser: "Share backup" needs the system share menu (phones and some desktop browsers) and "Auto" needs the File System API of desktop Chrome/Edge.

**Cover search doesn't work.** It needs a free RAWG API key (asked the first time) and a connection. Without it you can use the app normally and leave covers empty.

**A wishlist game doesn't show up.** The tabs hide it under "All"; check **Wishlist** or type its name in the search box.

**I imported something by mistake.** Click **Undo** in the notice that appears right after. If you already closed it, restore your previous JSON backup using the "Replace everything" mode.

**Is there a limit on games?** There's no fixed one; the importer accepts up to 5000 games per file. Covers are stored separately (IndexedDB), so the practical limit is much higher than `localStorage`'s. If you have hundreds of covers, Statistics offers a button to optimize them.

---

Made with HTML, CSS and JavaScript, no dependencies. The fonts (Inter, Chakra Petch and JetBrains Mono) are distributed under the SIL OFL license.
