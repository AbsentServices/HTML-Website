(function () {
  "use strict";

  const nav = document.getElementById("mainNav");
  const collapseEl = document.getElementById("navbarResponsive");

  // Shrink navbar on scroll
  function handleScroll() {
    if (!nav) return;
    if (window.scrollY > 80) {
      nav.classList.add("navbar-shrink");
    } else {
      nav.classList.remove("navbar-shrink");
    }
  }

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Close mobile menu when a nav link is clicked
  if (collapseEl && window.bootstrap) {
    collapseEl.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        const instance = bootstrap.Collapse.getInstance(collapseEl);
        if (instance) {
          instance.hide();
        }
      });
    });
  }

  // Keep the copyright year current on all pages
  document.querySelectorAll(".copyright-year").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Copy-to-clipboard helper for server IPs or invite codes
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(value);
        const originalText = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      } catch (_) {
        // Ignore clipboard permission errors
      }
    });
  });
})();