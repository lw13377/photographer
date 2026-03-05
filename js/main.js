// =========================================
// GALLERY DATA
// =========================================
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

// =========================================
// INJECT GALLERY CARDS
// =========================================
const galleryInner = document.getElementById('galleryInner');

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

  const label = document.createElement('div');
  label.className = 'gallery__card-label';

  const titleEl = document.createElement('p');
  titleEl.className = 'gallery__card-title';
  titleEl.textContent = photo.title;

  const locationEl = document.createElement('p');
  locationEl.className = 'gallery__card-location';
  locationEl.textContent = photo.location;

  label.appendChild(titleEl);
  label.appendChild(locationEl);
  card.appendChild(img);
  card.appendChild(label);
  galleryInner.appendChild(card);
});

// =========================================
// HORIZONTAL SCROLL — WHEEL
// =========================================
const galleryTrack = document.getElementById('galleryTrack');
const galleryInnerEl = document.getElementById('galleryInner');
let scrollX = 0;

galleryTrack.addEventListener('wheel', (e) => {
  e.preventDefault();
  scrollX += (e.deltaY + e.deltaX) * 1.2;
  clampAndApply();
}, { passive: false });

function getMaxScroll() {
  return galleryInnerEl.scrollWidth - galleryTrack.clientWidth + 96;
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
let hasDragged = false;

galleryTrack.addEventListener('mousedown', (e) => {
  isDragging = true;
  hasDragged = false;
  dragStartX = e.pageX;
  dragStartScroll = scrollX;
  galleryTrack.classList.add('dragging');
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const delta = dragStartX - e.pageX;
  if (Math.abs(delta) > 5) hasDragged = true;
  scrollX = dragStartScroll + delta;
  clampAndApply();
});

window.addEventListener('mouseup', () => {
  isDragging = false;
  galleryTrack.classList.remove('dragging');
});

// =========================================
// HORIZONTAL SCROLL — TOUCH
// =========================================
let touchStartX = 0;
let touchStartScroll = 0;

galleryTrack.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].pageX;
  touchStartScroll = scrollX;
}, { passive: true });

galleryTrack.addEventListener('touchmove', (e) => {
  const delta = touchStartX - e.touches[0].pageX;
  scrollX = touchStartScroll + delta;
  clampAndApply();
}, { passive: true });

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
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// =========================================
// HERO SCROLL FADE — PRESENTATION STYLE
// =========================================
const heroContent = document.querySelector('.hero__content');
const statementLines = document.querySelectorAll('.statement__line');
const statementBorder = document.querySelector('.statement__border');
const heroEls = document.querySelectorAll('.hero__eyebrow, .hero__tagline, .hero__animated-text, .hero__cta');

function handleHeroScroll() {
  const scrollY = window.scrollY;
  const vh = window.innerHeight;
  const fadeStart = vh * 0.05;
  const fadeEnd = vh * 0.55;

  if (scrollY <= fadeStart) {
    // Fully visible
    statementBorder.style.cssText = '';
    statementLines.forEach(line => { line.style.cssText = ''; });
    heroEls.forEach(el => { el.style.cssText = ''; });
    return;
  }

  if (scrollY >= fadeEnd) {
    // Fully gone
    heroContent.style.opacity = '0';
    heroContent.style.pointerEvents = 'none';
    return;
  }

  heroContent.style.opacity = '';
  heroContent.style.pointerEvents = '';

  const rawProgress = (scrollY - fadeStart) / (fadeEnd - fadeStart);
  const progress = Math.min(1, Math.max(0, rawProgress));

  // Each statement line fades out in sequence
  statementLines.forEach((line, i) => {
    const lineStart = i * 0.2;
    const lineEnd = lineStart + 0.4;
    const lineProgress = Math.min(1, Math.max(0, (progress - lineStart) / (lineEnd - lineStart)));

    const opacity = 1 - lineProgress;
    const scale = 1 + lineProgress * 0.15;
    const blur = lineProgress * 8;
    const yShift = -lineProgress * 30;

    line.style.opacity = opacity;
    line.style.transform = `translateY(${yShift}px) scale(${scale})`;
    line.style.filter = `blur(${blur}px)`;
  });

  // Border fades with the last line
  const borderProgress = Math.min(1, Math.max(0, (progress - 0.3) / 0.4));
  statementBorder.style.opacity = 1 - borderProgress;
  statementBorder.style.borderColor = `rgba(196, 163, 90, ${0.18 * (1 - borderProgress)})`;

  // Below-statement hero elements fade out after the lines
  const heroFadeProgress = Math.min(1, Math.max(0, (progress - 0.5) / 0.5));
  heroEls.forEach((el, i) => {
    const elDelay = i * 0.08;
    const elProgress = Math.min(1, Math.max(0, (heroFadeProgress - elDelay) / (1 - elDelay)));
    el.style.opacity = 1 - elProgress;
    el.style.transform = `translateY(${-elProgress * 20}px)`;
    el.style.filter = `blur(${elProgress * 4}px)`;
  });
}

window.addEventListener('scroll', handleHeroScroll, { passive: true });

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

// =========================================
// CONTACT FORM
// =========================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.contact__submit');
  btn.textContent = 'Message Sent!';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.disabled = false;
    e.target.reset();
  }, 3000);
});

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

let lastFocusedCard = null;

function openLightbox(card) {
  lastFocusedCard = card;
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
  if (lastFocusedCard) lastFocusedCard.focus();
}

// Open on card click
galleryInner.addEventListener('click', (e) => {
  if (hasDragged) return;
  const card = e.target.closest('.gallery__card');
  if (card) openLightbox(card);
});

// Open on Enter/Space for keyboard users
galleryInner.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const card = e.target.closest('.gallery__card');
    if (card) { e.preventDefault(); openLightbox(card); }
  }
});

// Close handlers
lightboxClose.addEventListener('click', closeLightbox);
lightboxBack.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (lightbox.hasAttribute('hidden')) return;
  if (e.key === 'Escape') { closeLightbox(); return; }
  if (e.key === 'Tab') {
    e.preventDefault();
    lightboxClose.focus();
  }
});
