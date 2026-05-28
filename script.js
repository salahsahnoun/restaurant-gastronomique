/* ── Preloader ──────────────────────────────────── */
const preloader = document.getElementById('preloader');
const plBar     = document.getElementById('plBar');

window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => { plBar.style.width = '100%'; });
});

window.addEventListener('load', () => {
  document.querySelector('.hero').classList.add('loaded');
  setTimeout(() => preloader.classList.add('hidden'), 1900);
});

/* ── Scroll Progress ────────────────────────────── */
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const scrolled  = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = ((scrolled / maxScroll) * 100) + '%';
}, { passive: true });

/* ── Custom Cursor ──────────────────────────────── */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mX = 0, mY = 0, rX = 0, rY = 0;

document.addEventListener('mousemove', e => {
  mX = e.clientX; mY = e.clientY;
  cursor.style.left = mX + 'px';
  cursor.style.top  = mY + 'px';
}, { passive: true });

(function rafRing() {
  rX += (mX - rX) * 0.13;
  rY += (mY - rY) * 0.13;
  cursorRing.style.left = rX + 'px';
  cursorRing.style.top  = rY + 'px';
  requestAnimationFrame(rafRing);
})();

document.querySelectorAll('a, button, .menu-card, .galerie-item, .testi-card, .contact-block, input, textarea, select').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('expanded'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('expanded'));
});

/* ── Navigation ─────────────────────────────────── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNav();
}, { passive: true });

function updateActiveNav() {
  const sections = ['about', 'chef', 'menu', 'galerie', 'reservation'];
  const offset   = 120;
  let current    = '';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.scrollY >= el.offsetTop - offset) current = id;
  });

  document.querySelectorAll('.nl').forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', href === current);
  });
}

/* ── Mobile Nav ─────────────────────────────────── */
const hamburger = document.getElementById('navHamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('.nl').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ── Smooth Scroll ──────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 76, behavior: 'smooth' });
  });
});

/* ── Scroll Reveal ──────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Stats Counters ─────────────────────────────── */
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el     = e.target;
    const target = parseInt(el.dataset.target);
    const dur    = 1600;
    const start  = performance.now();

    function tick(now) {
      const p     = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    statObserver.unobserve(el);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => statObserver.observe(el));

/* ── Menu Filter ────────────────────────────────── */
const mfBtns    = document.querySelectorAll('.mf-btn');
const menuCards = document.querySelectorAll('.menu-card');

mfBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    mfBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.dataset.cat;

    menuCards.forEach(card => {
      const match = card.dataset.cat === cat;
      card.style.transition = 'opacity .3s ease, transform .3s ease';

      if (match) {
        card.style.display = 'block';
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px) scale(.97)';
        setTimeout(() => {
          if (card.style.opacity === '0') card.style.display = 'none';
        }, 300);
      }
    });
  });
});

/* ── Galerie Lightbox ───────────────────────────── */
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbCounter = document.getElementById('lbCounter');
const lbClose   = document.getElementById('lbClose');
const lbPrev    = document.getElementById('lbPrev');
const lbNext    = document.getElementById('lbNext');

const galerieItems = Array.from(document.querySelectorAll('.galerie-item'));
let currentIndex   = 0;

function openLightbox(index) {
  currentIndex = index;
  const item   = galerieItems[currentIndex];
  lbImg.src       = item.dataset.src;
  lbImg.alt       = item.querySelector('img').alt;
  lbCaption.textContent = item.dataset.caption || '';
  lbCounter.textContent = `${currentIndex + 1} / ${galerieItems.length}`;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lbImg.src = '';
}

function showPrev() {
  currentIndex = (currentIndex - 1 + galerieItems.length) % galerieItems.length;
  showImage(currentIndex);
}

function showNext() {
  currentIndex = (currentIndex + 1) % galerieItems.length;
  showImage(currentIndex);
}

function showImage(index) {
  const item = galerieItems[index];
  lbImg.style.opacity = '0';
  setTimeout(() => {
    lbImg.src             = item.dataset.src;
    lbImg.alt             = item.querySelector('img').alt;
    lbCaption.textContent = item.dataset.caption || '';
    lbCounter.textContent = `${index + 1} / ${galerieItems.length}`;
    lbImg.style.opacity   = '1';
  }, 200);
  lbImg.style.transition = 'opacity .2s ease';
}

galerieItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', showPrev);
lbNext.addEventListener('click', showNext);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  showPrev();
  if (e.key === 'ArrowRight') showNext();
});

/* ── Réservation Form ───────────────────────────── */
document.getElementById('resaForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const btn  = document.getElementById('resaBtn');
  const orig = btn.innerHTML;

  btn.disabled = true;
  btn.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         style="animation:spin .7s linear infinite">
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
    Envoi en cours...
  `;

  setTimeout(() => {
    btn.classList.add('sent');
    btn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Réservation confirmée !
    `;

    setTimeout(() => {
      btn.disabled = false;
      btn.classList.remove('sent');
      btn.innerHTML = orig;
      this.reset();
    }, 4000);
  }, 1600);
});

/* ── Back to Top ────────────────────────────────── */
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Spin keyframe for form button ─────────────── */
const spinStyle = document.createElement('style');
spinStyle.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(spinStyle);
