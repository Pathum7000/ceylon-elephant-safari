// WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = "94723050906";

// Mobile menu toggle (matches .site-header.open in styles.css)
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
if (menuToggle && header) {
  menuToggle.addEventListener("click", () => header.classList.toggle("open"));
}

// Close mobile menu after clicking a link
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    if (header) header.classList.remove("open");
  });
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Booking form -> opens WhatsApp with the details filled in
const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const tour = document.getElementById("tour").value;
    const guests = document.getElementById("guests").value;

    const message =
      `Hello, I would like to book a safari.\n` +
      `Name: ${name}\n` +
      `Date: ${date}\n` +
      `Tour: ${tour}\n` +
      `Guests: ${guests}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  });
}
