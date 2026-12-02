/* ============ Navbar: scroll state, mobile menu, active link ============ */
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener(
  "scroll",
  () => nav.classList.toggle("scrolled", window.scrollY > 24),
  { passive: true },
);

menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "✕" : "☰";
});
mobileMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  }),
);

const navLinks = document.querySelectorAll(".nav-link");
const sections = [...document.querySelectorAll("section[id]")];
const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((l) =>
      l.classList.toggle("active", l.getAttribute("href") === "#" + visible.target.id),
    );
  },
  { threshold: [0.25, 0.5], rootMargin: "-20% 0px -50% 0px" },
);
sections.forEach((s) => navObserver.observe(s));

/* ============ Hero typewriter ============ */
const roles = [
  "Frontend Developer",
  "Full-Stack Developer",
  "React Developer",
  "Responsive Web Developer",
];
const typedEl = document.getElementById("typed");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const full = roles[roleIndex % roles.length];
  charIndex = deleting ? charIndex - 1 : charIndex + 1;
  typedEl.textContent = full.slice(0, charIndex);

  let delay = deleting ? 40 : 80;
  if (!deleting && charIndex === full.length) {
    deleting = true;
    delay = 1600;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex++;
    delay = 200;
  }
  setTimeout(type, delay);
}
type();

/* ============ Scroll reveal ============ */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      entry.target.style.transitionDelay = i * 80 + "ms";
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ============ Skill bars ============ */
const barObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const fill = entry.target.querySelector("span");
      fill.style.width = fill.dataset.value + "%";
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.4 },
);
document.querySelectorAll(".bar").forEach((b) => barObserver.observe(b));

/* ============ Contact form ============ */
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formStatus").textContent =
    "Thanks! Your message has been captured.";
  form.reset();
});


