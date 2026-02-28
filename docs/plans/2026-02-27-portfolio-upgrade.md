# Portfolio Upgrade Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a hero background image, lightbox modal with photo details, 18-photo gallery with dates/descriptions, an About Me page, and updated navigation.

**Architecture:** All changes are to the existing plain HTML/CSS/JS files. New files: `about.html` and `css/about.css`. The lightbox is a vanilla JS modal injected into `index.html`. No libraries, no build tools.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript, picsum.photos for placeholder images.

---

### Task 1: Update Hero Background Image

**Files:**
- Modify: `css/style.css` — `.hero` ruleset (currently has `radial-gradient` background)

**Context:** The `.hero` section currently uses a CSS radial-gradient as its background. We're replacing that with a full-screen landscape photo from picsum.photos, layered with a dark overlay so the text remains readable.

**Step 1: Find the current .hero background rule in css/style.css**

Look for this block (approximately line 100-115 in style.css):
```css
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
```

**Step 2: Replace just the `background` property**

Change:
```css
  background: radial-gradient(ellipse at 30% 60%, #2C3E2D 0%, #1A1F1B 65%);
```

To:
```css
  background: linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)),
              url('https://picsum.photos/seed/herolandscape/1920/1080') center/cover no-repeat;
```

**Step 3: Verify**

Open `index.html` in a browser. The hero should show a full-screen landscape photo with a dark overlay, text clearly readable on top.

---

### Task 2: Expand Photos Array with 18 Photos (add date + desc)

**Files:**
- Modify: `js/main.js` — replace the `photos` array (lines 4–15)

**Context:** The existing array has 10 photos with `seed`, `title`, `location`. We're expanding to 18 photos and adding `date` and `desc` fields to each. The card injection loop also needs updating to pass these new fields to card data attributes so the lightbox can read them.

**Step 1: Replace the entire `photos` array**

Find the current array:
```js
const photos = [
  { seed: 'mountain1',  title: 'First Light',       location: 'Dolomites, Italy'      },
  ...
];
```

Replace with:
```js
const photos = [
  {
    seed: 'mountain1',
    title: 'First Light',
    location: 'Dolomites, Italy',
    date: 'June 2019',
    desc: 'Caught just minutes after sunrise on a solo hike above Tre Cime. The alpenglow lasted less than four minutes.'
  },
  {
    seed: 'forest2',
    title: 'Ancient Canopy',
    location: 'Hoh Rainforest, Olympic NP, USA',
    date: 'October 2018',
    desc: 'One of the wettest places in the continental US. The moss here is older than most cities.'
  },
  {
    seed: 'coast3',
    title: 'Tidal Surge',
    location: 'Faroe Islands',
    date: 'March 2021',
    desc: 'Atlantic swells collide with the basalt cliffs of Trælanípa. Shot in near-gale winds from a cliff edge.'
  },
  {
    seed: 'desert4',
    title: 'Red Hour',
    location: 'Wadi Rum, Jordan',
    date: 'November 2020',
    desc: 'The desert floor turns crimson for about twenty minutes at dusk. No filter — the light does all the work.'
  },
  {
    seed: 'lake5',
    title: 'Mirror Lake',
    location: 'Torres del Paine, Patagonia',
    date: 'February 2022',
    desc: 'A rare windless morning on Lago Grey. The reflection held for under an hour before the Patagonian wind returned.'
  },
  {
    seed: 'fog6',
    title: 'Morning Veil',
    location: 'Scottish Highlands',
    date: 'August 2017',
    desc: 'Glen Coe wrapped in low cloud just after dawn. I waited three mornings for this specific light.'
  },
  {
    seed: 'cliff7',
    title: 'Edge of Earth',
    location: 'Cliffs of Moher, Ireland',
    date: 'January 2020',
    desc: 'Winter light on the Atlantic side of Ireland. The cliffs drop 214 metres straight into the sea.'
  },
  {
    seed: 'snow8',
    title: 'Silent Season',
    location: 'Lapland, Finland',
    date: 'December 2021',
    desc: 'Three days above the Arctic Circle, waiting for the sky to clear. Worth every frozen hour.'
  },
  {
    seed: 'canyon9',
    title: 'Carved by Time',
    location: 'Bryce Canyon, Utah, USA',
    date: 'May 2019',
    desc: 'Hoodoos formed over millions of years of frost and erosion. Shot at blue hour when the rock glows violet.'
  },
  {
    seed: 'tide10',
    title: 'Low Tide',
    location: 'Abel Tasman, New Zealand',
    date: 'April 2023',
    desc: 'The tidal flats of the South Island at low water. The turquoise is real — no post-processing.'
  },
  {
    seed: 'volcano11',
    title: 'Living Earth',
    location: 'Landmannalaugar, Iceland',
    date: 'July 2022',
    desc: 'Rhyolite mountains painted in sulphur yellow and rust red. Iceland looks like another planet here.'
  },
  {
    seed: 'jungle12',
    title: 'Deep Green',
    location: 'Daintree Rainforest, Australia',
    date: 'September 2023',
    desc: 'The oldest tropical rainforest on Earth. The light barely touches the floor — everything is filtered through layers of canopy.'
  },
  {
    seed: 'sahara13',
    title: 'Dune Shadow',
    location: 'Erg Chebbi, Morocco',
    date: 'March 2022',
    desc: 'The shadows of the Saharan dunes shift every hour. I returned to the same spot four times to find this angle.'
  },
  {
    seed: 'fjord14',
    title: 'Still Waters',
    location: 'Nærøyfjord, Norway',
    date: 'June 2020',
    desc: 'One of the narrowest fjords in the world, listed as a UNESCO site. The water was glass-calm at 5am.'
  },
  {
    seed: 'rice15',
    title: 'Terraced Light',
    location: 'Banaue, Philippines',
    date: 'January 2023',
    desc: 'Rice terraces carved into the Ifugao mountains over 2,000 years ago. Still farmed by hand today.'
  },
  {
    seed: 'steppe16',
    title: 'Open Sky',
    location: 'Mongolian Steppe',
    date: 'August 2021',
    desc: 'Five days on horseback across the grasslands north of Ulaanbaatar. The horizon goes forever.'
  },
  {
    seed: 'glacier17',
    title: 'Blue Ice',
    location: 'Perito Moreno, Argentina',
    date: 'February 2020',
    desc: 'The glacier advances two metres a day and calves constantly. The blue comes from compressed ice absorbing red light.'
  },
  {
    seed: 'savanna18',
    title: 'Last Light',
    location: 'Serengeti, Tanzania',
    date: 'October 2022',
    desc: 'Sunset over the Serengeti plains during the great migration. The silhouettes were a gift — I just had to wait.'
  },
];
```

**Step 2: Update the card injection loop to store data attributes**

Find the `photos.forEach` loop in `js/main.js`. The current loop creates cards and appends them. Update it so each card stores the lightbox data in `data-*` attributes:

Find:
```js
photos.forEach((photo, i) => {
  const card = document.createElement('div');
  card.className = 'gallery__card';
  card.style.transitionDelay = `${i * 0.06}s`;

  const img = document.createElement('img');
  img.src = `https://picsum.photos/seed/${photo.seed}/800/530`;
  img.alt = `${photo.title} — ${photo.location}`;
  img.loading = 'lazy';
```

Replace with:
```js
photos.forEach((photo, i) => {
  const card = document.createElement('div');
  card.className = 'gallery__card';
  card.style.transitionDelay = `${i * 0.06}s`;
  card.dataset.seed = photo.seed;
  card.dataset.title = photo.title;
  card.dataset.location = photo.location;
  card.dataset.date = photo.date;
  card.dataset.desc = photo.desc;
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `View ${photo.title}`);

  const img = document.createElement('img');
  img.src = `https://picsum.photos/seed/${photo.seed}/800/530`;
  img.alt = `${photo.title} — ${photo.location}`;
  img.loading = 'lazy';
```

**Step 3: Verify**

Open browser console. After the page loads, inspect a `.gallery__card` element — it should have `data-seed`, `data-title`, `data-location`, `data-date`, `data-desc` attributes. 18 cards should now render in the gallery.

---

### Task 3: Add Lightbox HTML to index.html

**Files:**
- Modify: `index.html` — add lightbox modal before `</main>`

**Context:** The lightbox is a hidden modal that the JS will show/hide. It lives in the HTML so it's always in the DOM. It goes right before the closing `</main>` tag.

**Step 1: Add lightbox HTML**

Find `</main>` in index.html and insert this block immediately before it:

```html
  <!-- LIGHTBOX -->
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo detail" hidden>
    <div class="lightbox__backdrop" id="lightboxBackdrop"></div>
    <div class="lightbox__inner">
      <button class="lightbox__close" id="lightboxClose" aria-label="Close photo detail">&#10005;</button>
      <div class="lightbox__image-wrap">
        <img class="lightbox__img" id="lightboxImg" src="" alt="" />
      </div>
      <div class="lightbox__info">
        <h2 class="lightbox__title" id="lightboxTitle"></h2>
        <p class="lightbox__location" id="lightboxLocation"></p>
        <p class="lightbox__date" id="lightboxDate"></p>
        <p class="lightbox__desc" id="lightboxDesc"></p>
      </div>
    </div>
  </div>
```

**Step 2: Verify**

Inspect DOM in browser — `#lightbox` should exist with `hidden` attribute (invisible). No visual change yet.

---

### Task 4: Add Lightbox CSS to css/style.css

**Files:**
- Modify: `css/style.css` — append lightbox styles before the `@media (max-width: 768px)` block

**Context:** The lightbox needs a full-screen backdrop, a centered inner container with image + info panel side-by-side, smooth fade animation, and a close button.

**Step 1: Find the responsive media query in style.css and insert the lightbox CSS just before it**

Insert this block before `/* RESPONSIVE */`:

```css
/* =========================================
   LIGHTBOX
   ========================================= */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s var(--transition);
}

.lightbox:not([hidden]) {
  opacity: 1;
  pointer-events: all;
}

/* Remove display:none from hidden — we handle visibility with opacity */
.lightbox[hidden] {
  display: flex !important;
}

.lightbox__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(10, 12, 10, 0.92);
  backdrop-filter: blur(6px);
}

.lightbox__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto 1fr;
  max-width: 1100px;
  width: 92vw;
  max-height: 88vh;
  background: var(--bg-card);
  overflow: hidden;
}

.lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  background: rgba(26,31,27,0.7);
  border: 1px solid rgba(196,163,90,0.3);
  color: var(--text);
  font-size: 1rem;
  width: 2.2rem;
  height: 2.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition), border-color var(--transition);
}

.lightbox__close:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--bg);
}

.lightbox__image-wrap {
  grid-column: 1;
  grid-row: 1 / -1;
  overflow: hidden;
  max-height: 88vh;
}

.lightbox__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  max-width: none;
}

.lightbox__info {
  grid-column: 2;
  width: 280px;
  padding: 3rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  border-left: 1px solid rgba(196,163,90,0.15);
}

.lightbox__title {
  font-family: var(--font-serif);
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 1.2;
}

.lightbox__location {
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
}

.lightbox__location::before {
  content: '📍 ';
}

.lightbox__date {
  font-size: 0.8rem;
  color: var(--text-muted);
  letter-spacing: 0.05em;
}

.lightbox__date::before {
  content: '🗓  ';
}

.lightbox__desc {
  font-size: 0.95rem;
  color: var(--text-muted);
  line-height: 1.7;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(196,163,90,0.1);
}

/* Lightbox responsive */
@media (max-width: 768px) {
  .lightbox__inner {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
    width: 96vw;
    max-height: 92vh;
    overflow-y: auto;
  }

  .lightbox__image-wrap {
    grid-column: 1;
    grid-row: 1;
    max-height: 50vw;
  }

  .lightbox__info {
    grid-column: 1;
    width: 100%;
    border-left: none;
    border-top: 1px solid rgba(196,163,90,0.15);
    padding: 1.5rem;
  }
}
```

**Step 2: Verify**

Open browser. No visual change yet (lightbox is hidden). No console errors.

---

### Task 5: Add Lightbox JavaScript to js/main.js

**Files:**
- Modify: `js/main.js` — append lightbox logic at the end of the file

**Context:** When a user clicks a gallery card, the lightbox opens, populates its fields from the card's `data-*` attributes, and traps focus. Escape key, backdrop click, and close button all close it.

**Step 1: Append this block to the end of js/main.js**

```js
// =========================================
// LIGHTBOX
// =========================================
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxLoc   = document.getElementById('lightboxLocation');
const lightboxDate  = document.getElementById('lightboxDate');
const lightboxDesc  = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBack  = document.getElementById('lightboxBackdrop');

function openLightbox(card) {
  lightboxImg.src   = `https://picsum.photos/seed/${card.dataset.seed}/1600/1000`;
  lightboxImg.alt   = `${card.dataset.title} — ${card.dataset.location}`;
  lightboxTitle.textContent = card.dataset.title;
  lightboxLoc.textContent   = card.dataset.location;
  lightboxDate.textContent  = card.dataset.date;
  lightboxDesc.textContent  = card.dataset.desc;
  lightbox.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.setAttribute('hidden', '');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

// Open on card click
galleryInner.addEventListener('click', (e) => {
  const card = e.target.closest('.gallery__card');
  if (card) openLightbox(card);
});

// Open on Enter/Space key for keyboard users
galleryInner.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const card = e.target.closest('.gallery__card');
    if (card) { e.preventDefault(); openLightbox(card); }
  }
});

// Close buttons
lightboxClose.addEventListener('click', closeLightbox);
lightboxBack.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) closeLightbox();
});
```

**Step 2: Verify**

Open browser, scroll to gallery, click a photo. Lightbox should open with the large image, title, location, date, and description. Press Escape to close. Click the backdrop to close. Click the X button to close.

---

### Task 6: Update Nav + Add About Me Nav Link

**Files:**
- Modify: `index.html` — update the "About" nav link

**Context:** The nav currently has `<a href="#about">About</a>`. This needs to change to link to `about.html` and say "About Me".

**Step 1: Update the nav link in index.html**

Find:
```html
      <li><a href="#about">About</a></li>
```

Replace with:
```html
      <li><a href="about.html">About Me</a></li>
```

**Step 2: Verify**

Open browser. Nav should show "About Me". Clicking it navigates to about.html (which doesn't exist yet — that's fine for now, it'll 404 until Task 7).

---

### Task 7: Create about.html

**Files:**
- Create: `about.html`

**Context:** A standalone page with the photographer's full story. Same nav, same fonts, same color palette. Linked to `css/style.css` (for shared styles) and `css/about.css` (page-specific layout). Nav links back to `index.html` for Work and Contact.

**Step 1: Create about.html with this content**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About — Elias Cole Photography</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
  <link rel="stylesheet" href="css/about.css" />
</head>
<body>

  <a href="#about-main" class="skip-link">Skip to main content</a>

  <nav class="nav" id="nav" aria-label="Main navigation">
    <a href="index.html" class="nav__logo">EC</a>
    <ul class="nav__links">
      <li><a href="index.html#gallery">Work</a></li>
      <li><a href="about.html" class="nav__link--active">About Me</a></li>
      <li><a href="index.html#contact">Contact</a></li>
    </ul>
  </nav>

  <main id="about-main">

    <!-- ABOUT HERO -->
    <section class="about-hero">
      <div class="about-hero__grain"></div>
      <div class="about-hero__content">
        <p class="about-hero__eyebrow">The Story</p>
        <h1 class="about-hero__title">Elias Cole</h1>
        <p class="about-hero__tagline">195 countries. One lifetime.</p>
      </div>
    </section>

    <!-- ORIGIN STORY -->
    <section class="story" id="story">
      <div class="story__inner">
        <div class="story__text">
          <p class="story__label">The Beginning</p>
          <h2 class="story__title">It started at eleven.</h2>
          <p class="story__body">
            My father handed me a disposable camera on a camping trip in the Blue Ridge Mountains.
            I shot the whole roll in an afternoon — mostly rocks, trees, and one blurry deer.
            When the prints came back a week later, one of them stopped me cold: the light through
            the canopy at golden hour, completely accidental, completely perfect.
          </p>
          <p class="story__body">
            I didn't understand then what I'd caught. I just knew I wanted to catch it again.
            That feeling — of the world handing you a moment you didn't plan for — has driven every
            trip I've taken since.
          </p>
          <p class="story__body">
            Today, I shoot on every continent. I've hiked into active volcanoes, slept on glacier
            ice, and waited three days for clouds to clear over a mountain I'd already climbed twice.
            The camera has changed. The feeling hasn't.
          </p>
        </div>
        <div class="story__image-block">
          <img
            src="https://picsum.photos/seed/photographer-portrait/600/800"
            alt="Elias Cole in the field"
            class="story__portrait"
          />
        </div>
      </div>
    </section>

    <!-- MISSION -->
    <section class="mission">
      <div class="mission__inner">
        <p class="mission__label">The Mission</p>
        <h2 class="mission__title">A photograph<br /><i>from every country.</i></h2>
        <p class="mission__body">
          There are 195 countries in the world. My goal is simple: at least one photograph
          taken on the ground in each of them. Not tourist snapshots — images that show
          the light, the land, and the moment as it actually is.
        </p>
        <p class="mission__body">
          Some countries take years to access. Some require permits, guides, or months of
          waiting for the right season. That's the point. The harder the shot, the more
          it means.
        </p>

        <!-- PROGRESS TRACKER -->
        <div class="progress">
          <div class="progress__header">
            <span class="progress__count">42 <span class="progress__of">/ 195</span></span>
            <span class="progress__label">countries photographed</span>
          </div>
          <div class="progress__bar-wrap" role="progressbar" aria-valuenow="42" aria-valuemin="0" aria-valuemax="195" aria-label="42 of 195 countries photographed">
            <div class="progress__bar" style="width: 21.5%"></div>
          </div>
          <p class="progress__sub">153 countries still to go. The journey continues.</p>
        </div>

        <!-- CONTINENT STAMPS -->
        <div class="continents">
          <div class="continent continent--done">
            <span class="continent__count">12</span>
            <span class="continent__name">Europe</span>
          </div>
          <div class="continent continent--done">
            <span class="continent__count">8</span>
            <span class="continent__name">Asia</span>
          </div>
          <div class="continent continent--done">
            <span class="continent__count">7</span>
            <span class="continent__name">Americas</span>
          </div>
          <div class="continent continent--done">
            <span class="continent__count">6</span>
            <span class="continent__name">Africa</span>
          </div>
          <div class="continent continent--done">
            <span class="continent__count">5</span>
            <span class="continent__name">Oceania</span>
          </div>
          <div class="continent continent--partial">
            <span class="continent__count">4</span>
            <span class="continent__name">Middle East</span>
          </div>
        </div>
      </div>
    </section>

    <!-- BACK TO PORTFOLIO -->
    <section class="back-link-section">
      <a href="index.html" class="back-link">&#8592; View the Portfolio</a>
    </section>

  </main>

  <footer class="footer">
    <p>&copy; 2026 Elias Cole. All rights reserved.</p>
  </footer>

  <script src="js/about.js"></script>
</body>
</html>
```

**Step 2: Verify**

Open `about.html` in browser. Page should load with dark background (from shared style.css). Fonts should load. No console errors.

---

### Task 8: Create css/about.css

**Files:**
- Create: `css/about.css`

**Context:** Page-specific styles for about.html. The shared `css/style.css` provides variables, reset, nav, and footer. This file handles the about-hero, story, mission, progress tracker, and continent stamps.

**Step 1: Create css/about.css with this content**

```css
/* =========================================
   ABOUT HERO
   ========================================= */
.about-hero {
  position: relative;
  height: 60vh;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
              url('https://picsum.photos/seed/abouthero/1920/800') center/cover no-repeat;
}

.about-hero__grain {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  background-size: 200px 200px;
  opacity: 0.3;
  pointer-events: none;
}

.about-hero__content {
  text-align: center;
  z-index: 1;
  padding: 0 2rem;
}

.about-hero__eyebrow {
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

.about-hero__title {
  font-family: var(--font-serif);
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 700;
  line-height: 1;
  margin-bottom: 0.8rem;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeUp 0.9s var(--transition) 0.5s forwards;
}

.about-hero__tagline {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(1rem, 2.5vw, 1.4rem);
  color: var(--text-muted);
  opacity: 0;
  transform: translateY(20px);
  animation: fadeUp 0.8s var(--transition) 0.7s forwards;
}

/* =========================================
   STORY SECTION
   ========================================= */
.story {
  padding: 7rem 3rem;
}

.story__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 5rem;
  align-items: start;
}

.story__label {
  font-size: 0.75rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
}

.story__title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 400;
  margin-bottom: 2rem;
  line-height: 1.2;
}

.story__body {
  color: var(--text-muted);
  font-size: 1.05rem;
  line-height: 1.8;
  margin-bottom: 1.2rem;
  max-width: 60ch;
}

.story__portrait {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 2px;
  filter: grayscale(20%);
}

/* =========================================
   MISSION SECTION
   ========================================= */
.mission {
  background: var(--bg-card);
  padding: 7rem 3rem;
}

.mission__inner {
  max-width: 800px;
  margin: 0 auto;
}

.mission__label {
  font-size: 0.75rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
}

.mission__title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 400;
  line-height: 1.25;
  margin-bottom: 2rem;
}

.mission__title i {
  color: var(--accent);
}

.mission__body {
  color: var(--text-muted);
  font-size: 1.05rem;
  line-height: 1.8;
  margin-bottom: 1.2rem;
  max-width: 60ch;
}

/* =========================================
   PROGRESS TRACKER
   ========================================= */
.progress {
  margin-top: 3rem;
  padding: 2.5rem;
  background: rgba(26,31,27,0.6);
  border: 1px solid rgba(196,163,90,0.15);
}

.progress__header {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: 1rem;
}

.progress__count {
  font-family: var(--font-serif);
  font-size: 3rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.progress__of {
  font-size: 1.5rem;
  color: var(--text-muted);
}

.progress__label {
  font-size: 0.8rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.progress__bar-wrap {
  height: 3px;
  background: rgba(196,163,90,0.15);
  margin-bottom: 0.8rem;
}

.progress__bar {
  height: 100%;
  background: var(--accent);
  transition: width 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.progress__sub {
  font-size: 0.8rem;
  color: var(--text-muted);
}

/* =========================================
   CONTINENT STAMPS
   ========================================= */
.continents {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2.5rem;
}

.continent {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 110px;
  height: 110px;
  border: 1px solid;
  gap: 0.3rem;
}

.continent--done {
  border-color: var(--accent);
  background: rgba(196,163,90,0.08);
}

.continent--partial {
  border-color: rgba(196,163,90,0.3);
}

.continent__count {
  font-family: var(--font-serif);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.continent__name {
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  text-align: center;
}

/* =========================================
   BACK LINK
   ========================================= */
.back-link-section {
  padding: 5rem 3rem;
  text-align: center;
}

.back-link {
  display: inline-block;
  padding: 1rem 3rem;
  border: 1px solid var(--accent);
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  transition: background var(--transition), color var(--transition);
}

.back-link:hover {
  background: var(--accent);
  color: var(--bg);
}

/* =========================================
   NAV ACTIVE STATE
   ========================================= */
.nav__link--active {
  color: var(--text) !important;
}

/* =========================================
   RESPONSIVE
   ========================================= */
@media (max-width: 768px) {
  .story {
    padding: 4rem 1.5rem;
  }

  .story__inner {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .story__portrait {
    aspect-ratio: 4/3;
  }

  .mission {
    padding: 4rem 1.5rem;
  }

  .continents {
    gap: 0.75rem;
  }

  .continent {
    width: 90px;
    height: 90px;
  }

  .back-link-section {
    padding: 3rem 1.5rem;
  }
}
```

**Step 2: Verify**

Open `about.html` in browser. Should see: hero with background image, story section with text + portrait side by side, mission section with progress bar, continent stamps, back link. Responsive on mobile.

---

### Task 9: Create js/about.js (Nav Scroll Behavior)

**Files:**
- Create: `js/about.js`

**Context:** The about page needs the same nav scroll behavior (frosted glass on scroll) as the main page. This is a small file.

**Step 1: Create js/about.js**

```js
// Nav scroll behavior
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });
```

**Step 2: Verify**

Open `about.html`, scroll down. Nav should gain the frosted glass background after passing 60px of scroll.

---

## Summary

| File | Change |
|------|--------|
| `css/style.css` | Update hero background, add lightbox CSS |
| `js/main.js` | Expand photos array to 18 (+ date/desc), update card injection with data attrs, add lightbox JS |
| `index.html` | Update nav About link, add lightbox modal HTML |
| `about.html` | NEW — full About Me page |
| `css/about.css` | NEW — About page styles |
| `js/about.js` | NEW — Nav scroll for about page |
