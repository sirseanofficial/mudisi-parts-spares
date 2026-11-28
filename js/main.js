'use strict';

/* ── Years in operation ─────────────────────────── */
(function () {
  const yrs = Math.floor((Date.now() - new Date('1997-12-03')) / (365.25 * 24 * 3600 * 1000));
  document.querySelectorAll('[data-years-op]').forEach(el => {
    el.dataset.target = yrs;
    el.textContent = yrs;
  });
  document.querySelectorAll('.identity-year').forEach(el => el.textContent = yrs);
})();

/* ── Sticky header ──────────────────────────────── */
const header = document.getElementById('site-header');
if (header) {
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile nav ─────────────────────────────────── */
const navToggle = document.querySelector('.nav-toggle');
const mobileNav = document.querySelector('.mobile-nav');
if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const open = navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
    mobileNav.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', true);
      document.body.style.overflow = '';
    });
  });
}

/* ── Hero entrance ──────────────────────────────── */
function runHeroEntrance() {
  const delays = [0, 300, 500, 700];
  document.querySelector('.hero-eyebrow')?.classList.add('entered');
  document.querySelectorAll('.hero-line').forEach((el, i) => {
    setTimeout(() => el.classList.add('entered'), delays[i] ?? i * 180);
  });
  setTimeout(() => document.querySelector('.hero-sub')?.classList.add('entered'), 850);
  setTimeout(() => document.querySelector('.hero-actions')?.classList.add('entered'), 1050);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', runHeroEntrance);
} else {
  setTimeout(runHeroEntrance, 80);
}

/* ── Scroll reveals ─────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

/* ── Number counters ────────────────────────────── */
function animateCount(el, target, duration) {
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = value >= 1000 ? (value / 1000).toFixed(0) + 'K' : value;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.count-num');
      if (numEl) {
        const target = parseInt(numEl.dataset.target, 10);
        // 1997 year: count fast to it
        const duration = target > 1000 ? 1200 : 1800;
        animateCount(numEl, target, duration);
      }
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.number-block').forEach(el => countObserver.observe(el));

/* ── Route line draw ─────────────────────────────── */
function setupRouteLine() {
  const path = document.querySelector('#route-line');
  if (!path) return;

  setTimeout(() => {
    let length = 300;
    try { length = path.getTotalLength(); } catch(e) {}

    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    path.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(0.16,1,0.3,1)';

    const mapObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => { path.style.strokeDashoffset = 0; }, 300);
          mapObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    const container = document.querySelector('.route-map-wrap');
    if (container) mapObs.observe(container);
  }, 200);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupRouteLine);
} else {
  setupRouteLine();
}

/* ── Parts cards → pre-fill form category ───────── */
document.querySelectorAll('[data-category]').forEach(card => {
  card.addEventListener('click', (e) => {
    const category = card.dataset.category;
    // If we're on the request page, pre-fill; otherwise navigate there
    const sel = document.getElementById('part-category');
    if (sel) {
      for (const opt of sel.options) {
        if (opt.text.toLowerCase().includes(category.toLowerCase().split(' ')[0])) {
          sel.value = opt.value;
          break;
        }
      }
      document.getElementById('request-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = 'request.html?cat=' + encodeURIComponent(category);
    }
  });
});

/* Pre-fill from URL param on request.html */
function prefillFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (!cat) return;
  const sel = document.getElementById('part-category');
  if (!sel) return;
  for (const opt of sel.options) {
    if (opt.text.toLowerCase().includes(cat.toLowerCase().split(' ')[0])) {
      sel.value = opt.value;
      break;
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', prefillFromUrl);
} else {
  prefillFromUrl();
}

/* ── Multi-step form ─────────────────────────────── */
const form = document.getElementById('parts-form');
if (form) {
  const steps = Array.from(form.querySelectorAll('.form-step'));
  const progressBar = document.getElementById('form-progress-bar');
  const stepLabels = Array.from(document.querySelectorAll('[data-step-label]'));
  let currentStep = 1;
  const totalSteps = steps.length;

  function goToStep(n) {
    steps.forEach(s => s.classList.remove('active'));
    const target = steps[n - 1];
    target.classList.add('active');

    // Animate in
    target.style.opacity = '0';
    target.style.transform = 'translateX(16px)';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        target.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        target.style.opacity = '1';
        target.style.transform = 'none';
      });
    });

    currentStep = n;

    if (progressBar) {
      progressBar.style.width = ((n / totalSteps) * 100) + '%';
    }

    stepLabels.forEach((lbl, i) => {
      lbl.classList.remove('active', 'done');
      if (i + 1 === n) lbl.classList.add('active');
      else if (i + 1 < n) lbl.classList.add('done');
    });

    document.getElementById('request-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function validateStep(n) {
    const step = steps[n - 1];
    const required = step.querySelectorAll('[required]');
    let valid = true;

    required.forEach(field => {
      field.style.borderColor = '';
      if (field.type === 'radio') {
        const name = field.name;
        const checked = step.querySelector(`input[name="${name}"]:checked`);
        if (!checked) {
          valid = false;
          const err = document.getElementById('vtype-error');
          if (err) err.style.display = 'block';
        } else {
          const err = document.getElementById('vtype-error');
          if (err) err.style.display = 'none';
        }
      } else {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#ff6b6b';
          field.setAttribute('aria-invalid', 'true');
        } else {
          field.removeAttribute('aria-invalid');
        }
      }
    });

    return valid;
  }

  // Wire up Next/Prev buttons by step
  const nextBtns = {
    1: document.getElementById('form-next'),
    2: document.getElementById('form-next-2'),
    3: document.getElementById('form-next-3'),
  };
  const prevBtns = {
    2: document.getElementById('form-prev'),
    3: document.getElementById('form-prev-3'),
    4: document.getElementById('form-prev-4'),
  };

  Object.entries(nextBtns).forEach(([step, btn]) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const s = parseInt(step, 10);
      if (validateStep(s) && s < totalSteps) goToStep(s + 1);
    });
  });

  Object.entries(prevBtns).forEach(([step, btn]) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const s = parseInt(step, 10);
      if (s > 1) goToStep(s - 1);
    });
  });

  /* Live border-color reset */
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('input', () => {
      if (field.value.trim()) {
        field.style.borderColor = '';
        field.removeAttribute('aria-invalid');
      }
    });
  });

  /* WhatsApp submit */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    const data = new FormData(form);
    const get = (k) => data.get(k) || '';

    const lines = [
      '🔧 *PARTS REQUEST — Mudisi Parts & Spares*',
      '',
      `*Vehicle Type:* ${get('vehicle_type')}`,
      `*Make:* ${get('make')}`,
      `*Model:* ${get('model')}`,
      `*Year:* ${get('year')}`,
      get('vin') ? `*VIN/Chassis:* ${get('vin')}` : null,
      '',
      `*Part Category:* ${get('part_category') || 'Not specified'}`,
      `*Part Needed:* ${get('part_description')}`,
      `*Quantity:* ${get('quantity')}`,
      get('urgency') ? `*Urgency:* ${get('urgency')}` : null,
      get('delivery_location') ? `*Delivery:* ${get('delivery_location')}` : null,
      get('notes') ? `*Notes:* ${get('notes')}` : null,
      get('order_type') ? `*Order Type:* ${get('order_type')}` : null,
      '',
      `*Name:* ${get('contact_name')}`,
      get('company') ? `*Company:* ${get('company')}` : null,
      `*Phone:* ${get('phone')}`,
      '',
      '📎 _Attach a photo of the part or its location if you have one._',
      '💰 _Minimum order: $100_',
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/263783925536?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* ── Copyright year ─────────────────────────────── */
document.querySelectorAll('.copy-year').forEach(el => el.textContent = new Date().getFullYear());

/* ── Active nav link by current page ─────────────── */
(function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a:not(.nav-cta), .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href')?.split('?')[0].split('#')[0];
    if (href === path) a.classList.add('active');
  });
})();
