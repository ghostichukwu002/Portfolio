// Header state, scroll progress, mobile menu, reveals, active nav,
// showcase tabs, stat counters and the contact form.

const header = document.querySelector('.site-header');
const progress = document.querySelector('.progress');
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
if (toggle && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  }, { passive: true });
}

// Header border and scroll progress
function onScroll() {
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }
  if (header) header.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link for the section in view
if (nav) {
  const links = new Map();
  nav.querySelectorAll('a').forEach((a) => links.set(a.getAttribute('href').slice(1), a));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && links.has(entry.target.id)) {
          links.forEach((a) => a.classList.remove('active'));
          links.get(entry.target.id).classList.add('active');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  ['about', 'showcase', 'creative', 'services', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// Showcase tabs (click and arrow keys)
const tabs = [...document.querySelectorAll('.tab')];
function selectTab(tab) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
  });
  tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    selectTab(next);
  });
});

// Count-up stats, run once when visible
function countUp(el) {
  const target = Number(el.dataset.count);
  if (reduceMotion || !Number.isFinite(target)) return;
  const duration = 1200;
  const start = performance.now();
  el.textContent = '0';
  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
const counters = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        counters.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll('[data-count]').forEach((el) => counters.observe(el));

// Contact form: opens an email draft to the address on the page
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = `Project enquiry: ${data.get('type')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Type: ${data.get('type')}`,
      '',
      data.get('message'),
    ].join('\n');
    window.location.href =
      `mailto:okaforanointing37@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}


// Header name rotation: OKAFOR → ANOINTING → IFEBUCHE
const nameRotator = document.querySelector('[data-name-rotator]');
if (nameRotator && !reduceMotion) {
  const names = ['OKAFOR', 'ANOINTING', 'IFEBUCHE'];
  let nameIndex = 0;
  window.setInterval(() => {
    nameRotator.classList.add('is-changing');
    window.setTimeout(() => {
      nameIndex = (nameIndex + 1) % names.length;
      nameRotator.textContent = names[nameIndex];
      nameRotator.classList.remove('is-changing');
    }, 280);
  }, 3600);
}


// Active portfolio terminal: rotate through developer-session messages.
const terminalLive = document.querySelector('[data-terminal-live]');
if (terminalLive && !reduceMotion) {
  const terminalMessages = ['building ideas into working products','shipping responsive interfaces','connecting frontend to backend APIs','crafting visuals with purpose','exploring game systems and interactions','turning concepts into real experiences'];
  let terminalIndex = 0;
  window.setInterval(() => { terminalIndex = (terminalIndex + 1) % terminalMessages.length; terminalLive.textContent = terminalMessages[terminalIndex]; }, 4800);
}


// Live Nigeria clock in the portfolio header (West Africa Time, UTC+1).
(() => {
  const timeNode = document.getElementById('header-clock-time');
  const dateNode = document.getElementById('header-clock-date');
  if (!timeNode || !dateNode) return;

  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });
  const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  const updatePortfolioClock = () => {
    const now = new Date();
    timeNode.textContent = timeFormatter.format(now);
    dateNode.textContent = dateFormatter.format(now);
    timeNode.dateTime = now.toISOString();
    dateNode.dateTime = now.toISOString();
  };

  updatePortfolioClock();
  window.setInterval(updatePortfolioClock, 1000);
})();

// CHRISTMAS 2026 — subtle, lightweight seasonal snowfall.
(() => {
  const layer = document.getElementById('christmas-snow');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = window.matchMedia('(max-width: 600px)').matches ? 12 : 22;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.style.left = (Math.random() * 100).toFixed(2) + '%';
    flake.style.setProperty('--snow-duration', (12 + Math.random() * 13).toFixed(2) + 's');
    flake.style.setProperty('--snow-delay', (-Math.random() * 24).toFixed(2) + 's');
    flake.style.setProperty('--snow-size', (2 + Math.random() * 3).toFixed(2) + 'px');
    flake.style.setProperty('--snow-drift', (Math.random() * 70 - 35).toFixed(1) + 'px');
    fragment.appendChild(flake);
  }
  layer.appendChild(fragment);
})();
