# Reaell Dwayne A. Luna · Nursing Portfolio

Single-page portfolio built with Vite (vanilla JS) and Anime.js v4.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run lint
```

## Updating content

- **Text** — all copy lives in `src/content.js` (sourced from the CV). Sections in `src/sections/` render from it.
- **Portrait** — replace `src/assets/portrait.jpg`. The current file is the 241×240 photo extracted from the CV; a square photo of at least 800×800 px will look sharper.
- **Icons** — line icons are in `src/icons.js`.

## Structure

| Path | Purpose |
| --- | --- |
| `src/sections/*.js` | One component per page section |
| `src/motion.js` | Anime.js reveal presets, hero timeline, ambient loops |
| `src/interactions.js` | Scroll progress, active nav, timeline fill, accordions, menu, copy button |
| `src/styles/base.css` | Design tokens, base type, buttons, nav |
| `src/styles/sections.css` | Section layouts |

Animations honour `prefers-reduced-motion`; content is fully visible without them.
