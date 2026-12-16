/**
 * ==========================================================================
 * Modern Developer Portfolio — Vanilla JavaScript
 * Handles navigation, theme toggle, typing effect, scroll animations,
 * skill progress bars, project filtering, modal previews, & form validation.
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. DOM Element References
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const header = document.getElementById("header");
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("theme-toggle");
  const typedRoleEl = document.getElementById("typed-role");
  const backToTopBtn = document.getElementById("back-to-top");
  const currentYearEl = document.getElementById("current-year");

  /* ------------------------------------------------------------------------
     2. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     3. Dark / Light Theme Toggle (Persisted in localStorage)
     ------------------------------------------------------------------------ */
  const THEME_KEY = "portfolio-theme";
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!navToggle || !navLinksContainer) return;
    navToggle.classList.toggle("active", open);
    navLinksContainer.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }

  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.contains("open");
      setMobileMenu(!isOpen);
    });

    // Close mobile menu when any nav link is clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    // Close mobile menu when clicking outside the header
    document.addEventListener("click", (event) => {
      if (
        navLinksContainer.classList.contains("open") &&
        header &&
        !header.contains(event.target)
      ) {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Smooth Scrolling for Anchor Links
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Navbar Scroll Effects, Active Link Spy & Back-to-Top Visibility
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");

  function handleScroll() {
    const scrollY = window.scrollY;

    // Sticky navbar glass effect
    if (header) {
      header.classList.toggle("scrolled", scrollY > 24);
    }

    // Back-to-top button visibility
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }

    // Active navigation link highlight
    let currentSectionId = "home";
    const offset = 140;
    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${currentSectionId}`;
      link.classList.toggle("active", matches);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     7. Typing Animation for Professional Roles
     ------------------------------------------------------------------------ */
  const roles = [
    "Frontend Developer",
    "Web Developer",
    "MERN Stack Intern",
    "UI/UX Enthusiast",
  ];

  if (typedRoleEl) {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      typedRoleEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = roles[0].length;
      let isDeleting = true;

      const tickTyping = () => {
        const currentRole = roles[roleIndex];
        let delay = isDeleting ? 48 : 92;

        if (isDeleting) {
          charIndex -= 1;
          typedRoleEl.textContent = currentRole.slice(0, charIndex);
          if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 380;
          }
        } else {
          charIndex += 1;
          typedRoleEl.textContent = currentRole.slice(0, charIndex);
          if (charIndex === currentRole.length) {
            isDeleting = true;
            delay = 1750;
          }
        }

        window.setTimeout(tickTyping, delay);
      };

      window.setTimeout(tickTyping, 1600);
    }
  }

  /* ------------------------------------------------------------------------
     8. Scroll Reveal & Animated Skill Progress Bars
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-fill");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetWidth = entry.target.getAttribute("data-progress") || "0";
            entry.target.style.width = `${targetWidth}%`;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    progressBars.forEach((bar) => skillObserver.observe(bar));
  } else {
    revealItems.forEach((item) => item.classList.add("in-view"));
    progressBars.forEach((bar) => {
      bar.style.width = `${bar.getAttribute("data-progress") || "0"}%`;
    });
  }

  /* ------------------------------------------------------------------------
     9. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter") || "all";

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const shouldShow =
          filterValue === "all" || categories.includes(filterValue);

        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) {
          card.classList.add("in-view");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     10. Interactive Project Live Demo Modal
     ------------------------------------------------------------------------ */
  const PROJECT_DETAILS = {
    devpulse: {
      title: "DevPulse Analytics Dashboard",
      category: "Frontend / Web App",
      image: "images/project1.jpg",
      desc: "A responsive dark-mode SaaS dashboard built for engineering teams to monitor sprint velocity, deployment health, and commit metrics with zero external UI frameworks.",
      features: [
        "Glassmorphic KPI cards with real-time filter state updates",
        "Responsive CSS Grid sidebar and multi-panel chart layout",
        "Keyboard-accessible navigation and persisted theme mode",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Canvas UI"],
      github: "https://github.com/aaravsharma-dev/devpulse-dashboard",
    },
    novamart: {
      title: "NovaMart E-Commerce Storefront",
      category: "Full Stack",
      image: "images/project2.jpg",
      desc: "End-to-end tech storefront with category filtering, instant search, interactive slide-out cart drawer, and PHP/MySQL order persistence.",
      features: [
        "Dynamic catalog filtering and real-time cart subtotal calculations",
        "Normalized MySQL schema for products, users, and orders",
        "Clean server-side PHP validation and responsive mobile drawer",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/aaravsharma-dev/novamart-ecommerce",
    },
    taskflow: {
      title: "TaskFlow Pro Kanban Board",
      category: "Full Stack / Web App",
      image: "images/project3.jpg",
      desc: "Collaborative sprint & Kanban board inspired by MERN stack internship workflows, featuring modular task cards, priority tags, and multi-column state management.",
      features: [
        "Multi-column workflow tracking (Backlog, In Progress, Review, Done)",
        "Reusable React.js card components backed by REST API endpoints",
        "Instant priority filtering and assignee avatar indicators",
      ],
      tech: ["React.js", "JavaScript", "Node.js", "MongoDB"],
      github: "https://github.com/aaravsharma-dev/taskflow-pro",
    },
    skycast: {
      title: "SkyCast & CodeBrief Hub",
      category: "Frontend / Web App",
      image: "images/project4.jpg",
      desc: "A developer productivity hub pairing 7-day weather forecasts with a distraction-free Pomodoro timer and quick code snippet bookmarks.",
      features: [
        "Asynchronous weather API integration with graceful fallback states",
        "Interactive Pomodoro focus timer with audio-free visual cues",
        "LocalStorage persistence for developer snippets and checklist items",
      ],
      tech: ["HTML5", "CSS3", "Vanilla JS", "REST API"],
      github: "https://github.com/aaravsharma-dev/skycast-codebrief",
    },
  };

  const modal = document.getElementById("project-modal");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalFeatures = document.getElementById("modal-features");
  const modalTech = document.getElementById("modal-tech");
  const modalGithub = document.getElementById("modal-github");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");

  function openProjectModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!modal || !data) return;

    modalImg.src = data.image;
    modalImg.alt = `${data.title} preview`;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalGithub.href = data.github;

    modalFeatures.innerHTML = "";
    data.features.forEach((feat) => {
      const li = document.createElement("li");
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    modalTech.innerHTML = "";
    data.tech.forEach((item) => {
      const span = document.createElement("span");
      span.textContent = item;
      modalTech.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-demo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project"));
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalDismiss) modalDismiss.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) closeProjectModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     11. Copy Email to Clipboard
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailLink = document.getElementById("contact-email-link");

  if (copyEmailBtn && emailLink) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(emailText);
        copyEmailBtn.textContent = "Copied!";
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);
      } catch {
        copyEmailBtn.textContent = emailText;
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. Contact Form Validation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (val) =>
        val.trim().length >= 2
          ? ""
          : "Please enter your full name (at least 2 characters).",
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (val) => {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return pattern.test(val.trim())
          ? ""
          : "Please enter a valid email address.";
      },
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subject-error"),
      validate: (val) =>
        val.trim().length >= 3
          ? ""
          : "Please enter a subject (at least 3 characters).",
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (val) =>
        val.trim().length >= 10
          ? ""
          : "Please write a message of at least 10 characters.",
    },
  };

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.input || !field.error) return true;
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("is-invalid", Boolean(message));
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;
    field.input.addEventListener("blur", () => validateField(key));
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("is-invalid")) {
        validateField(key);
      }
    });
  });

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const results = Object.keys(fields).map((key) => validateField(key));
      const allValid = results.every(Boolean);

      if (!allValid) {
        formStatus.className = "form-status error";
        formStatus.textContent =
          "Please fix the highlighted fields before submitting.";
        return;
      }

      const senderName = fields.name.input.value.trim();
      formStatus.className = "form-status success";
      formStatus.textContent = `Thanks, ${senderName}! Your message has been validated and prepared successfully.`;
      contactForm.reset();

      Object.keys(fields).forEach((key) => {
        fields[key].input.classList.remove("is-invalid");
        fields[key].error.textContent = "";
      });
    });
  }
});
