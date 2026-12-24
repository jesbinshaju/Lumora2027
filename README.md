# LUMORA 2.0 (2027) — Website Starter

Starter repository for the **LUMORA 2.0** ("Design the Unseen") design hackathon website.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Folder Structure

- **`src/data/eventData.js`** — **Content Team**: Edit dates, Devfolio URL, tracks, timeline, prize pool, FAQs, and organizer contacts in one file (look for `[UPDATE]`).
- **`src/sections/`** — **Frontend Team**:
  - `Hero.jsx` — Poster backdrop, rotating spiral galaxy, `LUMORA 2.0` SVG lockup, Devfolio CTA
  - `About.jsx` — Event overview, eclipse art, and format pillars
  - `Tracks.jsx` — 4 design challenge lanes
  - `Timeline.jsx` — 5-step horizontal timeline
  - `Prizes.jsx` — Prize pool & recognition tiers
  - `FAQ.jsx` — Animated FAQ accordion
- **`src/components/`** — Shared UI (`Navbar`, `Footer`, `LumoraLogo`, `DevfolioButton`, `Reveal`)
- **`public/fonts/`** — **Design Team**: Drop `Ethnocentric-Rg.woff2` and `BrittanySignature.woff2` here and uncomment `@font-face` in `src/index.css`.
- **`public/assets/`** — **Design Team**: Poster artwork (`hero-horizon.jpg`, `galaxy-spiral.jpg`, `eclipse-panel.jpg`) and any future partner logos or event photos.
