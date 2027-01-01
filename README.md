# Ten words a day

An installable web app (PWA): ten English expressions a day for 90 days, for French speakers.
Plain HTML, CSS and JavaScript. No build step, no server, no key, no tracking.

**Open it:** https://josephjoberno.github.io/ten-words/

On an iPhone, open the address in Safari, tap Share, then Add to Home Screen.

## Hosting

GitHub Pages serves the `main` branch of this repository (Settings > Pages, "Deploy from a branch", `/ (root)`).
The app needs HTTPS, and works at the root of any site or in a subfolder.

## Files

- `index.html`: the whole app
- `words.json`: 900 expressions, one record per line (`day`, `w` English, `fr` French, `ex` example with the expression in square brackets, `tip`)
- `stories.json`: one record per day, with the theme, the story, three questions and the role play
- `manifest.webmanifest`, `icons/`, `fonts/`
- `sw.js`: keeps the app on the phone for offline use. Change `VERSION` at each release, or phones keep the old copy.

## Good to know

- Day 1 is January 1, 2027. The date is in `today()` in `index.html`.
- Progress is saved in the browser of each phone (`localStorage`, key `tenwords.v1`).
- The voice, the speech recognition and the recording are the browser's own. Recordings never leave the phone.
- "Continue with Claude" opens a new chat on claude.ai with the role play already written.

Fonts: Barlow and Barlow Condensed, SIL Open Font License.
