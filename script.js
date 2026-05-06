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
const menuBtn    = document.getElementById('menuBtn');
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

  mobileMenu.querySelectorAll('.mobile__link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('is-open') &&
        !mobileMenu.contains(e.target) &&
        !menuBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

/* ── Scroll-reveal ── */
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
const modal         = document.getElementById('bookingModal');
const packageSelect = document.getElementById('packageSelect');
const fsSuccess     = modal ? modal.querySelector('[data-fs-success]') : null;

const openers = [
  'openBooking', 'openBooking2', 'openBooking3', 'openBooking4', 'openBooking5', 'openBookingMobile'
].map(id => document.getElementById(id)).filter(Boolean);

function openModal() {
  modal.removeAttribute('hidden');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.setAttribute('hidden', '');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

openers.forEach(btn => btn.addEventListener('click', openModal));

document.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', closeModal);
});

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

/* Watch for Formspree success — show toast then auto-close modal after 3s */
if (fsSuccess) {
  const successObserver = new MutationObserver(() => {
    const visible = !fsSuccess.hasAttribute('hidden') &&
                    getComputedStyle(fsSuccess).display !== 'none';
    if (visible) {
      showToast('Booking request sent to D&V Detailing!');
      setTimeout(closeModal, 3500);
    }
  });
  successObserver.observe(fsSuccess, { attributes: true, attributeFilter: ['hidden', 'style'] });
}

/* ── Toast ── */
function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = '✔ ' + msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast--visible'));
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ── Footer year ── */
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();
