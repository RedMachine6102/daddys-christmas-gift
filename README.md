# Daddy's Joke Box

A daily joke gift. Shows one random dad joke from icanhazdadjoke per day,
with favorites saved locally in the browser.

## Pages
- `index.html` — Today's joke (24-hour rotation)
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

## Structure
- `css/style.css` — Mobile-first styles, light/dark palette
- `js/storage.js` — localStorage helpers (keys namespaced `joke:*`)
- `js/message-service.js` — icanhazdadjoke fetch + 24-hour rotation
- `js/home.js` — Home page wiring
- `js/favorites.js` — Favorites page wiring

## Deploy
Push to `main`. GitHub Pages serves from the repo root.

Live at: https://redmachine6102.github.io/daddys-christmas-gift/