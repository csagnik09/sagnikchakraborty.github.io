const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");
const reveals = document.querySelectorAll(".reveal");
const contactForm = document.querySelector(".contact-form");

const storedTheme = localStorage.getItem("theme");

if (storedTheme === "dark") {
  body.classList.add("dark-mode");
}

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const nextTheme = body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("theme", nextTheme);
});

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

reveals.forEach((element) => revealObserver.observe(element));

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');

  if (submitButton) {
    submitButton.textContent = "Message Sent";
    submitButton.setAttribute("disabled", "true");
  }
});
