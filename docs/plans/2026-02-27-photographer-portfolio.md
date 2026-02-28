# Photographer Portfolio Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a single-page landscape photographer portfolio with a horizontal scroll gallery, earthy organic aesthetic, and smooth interactions using plain HTML/CSS/JS.

**Architecture:** Single `index.html` entry point with linked `css/style.css` and `js/main.js`. Four sections: Hero, Horizontal Gallery, About, Contact. No build tools, no frameworks, no dependencies beyond Google Fonts.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript, Google Fonts (Playfair Display + DM Sans), picsum.photos for placeholder images.

---

### Task 1: Project File Structure

**Files:**
- Create: `index.html`
- Create: `css/style.css`
- Create: `js/main.js`

**Step 1: Create the folder structure**

```bash
mkdir css js
touch index.html css/style.css js/main.js
```

**Step 2: Scaffold index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Elias Cole — Landscape Photography</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>

  <!-- NAV -->
  <nav class="nav" id="nav">
    <a href="#hero" class="nav__logo">EC</a>
    <ul class="nav__links">
      <li><a href="#gallery">Work</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  <!-- HERO -->
  <section class="hero" id="hero">
    <div class="hero__grain"></div>
    <div class="hero__content">
      <p class="hero__eyebrow">Landscape & Nature</p>
      <h1 class="hero__title">Elias Cole</h1>
      <p class="hero__tagline">Capturing the Wild</p>
      <a href="#gallery" class="hero__cta">View Work</a>
    </div>
    <div class="hero__scroll-hint">
      <span>Scroll</span>
      <div class="hero__scroll-line"></div>
    </div>
  </section>

  <!-- GALLERY -->
  <section class="gallery-section" id="gallery">
    <div class="gallery-section__header">
      <h2 class="gallery-section__title">Selected Work</h2>
      <p class="gallery-section__sub">Drag or scroll to explore</p>
    </div>
    <div class="gallery" id="galleryTrack">
      <div class="gallery__track" id="galleryInner">
        <!-- JS will inject cards -->
      </div>
    </div>
  </section>

  <!-- ABOUT -->
  <section class="about" id="about">
    <div class="about__color-block"></div>
    <div class="about__content">
      <p class="about__label">About</p>
      <h2 class="about__title">Finding stillness<br /><em>in the wilderness</em></h2>
      <p class="about__bio">
        Based between the mountains and the sea, Elias Cole has spent over a decade
        chasing light across remote landscapes. His work explores the tension between
        permanence and transience — the moment a storm breaks, a fog lifts, or golden
        hour ignites a hillside.
      </p>
      <p class="about__bio">
        Available for editorial commissions, fine art prints, and licensing.
      </p>
      <a href="#contact" class="about__cta">Get in Touch</a>
    </div>
  </section>

  <!-- CONTACT -->
  <section class="contact" id="contact">
    <div class="contact__inner">
      <p class="contact__label">Contact</p>
      <h2 class="contact__title">Let's work together</h2>
      <form class="contact__form" id="contactForm">
        <div class="form-group">
          <label for="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your name" required />
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" placeholder="your@email.com" required />
        </div>
        <div class="form-group">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
        </div>
        <button type="submit" class="contact__submit">Send Message</button>
      </form>
      <div class="contact__socials">
        <a href="#" aria-label="Instagram">Instagram</a>
        <a href="#" aria-label="Behance">Behance</a>
        <a href="#" aria-label="LinkedIn">LinkedIn</a>
      </div>
    </div>
  </section>

  <footer class="footer">
    <p>&copy; 2026 Elias Cole. All rights reserved.</p>
  </footer>

  <script src="js/main.js"></script>
</body>
</html>
```

**Step 3: Verify file opens in browser with no errors**

Open `index.html` in a browser. Expect: blank page (no styles yet), no console errors.

---

### Task 2: CSS — Reset, Variables, Base

**Files:**
- Modify: `css/style.css`

**Step 1: Add CSS custom properties and reset**

```css
/* =========================================
   VARIABLES
   ========================================= */
:root {
  --bg:        #1A1F1B;
  --bg-card:   #2C3E2D;
  --accent:    #C4A35A;
  --text:      #F5EFE0;
  --text-muted:#A09880;
  --font-serif:'Playfair Display', Georgia, serif;
  --font-sans: 'DM Sans', system-ui, sans-serif;
  --transition: 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* =========================================
   RESET
   ========================================= */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-weight: 300;
  line-height: 1.7;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
}

ul {
  list-style: none;
}
```

**Step 2: Verify in browser**

Expect: dark background `#1A1F1B`, warm cream text, Google Fonts loaded.

---

### Task 3: CSS — Navigation

**Files:**
- Modify: `css/style.css` (append)

**Step 1: Add nav styles**

```css
/* =========================================
   NAV
   ========================================= */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 3rem;
  transition: background var(--transition), padding var(--transition);
}

.nav.scrolled {
  background: rgba(26, 31, 27, 0.92);
  backdrop-filter: blur(12px);
  padding: 1rem 3rem;
}

.nav__logo {
  font-family: var(--font-serif);
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent);
}

.nav__links {
  display: flex;
  gap: 2.5rem;
}

.nav__links a {
  font-size: 0.85rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color var(--transition);
}

.nav__links a:hover {
  color: var(--text);
}
```

---

### Task 4: CSS — Hero Section

**Files:**
- Modify: `css/style.css` (append)

**Step 1: Add hero styles**

```css
/* =========================================
   HERO
   ========================================= */
.hero {
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(ellipse at 30% 60%, #2C3E2D 0%, #1A1F1B 65%);
}

/* Grain overlay */
.hero__grain {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  background-size: 200px 200px;
  opacity: 0.35;
  pointer-events: none;
}

.hero__content {
  text-align: center;
  z-index: 1;
  padding: 0 2rem;
}

.hero__eyebrow {
  font-size: 0.8rem;
  font-weight: 400;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
  opacity: 0;
  transform: translateY(20px);
  animation: fadeUp 0.8s var(--transition) 0.3s forwards;
}

.hero__title {
  font-family: var(--font-serif);
  font-size: clamp(3.5rem, 10vw, 8rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeUp 0.9s var(--transition) 0.5s forwards;
}

.hero__tagline {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(1.1rem, 3vw, 1.6rem);
  color: var(--text-muted);
  margin-bottom: 2.5rem;
  opacity: 0;
  transform: translateY(20px);
  animation: fadeUp 0.8s var(--transition) 0.7s forwards;
}

.hero__cta {
  display: inline-block;
  padding: 0.8rem 2.5rem;
  border: 1px solid var(--accent);
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  transition: background var(--transition), color var(--transition);
  opacity: 0;
  animation: fadeUp 0.8s var(--transition) 0.9s forwards;
}

.hero__cta:hover {
  background: var(--accent);
  color: var(--bg);
}

/* Scroll hint */
.hero__scroll-hint {
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  opacity: 0;
  animation: fadeUp 0.8s var(--transition) 1.2s forwards;
}

.hero__scroll-hint span {
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.hero__scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, var(--accent), transparent);
  animation: scrollPulse 2s ease-in-out infinite;
}

/* =========================================
   KEYFRAMES
   ========================================= */
@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scrollPulse {
  0%, 100% { opacity: 0.4; transform: scaleY(1); }
  50%       { opacity: 1;   transform: scaleY(1.2); }
}
```

**Step 2: Check in browser**

Expect: full-screen dark hero, "Elias Cole" in large serif, gold accent color, staggered fade-in animations, scroll hint at bottom.

---

### Task 5: CSS — Gallery Section

**Files:**
- Modify: `css/style.css` (append)

**Step 1: Add gallery section styles**

```css
/* =========================================
   GALLERY SECTION
   ========================================= */
.gallery-section {
  padding: 6rem 0 3rem;
}

.gallery-section__header {
  padding: 0 3rem;
  margin-bottom: 2.5rem;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s var(--transition), transform 0.7s var(--transition);
}

.gallery-section__header.visible {
  opacity: 1;
  transform: translateY(0);
}

.gallery-section__title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 400;
  line-height: 1.1;
}

.gallery-section__sub {
  font-size: 0.8rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-top: 0.5rem;
}

/* Horizontal track */
.gallery {
  overflow: hidden;
  cursor: grab;
  padding: 1rem 3rem 3rem;
  user-select: none;
}

.gallery.dragging {
  cursor: grabbing;
}

.gallery__track {
  display: flex;
  gap: 1.5rem;
  width: max-content;
  transition: transform 0.1s linear;
}

/* Gallery cards */
.gallery__card {
  flex-shrink: 0;
  width: 380px;
  height: 260px;
  position: relative;
  overflow: hidden;
  border-radius: 2px;
  opacity: 0;
  transform: translateY(40px);
  transition:
    opacity 0.6s var(--transition),
    transform 0.6s var(--transition);
}

.gallery__card.visible {
  opacity: 1;
  transform: translateY(0);
}

.gallery__card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--transition);
  pointer-events: none;
}

.gallery__card:hover img {
  transform: scale(1.06);
}

/* Card overlay label */
.gallery__card-label {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2rem 1.2rem 1.2rem;
  background: linear-gradient(to top, rgba(26,31,27,0.9) 0%, transparent 100%);
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.gallery__card:hover .gallery__card-label {
  opacity: 1;
  transform: translateY(0);
}

.gallery__card-title {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 400;
}

.gallery__card-location {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  margin-top: 0.2rem;
}
```

---

### Task 6: CSS — About + Contact + Footer

**Files:**
- Modify: `css/style.css` (append)

**Step 1: Add about styles**

```css
/* =========================================
   ABOUT
   ========================================= */
.about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 70vh;
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s var(--transition), transform 0.8s var(--transition);
}

.about.visible {
  opacity: 1;
  transform: translateY(0);
}

.about__color-block {
  background: var(--bg-card);
  position: relative;
  overflow: hidden;
}

.about__color-block::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 70%, rgba(196,163,90,0.15) 0%, transparent 60%);
}

.about__content {
  padding: 6rem 4rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.about__label {
  font-size: 0.75rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1.5rem;
}

.about__title {
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  font-weight: 400;
  line-height: 1.25;
  margin-bottom: 2rem;
}

.about__title em {
  color: var(--accent);
}

.about__bio {
  color: var(--text-muted);
  font-size: 1rem;
  margin-bottom: 1rem;
  max-width: 42ch;
}

.about__cta {
  display: inline-block;
  margin-top: 1.5rem;
  padding: 0.75rem 2rem;
  background: var(--accent);
  color: var(--bg);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  align-self: flex-start;
  transition: opacity var(--transition);
}

.about__cta:hover {
  opacity: 0.85;
}

/* =========================================
   CONTACT
   ========================================= */
.contact {
  padding: 7rem 3rem;
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s var(--transition), transform 0.8s var(--transition);
}

.contact.visible {
  opacity: 1;
  transform: translateY(0);
}

.contact__inner {
  max-width: 640px;
  margin: 0 auto;
}

.contact__label {
  font-size: 0.75rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1.5rem;
}

.contact__title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 400;
  margin-bottom: 3rem;
}

.contact__form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-size: 0.75rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.form-group input,
.form-group textarea {
  background: var(--bg-card);
  border: 1px solid rgba(196,163,90,0.2);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 300;
  padding: 0.9rem 1.1rem;
  outline: none;
  transition: border-color var(--transition);
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--accent);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-muted);
  opacity: 0.5;
}

.contact__submit {
  align-self: flex-start;
  padding: 0.9rem 2.5rem;
  background: var(--accent);
  color: var(--bg);
  border: none;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  cursor: pointer;
  transition: opacity var(--transition);
}

.contact__submit:hover {
  opacity: 0.85;
}

.contact__socials {
  display: flex;
  gap: 2rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(196,163,90,0.15);
}

.contact__socials a {
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color var(--transition);
}

.contact__socials a:hover {
  color: var(--accent);
}

/* =========================================
   FOOTER
   ========================================= */
.footer {
  padding: 2rem 3rem;
  border-top: 1px solid rgba(196,163,90,0.1);
  text-align: center;
}

.footer p {
  font-size: 0.75rem;
  color: var(--text-muted);
  letter-spacing: 0.1em;
}
```

**Step 2: Check in browser**

Expect: About section has split layout (green block left, text right), contact form styled in dark theme, footer visible.

---

### Task 7: JavaScript — Gallery Data + Card Injection

**Files:**
- Modify: `js/main.js`

**Step 1: Add gallery data and inject cards**

```js
// =========================================
// GALLERY DATA
// =========================================
const photos = [
  { seed: 'mountain1',  title: 'First Light',       location: 'Dolomites, Italy'      },
  { seed: 'forest2',   title: 'Ancient Canopy',     location: 'Olympic NP, USA'       },
  { seed: 'coast3',    title: 'Tidal Surge',        location: 'Faroe Islands'         },
  { seed: 'desert4',   title: 'Red Hour',           location: 'Wadi Rum, Jordan'      },
  { seed: 'lake5',     title: 'Mirror Lake',        location: 'Patagonia, Argentina'  },
  { seed: 'fog6',      title: 'Morning Veil',       location: 'Scottish Highlands'    },
  { seed: 'cliff7',    title: 'Edge of Earth',      location: 'Cliffs of Moher, IE'   },
  { seed: 'snow8',     title: 'Silent Season',      location: 'Lapland, Finland'      },
  { seed: 'canyon9',   title: 'Carved by Time',     location: 'Bryce Canyon, USA'     },
  { seed: 'tide10',    title: 'Low Tide',           location: 'New Zealand Coast'     },
];

// =========================================
// INJECT GALLERY CARDS
// =========================================
const galleryInner = document.getElementById('galleryInner');

photos.forEach((photo, i) => {
  const card = document.createElement('div');
  card.className = 'gallery__card';
  card.style.transitionDelay = `${i * 0.06}s`;
  card.innerHTML = `
    <img
      src="https://picsum.photos/seed/${photo.seed}/800/530"
      alt="${photo.title}"
      loading="lazy"
    />
    <div class="gallery__card-label">
      <p class="gallery__card-title">${photo.title}</p>
      <p class="gallery__card-location">${photo.location}</p>
    </div>
  `;
  galleryInner.appendChild(card);
});
```

**Step 2: Check in browser**

Expect: 10 landscape photos rendered in a horizontal row below the "Selected Work" heading.

---

### Task 8: JavaScript — Horizontal Scroll (Wheel + Drag)

**Files:**
- Modify: `js/main.js` (append)

**Step 1: Add wheel-to-horizontal-scroll**

```js
// =========================================
// HORIZONTAL SCROLL — WHEEL
// =========================================
const galleryTrack = document.getElementById('galleryTrack');
const galleryInnerEl = document.getElementById('galleryInner');
let scrollX = 0;

galleryTrack.addEventListener('wheel', (e) => {
  e.preventDefault();
  scrollX += e.deltaY * 1.2;
  clampAndApply();
}, { passive: false });

function getMaxScroll() {
  return galleryInnerEl.scrollWidth - galleryTrack.clientWidth + 96; // account for padding
}

function clampAndApply() {
  scrollX = Math.max(0, Math.min(scrollX, getMaxScroll()));
  galleryInnerEl.style.transform = `translateX(-${scrollX}px)`;
}

// =========================================
// HORIZONTAL SCROLL — DRAG
// =========================================
let isDragging = false;
let dragStartX = 0;
let dragStartScroll = 0;

galleryTrack.addEventListener('mousedown', (e) => {
  isDragging = true;
  dragStartX = e.pageX;
  dragStartScroll = scrollX;
  galleryTrack.classList.add('dragging');
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const delta = dragStartX - e.pageX;
  scrollX = dragStartScroll + delta;
  clampAndApply();
});

window.addEventListener('mouseup', () => {
  isDragging = false;
  galleryTrack.classList.remove('dragging');
});
```

**Step 2: Check in browser**

Expect: scrolling mouse wheel over the gallery scrolls it horizontally. Clicking and dragging also scrolls it. Images stay visible, no overflow visible.

---

### Task 9: JavaScript — Scroll Animations + Nav

**Files:**
- Modify: `js/main.js` (append)

**Step 1: Add IntersectionObserver for scroll reveal**

```js
// =========================================
// SCROLL REVEAL
// =========================================
const revealEls = document.querySelectorAll(
  '.gallery-section__header, .gallery__card, .about, .contact'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// =========================================
// NAV — SCROLL BEHAVIOR
// =========================================
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });
```

**Step 2: Check in browser**

Expect: gallery cards fade+slide up as you scroll into them. Nav gains frosted glass background after scrolling past the hero.

---

### Task 10: Final Polish — Responsive + Verify

**Files:**
- Modify: `css/style.css` (append)

**Step 1: Add responsive breakpoints**

```css
/* =========================================
   RESPONSIVE
   ========================================= */
@media (max-width: 768px) {
  .nav {
    padding: 1.2rem 1.5rem;
  }

  .nav.scrolled {
    padding: 0.8rem 1.5rem;
  }

  .nav__links {
    gap: 1.5rem;
  }

  .gallery {
    padding: 1rem 1.5rem 2rem;
  }

  .gallery__card {
    width: 280px;
    height: 190px;
  }

  .about {
    grid-template-columns: 1fr;
  }

  .about__color-block {
    height: 200px;
  }

  .about__content {
    padding: 3rem 1.5rem;
  }

  .gallery-section__header {
    padding: 0 1.5rem;
  }

  .contact {
    padding: 5rem 1.5rem;
  }
}
```

**Step 2: Final browser check**

- Open on desktop: all four sections visible, horizontal scroll works, animations fire
- Resize to mobile: layout stacks correctly
- No console errors

---

## Summary

| File | Purpose |
|------|---------|
| `index.html` | Full page structure with 4 sections |
| `css/style.css` | All styling — variables, layout, animations, responsive |
| `js/main.js` | Gallery injection, horizontal scroll (wheel + drag), scroll reveal, nav |
