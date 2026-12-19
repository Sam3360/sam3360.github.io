(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme toggle --------------------------------------------------------- */
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const colorQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const readSaved = () => {
    try {
      const value = localStorage.getItem("theme");
      return value === "light" || value === "dark" ? value : null;
    } catch (error) { return null; }
  };

  const applyTheme = (theme, animate) => {
    if (animate && !reduceMotion) {
      root.classList.add("theme-switching");
      clearTimeout(applyTheme.timer);
      applyTheme.timer = setTimeout(() => root.classList.remove("theme-switching"), 300);
    }
    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0F1113" : "#F1F2EF");
    if (themeButton) {
      const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeButton.setAttribute("aria-label", label);
      themeButton.setAttribute("title", label);
    }
  };

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
      try { localStorage.setItem("theme", next); } catch (error) { /* storage unavailable */ }
    });
  }

  // Until the visitor picks a theme, follow the system setting live.
  const onSystemChange = (event) => {
    if (!readSaved()) applyTheme(event.matches ? "dark" : "light", true);
  };
  if (colorQuery.addEventListener) colorQuery.addEventListener("change", onSystemChange);
  else if (colorQuery.addListener) colorQuery.addListener(onSystemChange);

  /* Mobile menu ---------------------------------------------------------- */
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");

  const setMenu = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
  });

  /* Current section in the nav ------------------------------------------- */
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const match = link.getAttribute("href") === `#${entry.target.id}`;
            if (match) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  /* SecretShield redaction demo ------------------------------------------ */
  const demo = document.getElementById("demo");
  const toggle = document.getElementById("demo-toggle");
  const status = document.getElementById("demo-status");

  if (demo && toggle && status) {
    const count = demo.querySelectorAll(".secret").length;
    let autoTimer;

    const render = (redacted) => {
      demo.classList.toggle("is-redacted", redacted);
      toggle.setAttribute("aria-pressed", String(redacted));
      toggle.textContent = redacted ? "Show original" : "Redact";
      status.textContent = redacted
        ? `${count} secrets redacted`
        : `${count} likely secrets found`;
    };

    toggle.addEventListener("click", () => {
      clearTimeout(autoTimer);
      render(!demo.classList.contains("is-redacted"));
    });

    // Play the redaction once so the page shows what the tool does.
    // With reduced motion, start from the finished state instead.
    if (reduceMotion) {
      render(true);
    } else {
      autoTimer = setTimeout(() => render(true), 1100);
    }
  }

  /* Copy email ----------------------------------------------------------- */
  const copyStatus = document.getElementById("copy-status");
  document.querySelectorAll("[data-copy]").forEach((button) => {
    const original = button.textContent;
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      let ok = false;
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch (error) {
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        field.remove();
      }
      button.textContent = ok ? "Copied" : "Press Ctrl+C to copy";
      button.classList.toggle("is-done", ok);
      if (copyStatus) copyStatus.textContent = ok ? "Email address copied" : "Copy failed";
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove("is-done");
      }, 2000);
    });
  });

  /* Footer year ---------------------------------------------------------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
