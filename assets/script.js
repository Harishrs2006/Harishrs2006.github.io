const $ = (s) => document.querySelector(s);
const root = document.documentElement;

$("#theme").onclick = () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.theme = next; } catch (e) {}
};

const menu = $("#menu"), burger = $("#burger");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
};
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = () => setMenu(false);

addEventListener("scroll", () => {
  const max = root.scrollHeight - innerHeight;
  $("#progress").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  let current = "";
  document.querySelectorAll("main section").forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight / 3) current = s.id;
  });
  menu.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.hash === "#" + current));
}, { passive: true });

const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}), { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const words = ["full-stack products", "marketplaces", "open source fixes", "web and mobile apps"];
  const out = $("#typed");
  let word = 0, len = words[0].length, step = -1;
  (function type() {
    len += step;
    out.textContent = words[word].slice(0, len);
    let wait = step > 0 ? 90 : 45;
    if (len === words[word].length) { step = -1; wait = 1600; }
    if (len === 0) { step = 1; word = (word + 1) % words.length; }
    setTimeout(type, wait);
  })();
}
