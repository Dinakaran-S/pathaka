# Pāṭhaka upgrade

## Run the site
Open `index.html` directly, or serve it: `npx serve -l 8080 .`

## Folio Reader backend (optional, recommended)
The original project has NO backend: the Folio Reader called Gemini straight from the browser with a key pasted by the user.
`server/` is a small proxy that keeps the key on the server.

    cd server
    cp .env.example .env      # then edit: GEMINI_API_KEY, PROXY_TOKEN, ALLOWED_ORIGIN
    export $(grep -v '^#' .env | xargs) && node server.js     # Node 18+

In the Folio Reader, open Scribe's desk, choose "OpenAI-compatible", then:
- Base URL: `http://localhost:8787/v1` (your deployed URL in production)
- API key: the value of PROXY_TOKEN (this is an access token, not your Gemini key)
- Model: e.g. `gemini-flash-latest`

Never commit `.env`. ALLOWED_ORIGIN must match the exact origin that serves index.html (CORS).
For production, serve the proxy over HTTPS and add rate limiting.

## Digital books
Nav → Book (follows the ITIHASA selection). Progress, bookmarks, font size and theme are saved per epic in localStorage.
