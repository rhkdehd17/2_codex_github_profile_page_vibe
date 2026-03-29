(() => {
  const root = document.documentElement;
  const storageKey = "portfolio.lang";
  const supportedLangs = new Set(["ko", "en"]);
  const langButtons = Array.from(document.querySelectorAll("[data-lang-switch]"));
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sectionIds = ["about", "skills", "projects", "contact"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((section) => section instanceof HTMLElement);

  const readSavedLang = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  };

  const saveLang = (lang) => {
    try {
      localStorage.setItem(storageKey, lang);
    } catch {
      // Ignore storage errors in private mode or restricted contexts.
    }
  };

  const setLanguage = (nextLang) => {
    const lang = supportedLangs.has(nextLang) ? nextLang : "ko";
    root.dataset.currentLang = lang;
    root.setAttribute("lang", lang === "ko" ? "ko" : "en");

    langButtons.forEach((button) => {
      const active = button.dataset.langSwitch === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    saveLang(lang);
  };

  const setActiveNavLink = (activeId) => {
    navLinks.forEach((link) => {
      const id = link.getAttribute("href")?.slice(1);
      const isActive = id === activeId;
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const initializeLanguage = () => {
    const initialLang = readSavedLang();
    setLanguage(initialLang && supportedLangs.has(initialLang) ? initialLang : "ko");

    langButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const targetLang = button.dataset.langSwitch ?? "ko";
        setLanguage(targetLang);
      });
    });
  };

  const initializeScrollSpy = () => {
    if (sections.length === 0 || navLinks.length === 0) {
      return;
    }

    const ratios = new Map(sections.map((section) => [section.id, 0]));

    const selectHighestRatio = () => {
      let currentId = sectionIds[0];
      let highestRatio = 0;

      sectionIds.forEach((id) => {
        const ratio = ratios.get(id) ?? 0;

        if (ratio > highestRatio) {
          highestRatio = ratio;
          currentId = id;
        }
      });

      setActiveNavLink(currentId);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(entry.target.id, entry.intersectionRatio);
          });
          selectHighestRatio();
        },
        {
          rootMargin: "-38% 0px -46% 0px",
          threshold: [0, 0.2, 0.4, 0.7, 1],
        },
      );

      sections.forEach((section) => observer.observe(section));
      return;
    }

    const onScroll = () => {
      const middlePoint = window.scrollY + window.innerHeight * 0.38;
      let activeId = sectionIds[0];

      sections.forEach((section) => {
        if (section.offsetTop <= middlePoint) {
          activeId = section.id;
        }
      });

      setActiveNavLink(activeId);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  const initializeYear = () => {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach((node) => {
      node.textContent = year;
    });
  };

  initializeLanguage();
  initializeScrollSpy();
  initializeYear();
})();
