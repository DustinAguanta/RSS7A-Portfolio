
/* =========================================
   PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // 1. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );

      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.textContent = "☰";
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.textContent = "☰";
      }
    });
  }

  // 2. DARK / LIGHT MODE
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  } else {
    document.body.classList.remove("light-mode");
  }

  const updateThemeButton = () => {
    if (!themeToggle) return;

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
  };

  updateThemeButton();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");

      const isLight = document.body.classList.contains("light-mode");

      localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
      );

      updateThemeButton();
    });
  }

  // 3. SKILL BARS AND SCROLL REVEAL
  const skillBars = document.querySelectorAll(".bar-fill");
  const revealItems = document.querySelectorAll(".reveal");

  const showElement = (element) => {
    element.classList.add("visible");

    element.querySelectorAll(".bar-fill").forEach((bar) => {
      const level = Number(bar.dataset.level);

      if (Number.isFinite(level)) {
        bar.style.width =
          `${Math.min(100, Math.max(0, level))}%`;
      }
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showElement(entry.target);
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((section) => {
      observer.observe(section);
    });

    skillBars.forEach((bar) => {
      if (!bar.closest(".reveal")) {
        const level = Number(bar.dataset.level);

        if (Number.isFinite(level)) {
          bar.style.width =
            `${Math.min(100, Math.max(0, level))}%`;
        }
      }
    });

  } else {
    revealItems.forEach(showElement);

    skillBars.forEach((bar) => {
      const level = Number(bar.dataset.level);

      if (Number.isFinite(level)) {
        bar.style.width =
          `${Math.min(100, Math.max(0, level))}%`;
      }
    });
  }

  // 4. CERTIFICATE IMAGE LIGHTBOX
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && lightboxImg && lightboxClose) {
    document.querySelectorAll(".cert-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const fullImage = button.dataset.full;

        if (fullImage) {
          lightboxImg.src = fullImage;
          lightbox.hidden = false;
        }
      });
    });

    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.removeAttribute("src");
    };

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  // 5. AUTOMATIC FOOTER YEAR
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
