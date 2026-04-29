# SHYAHI_ARTS

> Anime sketch art portfolio showcase — a single-page web design demonstration piece.

Live demo: *(add Netlify URL after deploy)*

---

## What This Is

A fictional anime pencil-sketch artist's portfolio built as a web design skill showcase. Every section demonstrates a specific front-end capability: SVG stroke animations, GSAP ScrollTrigger, dual light/dark theme system, masonry grid layout, accessible forms, and paper-texture CSS.

**Stack:** Vanilla HTML · CSS · JavaScript · GSAP (CDN) · Formspree

No build tools. No framework. No `npm install`.

---

## Running Locally

Open `index.html` directly, or serve locally to avoid font/CORS issues:

```bash
npx serve .
# or
python -m http.server 8080
```

---

## Deploying to Netlify

### Option A — Drag & Drop
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `Shyahi/` folder onto the page
3. Done — Netlify auto-detects `netlify.toml`

### Option B — Connect GitHub
1. Push this repo to GitHub
2. In Netlify: **Add new site → Import an existing project → GitHub**
3. Select the repo — build settings are auto-read from `netlify.toml`:
   - **Publish directory:** `.` (repo root)
   - **Build command:** *(leave empty)*
4. Deploy

---

## Configuration

| File | Purpose |
|---|---|
| `netlify.toml` | Publish dir, cache headers, security headers, SPA redirect |
| `styles/theme.css` | All color tokens — edit here only |
| `index.html` line ~1260 | Formspree form action — replace `/f/placeholder` |

### Formspree Setup
1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form — copy the form ID (e.g. `xpwzabcd`)
3. In `index.html`, replace:
   ```html
   action="https://formspree.io/f/placeholder"
   ```
   with:
   ```html
   action="https://formspree.io/f/xpwzabcd"
   ```

---

## Project Structure

```
├── index.html          Single page, all 8 sections
├── styles/
│   ├── theme.css       CSS custom properties (light/dark)
│   ├── textures.css    Paper grain, crosshatch, trace borders
│   ├── animations.css  Keyframes, entrance classes
│   └── main.css        Layout and components
├── scripts/
│   ├── theme-toggle.js Light/dark switch
│   ├── main.js         Nav, scroll, smooth scroll, mobile drawer
│   ├── animations.js   GSAP ScrollTrigger sequences
│   └── form.js         Form validation + Formspree submission
├── netlify.toml        Netlify config
└── CLAUDE.md           AI assistant context
```

---

*© 2026 Shyahi Arts. Minted in Delhi. — Designed & built by Parth*
