const form = document.getElementById('bookingForm');
const packageSelect = document.getElementById('package');
const dateInput = document.getElementById('date');

// No past dates (uses the visitor's local date)
const now = new Date();
dateInput.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// Package buttons pre-select the package
document.querySelectorAll('[data-package]').forEach(button =>
  button.addEventListener('click', () => { packageSelect.value = button.dataset.package; }));

// Booking request: WhatsApp or email
form.addEventListener('submit', event => {
  event.preventDefault();
  const d = new FormData(form);
  const message = [
    'Hello Ceylon Elephant Safari! I would like to request a safari booking.', '',
    `Name: ${d.get('name')}`,
    `Date: ${d.get('date')}`,
    `Guests: ${d.get('people')}`,
    `Package: ${d.get('package')}`,
    `Pickup location: ${d.get('pickup') || 'Not provided'}`,
    `Preferred session: ${d.get('time')}`,
    `Additional requests: ${d.get('notes') || 'None'}`, '',
    'Please confirm availability. Thank you!'
  ].join('\n');
  if (event.submitter && event.submitter.value === 'email') {
    location.href = 'mailto:ceylonelephantsafariudawalawa@gmail.com?subject=' +
      encodeURIComponent('Safari booking request') + '&body=' + encodeURIComponent(message);
  } else {
    window.open('https://wa.me/94723050906?text=' + encodeURIComponent(message), '_blank');
  }
});

// Mobile menu
const menu = document.getElementById('menu');
const menuButton = document.querySelector('.menu-btn');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Gallery viewer
const lightbox = document.getElementById('lightbox');
document.querySelectorAll('.gallery img').forEach(img => {
  const show = () => {
    const big = lightbox.querySelector('img');
    big.src = img.src;
    big.alt = img.alt;
    lightbox.showModal();
  };
  img.addEventListener('click', show);
  img.addEventListener('keydown', e => { if (e.key === 'Enter') show(); });
});
lightbox.addEventListener('click', () => lightbox.close());
