# Pāṭhaka — Mahābhārata & Rāmāyaṇa manuscript reader

Read retold folios with a narrator, meet the characters, follow the timeline, take a quiz and read AI-transcribed manuscript pages in English, Hindi, Tamil and Telugu.

## Project layout
| Path | Purpose |
|---|---|
| `index.html` | Page shell and the embedded Folio Reader template |
| `css/main.css`, `css/ambience.css` | Styles (manuscript theme, responsive layout, ambience) |
| `js/app.js` | App logic: i18n strings, characters, timeline, quiz, accounts, routing, progress page |
| `js/ambience.js` | Background scene and sound |
| `manifest.webmanifest`, `sw.js`, `icon.svg` | PWA: installable, app shell works offline |
| `images/manuscripts/` | Sample manuscript pages for the Folio Reader (credits in credits.json) |
| `images/timeline/` | Timeline pictures, `mb-1.jpg`, `ra-3.jpg`... (see its README) |
| `js/chars-i18n.js`, `js/quiz-i18n.js` | Hindi/Tamil/Telugu text for characters, older quiz questions and the Ramayana timeline |
| `js/facts.js` | "Did you know?" facts for every character, in 4 languages |
| `images/characters/` | Optional character pictures (see its README) |
| `server/` | Optional Gemini proxy for the Folio Reader |

## Run the site
Open `index.html`, or serve it (needed for offline/PWA mode): `npx serve -l 8080 .`

## Narration voices (Hindi, Tamil, Telugu)
The narrator uses the device's own voices first. If the device has none for a language (common for Tamil and Telugu) it falls back to an online voice.
- Best fix: install the language voice in your OS speech settings (Windows: Settings > Time & language > Speech), or use Microsoft Edge, which ships natural Hindi, Tamil and Telugu voices.
- Google's online voice rejects the Range header that browsers send with audio, so the online fallback can fail. `sw.js` works around this on https/localhost (best effort), and `server/server.js` has a `/tts` endpoint that always works: run the server, then set `ttsUrl: "https://your-server/tts"` in `CLOUD` at the top of `js/app.js`.

## Internet Archive
The **Archive** page searches archive.org (public API, no key needed) for free Mahabharata and Ramayana books and manuscripts and opens them in archive.org's embedded reader. Items belong to their owners; check each licence.

## Accounts and scores
By default accounts and scores are stored in the browser (passwords hashed with PBKDF2). To use Supabase, fill `CLOUD.url` and `CLOUD.anonKey` at the top of `js/app.js`.
The **Progress** page (after login) shows your stats and a leaderboard of accounts in this browser.

## Folio Reader backend (optional, recommended)
`server/` is a small proxy that keeps the Gemini key on the server.

    cd server
    cp .env.example .env      # edit: GEMINI_API_KEY, PROXY_TOKEN, ALLOWED_ORIGIN
    export $(grep -v '^#' .env | xargs) && node server.js     # Node 18+

In the Folio Reader's Scribe's desk choose "OpenAI-compatible", Base URL `http://localhost:8787/v1`, API key = `PROXY_TOKEN`, model e.g. `gemini-flash-latest`.
Reading accuracy: the reader asks the model to re-check each line against the image (a second request, switchable in Scribe's desk), and flags lines whose Devanagari and IAST disagree as low confidence.

Image tools in the Folio Reader (under "Adjust the light"): straighten (-15 to +15 degrees), sharpen the strokes, and crop to the text. Cropping tightly around the text and straightening the lines noticeably helps the model read faint or crowded folios.

Never commit `.env`; `ALLOWED_ORIGIN` must match the origin serving `index.html`. For production use HTTPS and rate limiting.

## Licence
The code is released under the [MIT License](LICENSE).

This covers the code only. Other material keeps its own terms:
- `images/manuscripts/`: pictures from Wikimedia Commons, each under its own licence (public domain, CC0 or CC BY-SA 4.0); see `images/manuscripts/credits.json`.
- `images/characters/` and `images/timeline/`: AI-generated illustrations.
- The PDF books in the repository (`books/` and the two in the top folder) are not covered by the MIT licence; check their copyright before reusing or redistributing them.
