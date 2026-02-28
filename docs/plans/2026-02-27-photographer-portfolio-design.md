# Photographer Portfolio Website — Design Document
**Date:** 2026-02-27
**Project:** Futuristic — Landscape/Nature Photographer Portfolio

---

## Overview

A single-page HTML/CSS/JS photographer portfolio website for a landscape/nature photographer. The design is earthy and organic with a horizontal scroll gallery as the centerpiece feature.

---

## Pages / Sections

Single `index.html` file with four sections:

1. **Hero** — Full-screen landing with photographer name, tagline ("Capturing the Wild"), animated grain/texture overlay, and a scroll/enter CTA.
2. **Horizontal Gallery** — Mouse-wheel and drag-driven horizontal film reel. Placeholder images from `picsum.photos` (landscape aspect ratios). Each image shows title/location on hover.
3. **About** — Split layout: left earthy color block, right bio text. Serif typography.
4. **Contact** — Minimal contact form (name, email, message) + social icon links. UI only, no backend.

---

## Tech Stack

- Plain HTML5 / CSS3 / Vanilla JavaScript
- Google Fonts: `Playfair Display` (headings) + `DM Sans` (body)
- No build tools, no frameworks, no dependencies

---

## Color Palette

| Role       | Color     | Hex       |
|------------|-----------|-----------|
| Background | Near-black forest | `#1A1F1B` |
| Accent     | Warm gold | `#C4A35A` |
| Text       | Warm cream | `#F5EFE0` |
| Cards      | Deep green | `#2C3E2D` |

---

## Typography

- **Headings:** Playfair Display — serif, elegant, natural
- **Body:** DM Sans — clean, modern, readable

---

## Interactions

- Horizontal scroll gallery triggered by mouse wheel + click-drag
- Smooth entrance animations (fade + slide up) on scroll via IntersectionObserver
- Smooth CSS scroll-behavior between sections
- Image hover: scale up + reveal title/location label

---

## File Structure

```
Futuristic/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── docs/
    └── plans/
        └── 2026-02-27-photographer-portfolio-design.md
```

---

## Placeholder Images

Using `https://picsum.photos/seed/{n}/800/500` for landscape placeholders during development. To be replaced with real photos later.
