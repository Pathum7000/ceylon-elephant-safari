// Add only genuine guest reviews: { text: "...", name: "...", country: "..." }
const REVIEWS = [];
const PHONE = "94723050906";
const EMAIL = "ceylonelephantsafariudawalawa@gmail.com";

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.matches("a")) setMenu(false); });

// Missing photos fall back to the earthy background
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => img.remove());
  if (img.complete && !img.naturalWidth) img.remove();
});

const form = document.getElementById("form");
const times = { "Half-Day Morning Safari": "Morning", "Half-Day Afternoon Safari": "Afternoon", "Full-Day Safari": "Full day" };
const fixTime = () => { if (times[form.elements.package.value]) form.elements.time.value = times[form.elements.package.value]; };
form.elements.package.addEventListener("change", fixTime);
document.querySelectorAll("[data-package]").forEach(a => a.addEventListener("click", () => {
  form.elements.package.value = a.dataset.package;
  form.elements.time.value = "";
  fixTime();
}));

const now = new Date();
form.elements.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.getElementById("year").textContent = now.getFullYear();

form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form);
  const rows = [["Name", "name"], ["Country", "country"], ["Guests", "guests"], ["Safari date", "date"],
    ["Package", "package"], ["Preferred time", "time"], ["Hotel / pickup", "pickup"], ["Additional information", "info"]];
  const message = "Hello Ceylon Elephant Safari, I would like to request a booking.\n\n" +
    rows.map(([label, key]) => `${label}: ${String(d.get(key)).trim() || "-"}`).join("\n");
  const status = document.getElementById("status");
  if (e.submitter && e.submitter.value === "email") {
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Safari booking request")}&body=${encodeURIComponent(message)}`;
    status.textContent = "Your email app should open. Press send there to complete your request.";
    return;
  }
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  const win = window.open(url, "_blank");
  if (win) win.opener = null; else location.href = url;
  status.textContent = "WhatsApp is opening. Press send there to complete your request.";
});

if (REVIEWS.length) {
  const list = document.getElementById("reviewList");
  list.replaceChildren(...REVIEWS.map(r => {
    const q = document.createElement("blockquote");
    q.textContent = `${r.text} (${r.name}, ${r.country})`;
    return q;
  }));
}
