const WHATSAPP_NUMBER = "918903447832";

    // Keep theme selection between visits and synchronize the browser chrome.
    function setTheme(theme) {
      document.documentElement.dataset.theme = theme;
      const toggle = document.getElementById("theme-toggle");
      if (toggle) {
        const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
        toggle.setAttribute("aria-label", label);
        toggle.setAttribute("title", label);
        toggle.setAttribute("aria-pressed", String(theme === "dark"));
      }
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.content = theme === "light" ? "#F8FAFD" : "#0B1724";
      try {
        localStorage.setItem("keerthi-theme", theme);
      } catch (error) {
        // The current page still works when storage is disabled; only persistence is unavailable.
      }
    }

    // Add a friendly greeting to every WhatsApp call-to-action.
    function setWhatsAppLinks() {
      const greeting = "Hi Keerthi, I saw your portfolio and would love to talk about a project.";
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;
      document.querySelectorAll("[data-whatsapp]").forEach(link => link.href = url);
    }

    function initHeroMarquee() {
      const track = document.querySelector(".marquee-track");
      const group = track && track.querySelector(".marquee-group");
      if (!track || !group) return;

      const duplicate = group.cloneNode(true);
      duplicate.classList.add("marquee-group--clone");
      duplicate.setAttribute("aria-hidden", "true");
      duplicate.querySelectorAll("img").forEach(image => image.alt = "");
      track.appendChild(duplicate);
    }

    // Respect reduced-motion settings and close the mobile menu after choosing a section.
    function initNavigation() {
      const menuButton = document.getElementById("menu-toggle");
      const mobileNav = document.getElementById("mobile-nav");
      const header = document.getElementById("site-header");
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      function closeMenu(returnFocus = false) {
        mobileNav.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        if (returnFocus) menuButton.focus();
      }

      menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        mobileNav.hidden = isOpen;
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      });
      mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMenu()));
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMenu(true);
      });

      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
          const target = document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1)));
          if (!target) return;
          event.preventDefault();
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
          if (target.id) history.replaceState(null, "", `#${target.id}`);
        });
      });

      window.addEventListener("scroll", () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        const sections = ["services", "about", "contact"]
          .map(id => document.getElementById(id))
          .filter(section => section && section.offsetTop <= window.scrollY + 240);
        const activeId = window.scrollY < 120 ? "top" : sections.length ? sections[sections.length - 1].id : "top";
        document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]').forEach(link => {
          if (link.getAttribute("href") === `#${activeId}`) {
            link.setAttribute("aria-current", "page");
            link.classList.add("nav-link--active");
          } else {
            link.removeAttribute("aria-current");
            link.classList.remove("nav-link--active");
          }
        });
      }, { passive: true });
    }

    // Reveal sections as they enter the viewport without hiding content if unsupported.
    function initRevealEffects() {
      document.body.classList.add("has-reveal");
      if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.querySelectorAll(".reveal").forEach(element => element.classList.add("is-revealed"));
        return;
      }
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
      document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
    }

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      const theme = document.documentElement.dataset.theme;
      const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
      themeToggle.addEventListener("click", () => {
        setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
      });
    }
    setWhatsAppLinks();
    initHeroMarquee();
    initNavigation();
    initRevealEffects();
    const currentYear = document.getElementById("current-year");
    if (currentYear) currentYear.textContent = new Date().getFullYear();
