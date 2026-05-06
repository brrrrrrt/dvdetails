/* ── Packages + Mailto ── */
const packages = {
  p1: { tier: 'Package 1', name: 'Basic Wash & Interior Refresh',       price: 'Sedan $80–$120 / SUV/Truck $120–$160' },
  p2: { tier: 'Package 2', name: 'Wash & Wax',                          price: 'Sedan $180–$240 / SUV/Truck $220–$280' },
  p3: { tier: 'Package 3', name: 'Wash + Wax + Engine Bay Detail',      price: 'Sedan $300–$360 / SUV/Truck $340–$400' },
  p4: { tier: 'Package 4', name: 'Full Ceramic Coating Detail',         price: '$1,400–$2,400+' },
};
const BUSINESS_EMAIL = 'dv.details.usa@gmail.com';

function buildMailto({ name, phone, email, packageId, date, time, vehicle, notes }) {
  const pkg = packages[packageId] || {};
  const subject = encodeURIComponent(`New Booking Request – ${pkg.name || 'Detailing'} – D&V Detailing`);
  const body = encodeURIComponent(
    [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Vehicle: ${vehicle}`,
      `Package: ${pkg.tier || ''} – ${pkg.name || ''}`,
      `Price Range: ${pkg.price || ''}`,
      `Preferred Date: ${date}`,
      `Preferred Time: ${time}`,
      notes ? `Notes: ${notes}` : '',
      '',
      'Sent via D&V Detailing website booking form',
    ].filter(Boolean).join('\n')
  );
  return `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
}

/* ── Nav scroll effect ── */
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Active nav link on scroll ── */
const navLinks = Array.from(document.querySelectorAll('.nav__links a[href^="#"]'));
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── Mobile menu ── */
const menuBtn  = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

function openMobileMenu() {
  mobileMenu.classList.add('is-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuBtn.classList.add('is-open');
  menuBtn.textContent = '✕';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.classList.remove('is-open');
  menuBtn.textContent = '☰';
}

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.contains('is-open') ? closeMobileMenu() : openMobileMenu();
  });

  // Close when any mobile nav link is clicked
  mobileMenu.querySelectorAll('.mobile__link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('is-open') &&
        !mobileMenu.contains(e.target) &&
        !menuBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

/* ── Scroll-reveal (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Booking Modal ── */
const modal       = document.getElementById('bookingModal');
const packageSelect = document.getElementById('packageSelect');
const form        = document.getElementById('bookingForm');
const formError   = document.getElementById('formError');

const openers = [
  'openBooking', 'openBooking2', 'openBooking3', 'openBooking4', 'openBooking5', 'openBookingMobile'
].map(id => document.getElementById(id)).filter(Boolean);

const closers = Array.from(document.querySelectorAll('[data-close]'));

function openModal() {
  modal.removeAttribute('hidden');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.setAttribute('hidden', '');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (formError) formError.style.display = 'none';
  // Reset field border colors
  if (form) form.querySelectorAll('[required]').forEach(f => (f.style.borderColor = ''));
}

openers.forEach(btn => btn.addEventListener('click', openModal));
closers.forEach(el => el.addEventListener('click', closeModal));

modal.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal__backdrop')) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeModal();
});

/* Pre-select package from card button */
document.querySelectorAll('.selectPackage').forEach(btn => {
  btn.addEventListener('click', () => {
    if (packageSelect) packageSelect.value = btn.getAttribute('data-package');
    openModal();
  });
});

/* Form submit — validates then opens mail client */
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      const empty = !field.value.trim();
      field.style.borderColor = empty ? '#cc1111' : '';
      if (empty) valid = false;
    });

    if (!valid) {
      if (formError) formError.style.display = 'block';
      form.querySelector('[required]:placeholder-shown, [required][value=""]')?.focus();
      return;
    }

    if (formError) formError.style.display = 'none';
    const data = Object.fromEntries(new FormData(form).entries());
    // Open mailto in same window — triggers default mail app addressed to owner
    window.location.href = buildMailto(data);
    // Show toast after brief delay (mail client takes a moment to open)
    setTimeout(showToast, 800);
  });

  // Live-clear field error highlight on input
  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
      if (field.value.trim()) field.style.borderColor = '';
    });
  });
}

/* ── Toast notification ── */
function showToast() {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = '✔ Request sent to D&V Detailing!';
  document.body.appendChild(toast);
  // Trigger animation
  requestAnimationFrame(() => toast.classList.add('toast--visible'));
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ── Footer year ── */
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();
