# Filmy Games

Bollywood party games in one page, first made for **Savi's 1st birthday**.

**Play:** https://abhishekgupta92.github.io/filmy/

| Menu item | What it is | Direct link |
|---|---|---|
| 🎬 Picture Show | Guess the film from three emojis | `#picture-show` |
| 🔢 Kitna? | Quirky numbers quiz: filmy numbers, desi facts and old prices | `#kitna` |
| 📖 Ek Minute Ki Kahani | The host reads a film's plot, everyone races to name it in 60 seconds | `#movie-quiz` |
| 🗣️ Complete the Dialogue | Finish the famous filmy line | `#dialogue` |
| 🎭 Yeh Kisne Bola? | Name the character (and actor) who said the line | `#kisne-bola` |
| ⚖️ Sach ya Jhooth | Quirky Bollywood facts: true or false? | `#sach-jhooth` |
| 🤫 Dumb Charades | Two teams, a secret film title, 90 seconds, no talking | `#dumb-charades` |

Built for one host screen (a TV or laptop) with everyone shouting out guesses. Works on phones too.

## Themes: make it yours

Tap the round icon at the bottom right to switch themes. The choice is remembered on that device. Built in: 🎂 Savi's birthday (default), 🏕️ Team Retreat, 🪔 Diwali Night, 💍 Sangeet, 👋 Farewell, 🎉 Filmy Night.

Themes live in `theme.js`. Each one has an icon, a few lines of text (who, greeting, finale) and two accent colours. The script swaps the birthday wording inside every game as it loads. To add a theme, copy one entry in `THEMES` and edit it.

To go deeper for any occasion (a team retreat, a Diwali party, an anniversary, a family reunion):

What to change:

- **Menu bar** (`index.html`): the colour tokens in `:root` and the menu links.
- **Each game's header and finale** (each game file): search for "Savi" to find the birthday lines, such as the title, the grand-finale card ("Savi: The First Year", "Priceless") and the pop-up messages after a reveal.
- **Colours**: every page defines its palette as CSS variables at the top of its `<style>` block, with light and dark versions.
- **Questions**: each game keeps its content in one list near the top of its `<script>` (`FILMS`, `pool`, `MOVIES`, `RAW`, `Q`, `F`). Add, remove or replace entries for your crowd. For example, a team retreat could get a "Kitna?" round about the office (cups of chai per day, Slack messages per week).

Theme ideas:

| Theme | Header | Finale |
|---|---|---|
| Happy Birthday Savi (current) | Savi turns 1 🎂 | Savi: The First Year |
| Team Retreat | Retreat 2026 🏕️ | The Best Team: Now Showing |
| Diwali Night | Shubh Deepavali 🪔 | Picture abhi baaki hai! |
| Farewell | Alvida, [Name] 👋 | Ek Tha [Name] |

## How it works

`index.html` is the menu. It loads each game in a frame, so the games stay independent single-file pages. To add a fifth game, drop in an HTML file and add one `<a>` to the menu.

No build step and no dependencies, apart from Google Fonts. It's hosted on GitHub Pages from the `main` branch root.
