/* ======= Packages + Mailto ======= */
const packages = {
p1: { tier: 'Package 1', name: 'Basic Wash & Interior Refresh' },
p2: { tier: 'Package 2', name: 'Wash & Wax' },
p3: { tier: 'Package 3', name: 'Wash + Wax + Engine Bay Detail' },
p4: { tier: 'Package 4', name: 'Full Ceramic Coating Detail' },
};
const BUSINESS_EMAIL = 'dv.details.usa@gmail.com';

function buildMailto({ name, phone, email, packageId, date, time, vehicle, notes }) {
const pkg = packages[packageId] || {};
const subject = encodeURIComponent(`New Booking Request – ${pkg.name || 'Detailing'}`);
const body = encodeURIComponent(
    [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Vehicle: ${vehicle}`,
    `Package: ${pkg.tier || ''} – ${pkg.name || ''}`,
    `Preferred Date: ${date}`,
    `Preferred Time: ${time}`,
    notes ? `Notes: ${notes}` : '',
    ].filter(Boolean).join('\n')
);
return `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
}

/* ======= Mobile Menu ======= */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn && mobileMenu) {
menuBtn.addEventListener('click', () => {
    const open = !mobileMenu.hasAttribute('hidden');
    if (open) {
    mobileMenu.setAttribute('hidden', '');
    menuBtn.setAttribute('aria-expanded', 'false');
    } else {
    mobileMenu.removeAttribute('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    }
});
}

/* ======= Booking Modal ======= */
const modal = document.getElementById('bookingModal');
const openers = [
'openBooking', 'openBooking2', 'openBooking3', 'openBooking4', 'openBooking5', 'openBookingMobile'
].map(id => document.getElementById(id)).filter(Boolean);
const closers = Array.from(document.querySelectorAll('[data-close]'));
const form = document.getElementById('bookingForm');
const sendBtn = document.getElementById('sendRequest');
const packageSelect = document.getElementById('packageSelect');

// Open
openers.forEach(btn => btn.addEventListener('click', () => {
modal.removeAttribute('hidden');
modal.setAttribute('aria-hidden', 'false');
document.body.style.overflow = 'hidden';
}));

// Close
function closeModal() {
modal.setAttribute('hidden', '');
modal.setAttribute('aria-hidden', 'true');
document.body.style.overflow = '';
}
closers.forEach(el => el.addEventListener('click', closeModal));
modal.addEventListener('click', (e) => {
if (e.target.classList.contains('modal__backdrop')) closeModal();
});

// Pre-select package on card button click
document.querySelectorAll('.selectPackage').forEach(btn => {
btn.addEventListener('click', () => {
    const pkgId = btn.getAttribute('data-package');
    packageSelect.value = pkgId;
    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
});
});

// Send booking request via email client
if (sendBtn) {
sendBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const link = buildMailto(data);
    window.location.href = link; // opens default mail client
});
}

/* ======= Footer year ======= */
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();
