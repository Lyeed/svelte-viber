![SvelteViber logo](./src/assets/logo.webp)

# SvelteViber

Where **AI** meets **Svelte**.
You type an idea → the AI instantly generates a live Svelte page → you can refine it through a natural chat.

Currently supported models:

- Gemini 2.5 flash
- Deepseek r1
- ChatGTP o3 mini

---

## Installation

Run `npm install`

**You need to setup one of the following method in order for LLM calls to works.**

### LLMs from browser

Add your API keys to `.env` and set `VITE_API_ENABLE` to `false` (or `.env.production` for production build)

### LLMs from API

Set `VITE_API_ENABLE` to `true` and `VITE_API_URL` to the hosted API URL in `.env` (or `.env.production` for production build)

## Development server

To start (and watch) the development application, run `npm start`

## Production build

LLM call method needs to be configured for `.env.production`

Then run `npm run build`
Bundled application is located inside `dist` folder. Entry point: `index.html`

## Development tooling

- `npm run prettier` to enforce coding style and format
- `npm run typescript` to check types errors
- `npm run xo` to run code linter

---

## Author

Gautier Jousset
@Lyeed
https://lyeed.github.io/
