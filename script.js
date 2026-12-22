/**
 * CampusTrack Official Landing Page Scripts
 * Vanilla JavaScript — no external dependencies.
 */

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. Sticky header scroll state
  // ---------------------------------------------------------------------------
  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // ---------------------------------------------------------------------------
  // 2. Mobile navigation hamburger menu
  // ---------------------------------------------------------------------------
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");

  const setMenuOpen = (isOpen) => {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    siteNav.classList.toggle("is-open", isOpen);
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    // Close menu when a navigation link or CTA is clicked
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    // Close menu on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Close mobile menu if viewport expands past mobile breakpoint
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Scroll reveal animations (respects prefers-reduced-motion)
  // ---------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // ---------------------------------------------------------------------------
  // 4. Screenshot Lightbox Modal
  // ---------------------------------------------------------------------------
  const screenshots = [
    {
      src: "assets/screenshots/home.png",
      title: "Home Screen",
      alt: "CampusTrack Home Screen showing campus status, overall attendance card, quick actions, and recent activity",
      description: "Your daily snapshot for campus status, attendance overview, and quick actions."
    },
    {
      src: "assets/screenshots/subjects.png",
      title: "Subjects Screen",
      alt: "CampusTrack Subjects Screen displaying today's timetable reference and Add Subject action",
      description: "Organize subjects and keep manually verified subject attendance logs."
    },
    {
      src: "assets/screenshots/analytics.png",
      title: "Analytics Screen",
      alt: "CampusTrack Analytics Screen showing attendance target, subject highlights, campus visits, and monthly trend section",
      description: "See attendance percentages, campus visits, and monthly trends at a glance."
    },
    {
      src: "assets/screenshots/settings.png",
      title: "Settings Screen",
      alt: "CampusTrack Settings Screen showing student profile card, theme appearance selector, campus tracking, and alert toggles",
      description: "Edit your profile, pick Light or Dark mode, and manage alert preferences."
    },
    {
      src: "assets/screenshots/profile.png",
      title: "Student Profile Setup",
      alt: "CampusTrack Student Profile Setup screen with fields for full name, college, course, semester, roll number, and email",
      description: "Quickly save your name, college, course, semester, and optional student details."
    },
    {
      src: "assets/screenshots/campus-setup.png",
      title: "Campus Setup",
      alt: "CampusTrack Campus Setup screen with campus tracking toggle, coordinates fields, current location button, and geofence radius slider",
      description: "Set your campus coordinates and adjust the geofence radius to fit your campus."
    }
  ];

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const triggers = document.querySelectorAll("[data-lightbox-index]");

  let currentIndex = 0;
  let lastTrigger = null;

  const renderSlide = (index) => {
    const total = screenshots.length;
    currentIndex = (index + total) % total;
    const item = screenshots[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.description;
    lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
  };

  const openLightbox = (index, trigger) => {
    if (!lightbox) return;
    lastTrigger = trigger || null;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastTrigger) {
      lastTrigger.focus();
    }
  };

  if (lightbox && triggers.length > 0) {
    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const index = Number(trigger.getAttribute("data-lightbox-index"));
        openLightbox(index, trigger);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => renderSlide(currentIndex - 1));
    lightboxNext.addEventListener("click", () => renderSlide(currentIndex + 1));

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
      if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Accessible FAQ Accordion
  // ---------------------------------------------------------------------------
  const accordionButtons = document.querySelectorAll(".accordion-trigger");

  accordionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const panelId = button.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      if (!panel) return;

      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      panel.classList.toggle("is-open", !isExpanded);
    });
  });

  // Automatically open installation instructions when linked via #install-faq
  const ensureInstallOpen = () => {
    if (window.location.hash === "#install-faq") {
      const installBtn = document.getElementById("faq-btn-install");
      const installPanel = document.getElementById("faq-panel-install");
      if (installBtn && installPanel) {
        installBtn.setAttribute("aria-expanded", "true");
        installPanel.classList.add("is-open");
      }
    }
  };
  window.addEventListener("hashchange", ensureInstallOpen);
  ensureInstallOpen();

  // ---------------------------------------------------------------------------
  // 6. Dynamic Copyright Year
  // ---------------------------------------------------------------------------
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
