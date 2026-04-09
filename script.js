const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const siteNav = document.getElementById("siteNav");
const sections = document.querySelectorAll(".section, .hero-copy, .hero-card");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

const syncNavState = () => {
  if (!siteNav) {
    return;
  }

  siteNav.classList.toggle("scrolled", window.scrollY > 24);
};

syncNavState();
window.addEventListener("scroll", syncNavState);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

sections.forEach((section) => {
  section.classList.add("reveal");
  observer.observe(section);
});
