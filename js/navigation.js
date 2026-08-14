// js/navigation.js
// Navbar scrolled state, active section highlight, mobile menu, smooth scroll, back-to-top

(function () {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav a");
  const toggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const backToTop = document.getElementById("back-to-top-wrap");
  const sections = document.querySelectorAll("section[id]");

  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", window.scrollY > 600);
    }

    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 140;
      if (window.scrollY >= top) current = section.getAttribute("id");
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      document.body.classList.toggle("nav-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Keyboard: close mobile menu with Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav?.classList.contains("open")) {
      mobileNav.classList.remove("open");
      document.body.classList.remove("nav-open");
    }
  });

  if (backToTop) {
    backToTop.querySelector("a, button")?.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
