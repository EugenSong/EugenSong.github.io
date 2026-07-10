// eugensong.github.io — theme toggle, scroll reveal, mobile nav, email copy

(function () {
  "use strict";

  var root = document.documentElement;

  // ---------- theme toggle ----------
  var themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
    themeToggle.addEventListener("click", function () {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  // ---------- mobile nav ----------
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  function setMenu(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    navMenu.classList.toggle("is-open", open);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("is-open") &&
        !event.target.closest(".site-nav")
      ) {
        setMenu(false);
      }
    });
  }

  // ---------- scroll reveal ----------
  var revealTargets = document.querySelectorAll("[data-reveal]");
  var motionOK = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

  if (motionOK && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px" }
    );
    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // ---------- email copy ----------
  var copyButton = document.getElementById("copy-email");

  if (copyButton && navigator.clipboard) {
    copyButton.addEventListener("click", function () {
      navigator.clipboard.writeText(copyButton.dataset.email).then(function () {
        copyButton.textContent = "copied ✓";
        setTimeout(function () {
          copyButton.textContent = "copy";
        }, 2000);
      });
    });
  } else if (copyButton) {
    copyButton.hidden = true; // clipboard API unavailable — the mailto link still works
  }

  // ---------- footer year ----------
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
