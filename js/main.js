/* ═══════════════════════════════════════════════════
   Mudisi Parts & Spares — main.js
   Vanilla JS. Lightweight. Mobile-first.
═══════════════════════════════════════════════════ */

'use strict';

/* ── Sticky header shrink ───────────────────────── */
const header = document.getElementById('site-header');
function onScroll() {
  header.classList.toggle('shrunk', window.scrollY > 60);
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ── Mobile nav toggle ──────────────────────────── */
const navToggle = document.querySelector('.nav-toggle');
const mobileNav = document.querySelector('.mobile-nav');
navToggle.addEventListener('click', () => {
  const open = navToggle.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  mobileNav.classList.toggle('open', open);
  mobileNav.setAttribute('aria-hidden', !open);
});
mobileNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', true);
  });
});

/* ── Hero entrance ──────────────────────────────── */
function runHeroEntrance() {
  const delays = [0, 300, 500, 700];
  const lines = document.querySelectorAll('#hero .hero-line');
  document.querySelector('.hero-eyebrow')?.classList.add('entered');
  lines.forEach((el, i) => {
    setTimeout(() => el.classList.add('entered'), delays[i] || i * 180);
  });
  setTimeout(() => document.querySelector('.hero-sub')?.classList.add('entered'), 850);
  setTimeout(() => document.querySelector('.hero-actions')?.classList.add('entered'), 1050);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', runHeroEntrance);
} else {
  setTimeout(runHeroEntrance, 100);
}

/* ── Generic scroll reveal ──────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-scroll-reveal]').forEach(el => revealObserver.observe(el));

/* ── Step animations in How It Works ───────────────*/
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.step').forEach(step => {
        revealObserver.observe(step);
      });
      // Animate route line
      const routeLine = document.querySelector('.route-path');
      if (routeLine) {
        setTimeout(() => routeLine.classList.add('drawn'), 300);
        // Start the dot animation
        const anim = document.getElementById('route-anim');
        if (anim) anim.beginElement();
      }
      stepObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const routeWrap = document.querySelector('.route-wrap');
if (routeWrap) stepObserver.observe(routeWrap);

/* ── Number counters ────────────────────────────── */
function animateCount(el, target, prefix, suffix, duration) {
  const start = performance.now();
  const isLarge = target >= 1000;

  function format(n) {
    if (target >= 1000) return prefix + (n >= 1000 ? (n / 1000).toFixed(0) + 'K' : n) + suffix;
    return prefix + Math.round(n) + suffix;
  }

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const numEl = el.querySelector('.stat-num');
      animateCount(numEl, target, prefix, suffix, 1800);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat[data-count]').forEach(el => statObserver.observe(el));

/* ── Parts category cards → pre-fill form ───────── */
document.querySelectorAll('.part-card[data-category]').forEach(card => {
  card.addEventListener('click', () => {
    const category = card.dataset.category;
    // Scroll to form
    document.getElementById('request-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    // After scroll, set category in step 3 select
    setTimeout(() => {
      const sel = document.getElementById('part-category');
      if (sel) {
        for (let opt of sel.options) {
          if (opt.text.toLowerCase().includes(category.toLowerCase().split(' ')[0])) {
            sel.value = opt.value;
            break;
          }
        }
      }
      // If we're not on step 3 yet, navigate there
      // We'll keep the user on step 1 so they still fill vehicle type
    }, 600);
  });
});

/* ── Multi-step form ────────────────────────────── */
const form       = document.getElementById('parts-form');
const steps      = Array.from(form.querySelectorAll('.form-step'));
const prevBtn    = document.getElementById('form-prev');
const nextBtn    = document.getElementById('form-next');
const progressBar = document.getElementById('form-progress-bar');
const stepLabels = Array.from(document.querySelectorAll('[data-step-label]'));
let currentStep  = 1;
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

  // Progress bar
  progressBar.style.width = ((n / totalSteps) * 100) + '%';

  // Step labels
  stepLabels.forEach((lbl, i) => {
    lbl.classList.remove('active', 'done');
    if (i + 1 === n) lbl.classList.add('active');
    else if (i + 1 < n) lbl.classList.add('done');
  });

  // Buttons
  prevBtn.hidden = n === 1;
  if (n === totalSteps) {
    nextBtn.hidden = true;
  } else {
    nextBtn.hidden = false;
    nextBtn.textContent = 'Next →';
  }

  // Scroll form into view on mobile
  document.getElementById('request-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        // Show error
        const err = document.getElementById('vtype-error');
        if (err) err.hidden = false;
      } else {
        const err = document.getElementById('vtype-error');
        if (err) err.hidden = true;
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

nextBtn.addEventListener('click', () => {
  if (!validateStep(currentStep)) return;
  if (currentStep < totalSteps) goToStep(currentStep + 1);
});

prevBtn.addEventListener('click', () => {
  if (currentStep > 1) goToStep(currentStep - 1);
});

/* ── WhatsApp form submission ───────────────────── */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateStep(currentStep)) return;

  const data = new FormData(form);
  const get = (k) => data.get(k) || '';

  const msg = [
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
    `*Urgency:* ${get('urgency')}`,
    get('delivery_location') ? `*Delivery:* ${get('delivery_location')}` : null,
    '',
    `*Name:* ${get('contact_name')}`,
    get('company') ? `*Company:* ${get('company')}` : null,
    `*Phone:* ${get('phone')}`,
    '',
    '📎 _Please attach a photo of the part or its location if possible._',
    '💰 _Minimum order: $100_',
  ].filter(Boolean).join('\n');

  const url = `https://wa.me/263783925536?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});

/* ── Fix: live border color as user types ───────── */
form.querySelectorAll('input, textarea, select').forEach(field => {
  field.addEventListener('input', () => {
    if (field.value.trim()) {
      field.style.borderColor = '';
      field.removeAttribute('aria-invalid');
    }
  });
});

/* ── Route map animation via SVG strokeDashoffset ──*/
function setupRouteLine() {
  const path = document.querySelector('#route-line');
  if (!path) return;

  // Get total length after a small delay to ensure SVG is painted
  setTimeout(() => {
    let length = 300;
    try { length = path.getTotalLength(); } catch(e) {}

    // Start hidden
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    path.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(0.16,1,0.3,1)';

    const mapObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => { path.style.strokeDashoffset = 0; }, 300);
          const anim = document.getElementById('route-anim');
          if (anim) {
            setTimeout(() => { try { anim.beginElement(); } catch(e){} }, 600);
          }
          mapObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    const container = document.querySelector('.route-map-container');
    if (container) mapObs.observe(container);
  }, 200);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupRouteLine);
} else {
  setupRouteLine();
}

/* ── Smooth active nav link on scroll ───────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--white)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObserver.observe(s));
