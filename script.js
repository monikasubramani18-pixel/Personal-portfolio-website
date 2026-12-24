// Add your profile URLs here (no trailing slash)
const GITHUB = "";   // e.g. "https://github.com/your-username"
const LINKEDIN = "";

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// Profile and repository links (hidden until URLs are added)
function link(el, url) { url ? el.href = url : el.hidden = true; }
link($("#gh"), GITHUB);
link($("#li"), LINKEDIN);
$$("[data-repo]").forEach(a => {
  link(a, GITHUB && `${GITHUB}/${a.dataset.repo}`);
  if (a.hidden) a.style.display = "none";
});

// Mobile menu
const nav = $("#nav"), menu = $("#menu");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => setMenu(!nav.classList.contains("open"));
$$("nav a").forEach(a => a.onclick = () => setMenu(false));

// Dark mode
$("#theme").onclick = e => {
  const dark = document.body.classList.toggle("dark");
  e.target.textContent = dark ? "Light mode" : "Dark mode";
};

// Typing effect
const words = ["full-stack apps", "real-time tools", "voice-controlled games"];
let w = 0, c = 0, step = 1;
function type() {
  const word = words[w];
  c += step;
  $("#typed").textContent = word.slice(0, c) || "\u00a0";
  let wait = step > 0 ? 90 : 45;
  if (c === word.length) { step = -1; wait = 1500; }
  else if (c === 0) { step = 1; w = (w + 1) % words.length; }
  setTimeout(type, wait);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) type();

// Project filter
const filters = $$("[data-filter]");
filters.forEach(btn => btn.onclick = () => {
  filters.forEach(b => b.setAttribute("aria-pressed", b === btn));
  const f = btn.dataset.filter;
  $$("article").forEach(card => card.hidden = f !== "all" && !card.dataset.tags.split(" ").includes(f));
});

// Contact form opens the visitor's email app
$("#form").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = "mailto:monikasubramani18@gmail.com?subject=" +
    encodeURIComponent("Portfolio message from " + d.get("name")) +
    "&body=" + encodeURIComponent(d.get("message"));
};
