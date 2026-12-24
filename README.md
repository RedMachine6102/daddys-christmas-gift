# Daddy's Christmas Gift

A daily joke gift. Shows one random dad joke from icanhazdadjoke per day,
with favorites saved locally in the browser.

## Pages
- `index.html` — Today's joke (24-hour rotation)
- `favorites.html` — Saved favorites with search-by-title

## Structure
- `css/style.css` — Mobile-first styles
- `js/storage.js` — localStorage helpers
- `js/message-service.js` — icanhazdadjoke fetch + 24-hour rotation
- `js/home.js` — Home page wiring
- `js/favorites.js` — Favorites page wiring

## Deploy
Push to `main`. GitHub Pages serves from the repo root.

Live at: https://redmachine6102.github.io/daddys-christmas-gift/