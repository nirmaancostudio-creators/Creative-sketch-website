# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Shyahi Arts** — a single-page anime sketch art portfolio showcase. Pure static site: no build tools, no framework, no package manager. Open `index.html` directly in a browser to develop.

## Running the Site

```bash
# Open directly (Windows)
start index.html

# Or serve locally to avoid CORS issues with fonts/assets
npx serve .
# or
python -m http.server 8080
```

No build step, no compilation, no `npm install`.

## Architecture

The site is a single scrolling page divided into 8 sections. The CSS and JS are split by concern across 4 + 4 files:

### CSS load order (in `index.html` `<head>`)
1. `styles/theme.css` — all CSS custom properties for light/dark modes. **Edit color tokens here, nowhere else.**
2. `styles/textures.css` — paper grain, crosshatch SVG dividers, trace-border hover, ruled-line inputs.
3. `styles/animations.css` — keyframe definitions, entrance classes (`.fade-up`, `.fade-in`, `.slide-right`, `.stagger-children`). Also handles `prefers-reduced-motion` overrides.
4. `styles/main.css` — everything else: reset, nav, hero, each section's layout and components.

### JS execution order (bottom of `<body>`)
1. `scripts/theme-toggle.js` — runs immediately (also has an inline `<script>` in `<head>` to prevent flash-of-wrong-theme).
2. `scripts/main.js` — scroll progress bar, nav state, smooth scroll, mobile nav drawer, hero word-by-word headline animation, crosshatch divider observer.
3. `scripts/form.js` — commission form validation + Formspree fetch submission, email signup.
4. `scripts/animations.js` — GSAP + ScrollTrigger (loaded via CDN, `defer`). All GSAP work is here. Gracefully no-ops if GSAP fails to load.

### Animation ownership
- **GSAP owns**: process steps, archive cards, section titles, stat count-ups, testimonials, progress bar, crosshatch lines, parallax.
- **CSS owns**: hover effects (trace borders, tool cards, social icons, nav underlines), theme transitions, button states.
- **IntersectionObserver (main.js) owns**: `.fade-up`, `.fade-in`, `.slide-right`, `.stagger-children` entrance classes — for elements not covered by GSAP.

Do not add CSS transitions to elements GSAP animates (progress bar, process steps, archive cards) — they will fight each other.

### Theme system
`data-theme="light|dark"` is set on `<html>`. All color values are CSS vars from `theme.css`. The inline `<script>` in `<head>` reads `localStorage` and sets the attribute before paint to prevent flash. `theme-toggle.js` handles the button click and `localStorage` persistence.

### SVG artwork
All artwork is inline SVG — no external images. Each sketch uses `stroke="var(--border)"` and `fill="var(--bg-secondary)"` so it adapts to both themes automatically.

### Form backend
Commission form `action` points to `https://formspree.io/f/placeholder`. Replace `placeholder` with a real Formspree form ID. Submission is a `fetch` POST with `Accept: application/json`.

## Key Design Tokens (theme.css)

| Token | Light | Dark |
|---|---|---|
| `--bg-primary` | `#F5F0E8` | `#0D0D0D` |
| `--accent` | `#C23B22` | `#C23B22` |
| `--border` | `#2A2A2A` | `#E0DDD5` |
| `--font-display` | Caveat 700 | — |
| `--font-mono` | JetBrains Mono 400 | — |

## Sections (scroll order)

| ID | Theme | Notes |
|---|---|---|
| `#hero` | always dark (`#0D0D0D`) | 100vh, hardcoded dark regardless of toggle |
| `#archive` | light | masonry grid, `.gallery-card` hover trace |
| `#method` | dark | sticky artwork column, GSAP step reveals |
| `#about` | light | centered 720px max-width |
| `#tools` | dark | horizontal drag-scroll strip |
| `#testimonials` | light | speech-bubble cards |
| `#contact` | dark | Formspree form |
| `#footer` | dark | fourth-wall credit link |
