# Portfolio Upgrade — Design Document
**Date:** 2026-02-27
**Project:** Futuristic — Landscape Photographer Portfolio

---

## Overview

Six feature additions to the existing single-page photographer portfolio.

---

## Features

### 1. Hero Background Image
- Replace CSS `radial-gradient` background on `.hero` with a full-screen picsum.photos landscape image
- Dark overlay (`rgba(0,0,0,0.45)`) on top to keep text readable
- Grain texture, scroll hint, and all animations remain unchanged

### 2. Gallery Data — Date + Description Fields
- Add `date` and `desc` fields to every entry in the `photos` array in `js/main.js`
- Expand from 10 to 18 photos
- Cards continue showing title + location on hover; date and desc only appear in lightbox

### 3. Lightbox Modal
- Click any gallery card → full-screen modal overlay
- Layout: large image left, info panel right
- Info panel: title (serif), location (with pin icon), date (calendar icon), 1–2 sentence description
- Close: X button, click outside image/panel, or Escape key
- Keyboard accessible (focus trap, aria-modal)
- Smooth fade-in/out animation

### 4. About Me Page (`about.html`)
- Separate HTML file, same design tokens (CSS variables, fonts, nav)
- Sections:
  - Hero: name + "My Story" tagline
  - Origin story: started at 11 years old
  - Mission statement: photograph every country
  - Country progress tracker: "42 / 195 countries"
  - Back to portfolio link
- Links to same `css/style.css` + new `css/about.css` for page-specific styles

### 5. Nav Update
- On `index.html`: change `<a href="#about">About</a>` → `<a href="about.html">About Me</a>`
- On `about.html`: nav links back to `index.html` for Work + Contact

---

## File Changes

| File | Change |
|------|--------|
| `index.html` | Update nav About link, add lightbox modal HTML |
| `css/style.css` | Update `.hero` background, add lightbox CSS |
| `js/main.js` | Expand photos array (18 items + date/desc), add lightbox JS |
| `about.html` | New file — About Me page |
| `css/about.css` | New file — About page specific styles |

---

## Lightbox Structure

```html
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo detail">
  <button class="lightbox__close" aria-label="Close">✕</button>
  <div class="lightbox__inner">
    <div class="lightbox__image-wrap">
      <img class="lightbox__img" src="" alt="" />
    </div>
    <div class="lightbox__info">
      <h2 class="lightbox__title"></h2>
      <p class="lightbox__location"></p>
      <p class="lightbox__date"></p>
      <p class="lightbox__desc"></p>
    </div>
  </div>
</div>
```

---

## Color Palette (unchanged)
- `--bg` #1A1F1B, `--bg-card` #2C3E2D, `--accent` #C4A35A, `--text` #F5EFE0
