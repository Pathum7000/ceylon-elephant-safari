// Ceylon Elephant Safari - interactions
document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "94723050906"; // your number, country code, no +

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Header shrink on scroll
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const closeLb = () => lightbox.classList.remove("open");
  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      lbImg.src = item.dataset.src;
      lbImg.alt = item.dataset.caption || "";
      lbCaption.textContent = item.dataset.caption || "";
      lightbox.classList.add("open");
    });
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-close")) closeLb();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // Booking form: validate, then open WhatsApp with the details filled in
  const form = document.getElementById("booking-form");
  const note = document.getElementById("form-note");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll("[required]").forEach(field => {
      const value = field.value.trim();
      const emailOk = field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const ok = value !== "" && emailOk;
      field.closest(".field").classList.toggle("error", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      note.style.color = "#c0392b";
      note.textContent = "Please complete the required fields with valid information.";
      return;
    }

    const get = id => document.getElementById(id).value.trim();
    const message = [
      "Hello Ceylon Elephant Safari, I would like to book a safari.",
      "",
      "Name: " + get("name"),
      "Email: " + get("email"),
      "Date: " + get("date"),
      "Time: " + get("time"),
      "Guests: " + get("guests"),
      "Country: " + (get("country") || "-"),
      "Message: " + (get("message") || "-")
    ].join("\n");

    note.style.color = "";
    note.textContent = "Opening WhatsApp with your booking request...";
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    form.reset();
  });

  form.querySelectorAll("input, select, textarea").forEach(field => {
    field.addEventListener("input", () => field.closest(".field").classList.remove("error"));
  });
});
