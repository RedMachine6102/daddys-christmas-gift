# Daddy's Joke Box

A daily joke gift. Shows three random dad jokes from icanhazdadjoke per day,
with favorites saved locally in the browser.

## Pages
- `index.html` — Today's jokes (3 per day, reset at Central midnight)
- `favorites.html` — Saved favorites with search-by-title

## Theme
Light and dark themes follow the device's `prefers-color-scheme` setting.
No toggle, no JavaScript — the palette is defined as CSS custom properties
in `css/style.css` with a `@media (prefers-color-scheme: dark)` override.

### Palette
Inspired by the yellow-spotted salamander on earth tones: brown soil,
amber-yellow spots, moss, and warm cream.

| Token | Light | Dark |
|---|---|---|
| `--color-bg` | `#F5F1E8` | `#17130F` |
| `--color-surface` | `#FFFDF8` | `#221C15` |
| `--color-text` | `#2A2118` | `#F2EADB` |
| `--color-muted` | `#6B5E4F` | `#A69880` |
| `--color-primary` | `#D9A93C` | `#EBC94A` |
| `--color-accent` | `#8B5A2B` | `#D19A55` |
| `--color-success` | `#6E8348` | `#94AC6C` |
| `--color-border` | `#E0D6C0` | `#3B3125` |

## Daily rotation
- 3 jokes are fetched on the first visit of each Central-time calendar day.
- Cache is keyed by `joke:daily` in `localStorage` with a `dayKey` of `YYYY-MM-DD` (America/Chicago).
- On load, the cache is reused if `dayKey` matches today; otherwise 3 fresh jokes are fetched.
- A timer reloads the page at the next Central midnight; `visibilitychange` catches tabs that were backgrounded.
- No backend, no cron job — the logic runs entirely in the browser.

## Structure
- `css/style.css` — Mobile-first styles, light/dark palette
- `js/storage.js` — localStorage helpers (`joke:favorites`, `joke:daily`)
- `js/message-service.js` — icanhazdadjoke fetch, Central-time daily cache
- `js/home.js` — Home page wiring (multi-card render, favorite toggles)
- `js/favorites.js` — Favorites page wiring (search, remove)

## Deploy
Push to `main`. GitHub Pages serves from the repo root.

Live at: https://redmachine6102.github.io/daddys-christmas-gift/