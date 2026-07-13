document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const headerInner = document.querySelector(".header-inner");
  if (toggle && headerInner) {
    toggle.addEventListener("click", () => {
      headerInner.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (headerInner.classList.contains("open") && !headerInner.contains(e.target)) {
        headerInner.classList.remove("open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") headerInner.classList.remove("open");
    });
  }

  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealSelectors = [
    ".section-head", ".value-card", ".promo-card", ".item-card",
    ".contact-card", ".cta-banner", ".contact-list li"
  ];
  const revealEls = document.querySelectorAll(revealSelectors.join(","));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in-view"));
  } else {
    const groups = new Map();
    revealEls.forEach((el) => {
      el.classList.add("reveal");
      const parent = el.parentElement;
      const index = groups.has(parent) ? groups.get(parent) + 1 : 0;
      groups.set(parent, index);
      el.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 80}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  if (!prefersReducedMotion) {
    const stats = document.querySelectorAll(".hero-stats .stat strong");
    const animateCount = (el) => {
      const text = el.textContent.trim();
      const match = text.match(/^(\d+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1], 10);
      const suffix = match[2];
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (stats.length && "IntersectionObserver" in window) {
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              statsObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      stats.forEach((el) => statsObserver.observe(el));
    }
  }
});
