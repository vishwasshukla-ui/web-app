// === HEADER SCROLL EFFECT ===
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// === FADE-IN ON SCROLL ===
const fadeElements = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

fadeElements.forEach((el) => fadeObserver.observe(el));

// === INPUT PLACEHOLDER ANIMATION ===
const input = document.querySelector(".hero-content input");
input.addEventListener("focus", () => {
  input.placeholder = "Type your favorite food...";
});

input.addEventListener("blur", () => {
  input.placeholder = "Search for restaurant, cuisine or a dish";
});

// === SMALL INPUT BORDER EFFECT ===
input.addEventListener("input", () => {
  input.style.border = input.value
    ? "2px solid #ff2e2e"
    : "2px solid transparent";
});
