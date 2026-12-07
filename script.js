// WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = "94723050906";

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Floating WhatsApp link
document.getElementById("whatsappFloat").href =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I would like to know more about your elephant safaris.")}`;

// Prevent booking dates in the past
const dateInput = document.getElementById("date");
const today = new Date().toISOString().split("T")[0];
dateInput.min = today;

// Booking form -> WhatsApp message
const form = document.getElementById("bookingForm");
const formError = document.getElementById("formError");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";

  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const safari = form.safari.value;
  const date = form.date.value;
  const guests = form.guests.value;
  const message = form.message.value.trim();

  if (!name || !phone || !date) {
    formError.textContent = "Please fill in your name, phone number and date.";
    return;
  }

  if (Number(guests) < 1) {
    formError.textContent = "Number of guests must be at least 1.";
    return;
  }

  const lines = [
    "Hello! I would like to book a safari.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Safari: ${safari}`,
    `Date: ${date}`,
    `Guests: ${guests}`,
  ];
  if (message) lines.push(`Message: ${message}`);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});
