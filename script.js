// ==========================================================
//  Shehriyar Shahid — Portfolio Script
// ==========================================================

// ---------- Sticky header shadow ----------
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  const icon = menuBtn.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    const icon = menuBtn.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// ---------- Typing effect ----------
const roles = [
  "modern websites.",
  "responsive layouts.",
  "interactive UIs.",
  "clean web experiences."
];
const typedEl = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const word = roles[roleIndex];
  typedEl.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(typeEffect, 75);
  } else if (!deleting && charIndex === word.length) {
    deleting = true;
    setTimeout(typeEffect, 1600); // pause before deleting
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 40);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 350);
  }
}
typeEffect();

// ---------- Scroll reveal + skill bars + counters ----------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");

    // Animate skill bar inside this element
    const fill = entry.target.querySelector(".skill-fill");
    if (fill) fill.style.width = fill.dataset.width + "%";

    // Animate counters inside this element
    entry.target.querySelectorAll(".count").forEach(counter => {
      const target = +counter.dataset.target;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 50));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = current;
        }
      }, 30);
    });

    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ---------- Active nav link on scroll ----------
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const pos = window.scrollY + 140;
  sections.forEach(section => {
    if (pos >= section.offsetTop && pos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + section.id);
      });
    }
  });
});

// ---------- Back to top ----------
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 500);
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ---------- Contact form -> WhatsApp ----------
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const text = `Hello Shehriyar!%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(message)}`;
  window.open(`https://wa.me/923247650227?text=${text}`, "_blank");
});

// ---------- Auto year ----------
document.getElementById("year").textContent = new Date().getFullYear();