// ======= TYPING ANIMATION =======
const roles = ["IT Student 💻", "Web Developer ⚡", "Problem Solver 🧠", "Open-Source Enthusiast 🚀"];
let rIdx = 0, cIdx = 0, deleting = false;
const typingEl = document.getElementById("typingText");

function type() {
  const word = roles[rIdx];
  if (!deleting) {
    typingEl.textContent = word.slice(0, ++cIdx);
    if (cIdx === word.length) {
      deleting = true;
      setTimeout(type, 1600);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, --cIdx);
    if (cIdx === 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 55 : 85);
}
type();

// ======= MOBILE MENU =======
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});

document.querySelectorAll(".mob-link").forEach(a => {
  a.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileMenu.classList.remove("open");
  });
});

// ======= ACTIVE NAV HIGHLIGHT =======
const sections = document.querySelectorAll("section[id]");
const navAs = document.querySelectorAll(".nav-links a");

function setActive() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navAs.forEach(a => a.classList.remove("active"));
      const active = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
      if (active) active.classList.add("active");
    }
  });
}
window.addEventListener("scroll", setActive);

// ======= SCROLL-TO-TOP =======
const stBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  stBtn.classList.toggle("show", window.scrollY > 400);
});
stBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ======= SMOOTH SCROLL =======
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// ======= DARK / LIGHT THEME TOGGLE =======
const themeBtn = document.getElementById("themeBtn");
const themeIcon = document.getElementById("themeIcon");
let dark = true;

themeBtn.addEventListener("click", () => {
  dark = !dark;
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  themeIcon.className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
});

// ======= FADE-IN ON SCROLL =======
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".fade-in").forEach(el => fadeObserver.observe(el));

// ======= ANIMATED PROJECT CARDS =======
const projObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add("visible"), i * 120);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".project-card").forEach(c => projObserver.observe(c));

// ======= SKILL BAR ANIMATION =======
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll(".skill-fill").forEach(bar => {
        bar.style.width = bar.dataset.width + "%";
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".skill-bars").forEach(el => skillObserver.observe(el));

// ======= CONTACT FORM VALIDATION =======
const form = document.getElementById("contactForm");

form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  const checks = [
    { fg: "fgName",    input: "nameInput",    test: v => v.trim().length > 0 },
    { fg: "fgEmail",   input: "emailInput",   test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { fg: "fgSubject", input: "subjectInput", test: v => v.trim().length > 0 },
    { fg: "fgMessage", input: "msgInput",     test: v => v.trim().length > 0 },
  ];

  checks.forEach(({ fg, input, test }) => {
    const val = document.getElementById(input).value;
    const group = document.getElementById(fg);
    if (!test(val)) {
      group.classList.add("has-error");
      valid = false;
    } else {
      group.classList.remove("has-error");
    }
  });

  if (valid) {
    form.reset();
    const succ = document.getElementById("formSuccess");
    succ.classList.add("show");
    setTimeout(() => succ.classList.remove("show"), 4000);
  }
});