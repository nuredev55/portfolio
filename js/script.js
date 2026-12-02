"use strict";

// Below this width the navigation collapses into the mobile menu (keep in sync with css/style.css).
const MOBILE_NAV_QUERY = window.matchMedia("(max-width: 900px)");

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main > section[id]")];

// Replace Lucide placeholders. If the library did not load, flag it so CSS can show text fallbacks.
function initializeIcons() {
  if (window.lucide) {
    window.lucide.createIcons({ attrs: { "stroke-width": 1.8, "aria-hidden": "true" } });
  } else {
    document.documentElement.classList.add("no-icons");
  }
}

// ---------- Mobile menu ----------
function isMenuOpen() {
  return menuButton.getAttribute("aria-expanded") === "true";
}

function setMenuOpen(open, { restoreFocus = false } = {}) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  menu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  if (open) menu.querySelector(".nav-link")?.focus();
  else if (restoreFocus) menuButton.focus();
}

function initializeMenu() {
  menuButton.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

  // Selecting a link (or the brand) closes the menu; the page then scrolls to the section.
  document.querySelectorAll(".nav-menu a, .nav > .brand").forEach(link => {
    link.addEventListener("click", () => {
      if (isMenuOpen()) setMenuOpen(false);
    });
  });

  // Clicking outside the open menu closes it.
  document.addEventListener("click", event => {
    if (isMenuOpen() && !header.contains(event.target)) setMenuOpen(false);
  });

  document.addEventListener("keydown", event => {
    if (!isMenuOpen()) return;

    if (event.key === "Escape") {
      setMenuOpen(false, { restoreFocus: true });
      return;
    }

    // Keep Tab focus inside the toggle button and the open menu.
    if (event.key === "Tab") {
      const focusable = [menuButton, ...menu.querySelectorAll("a[href]")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Leaving the mobile layout resets the menu state.
  MOBILE_NAV_QUERY.addEventListener("change", event => {
    if (!event.matches && isMenuOpen()) setMenuOpen(false);
  });
}

// ---------- Scroll state and active link ----------
// The active section is the last one whose top has passed the header. Near the bottom of the page the
// final section is forced active, so Contact is highlighted even though it is shorter than the screen.
function getActiveSectionId() {
  const offset = header.offsetHeight + 24;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  if (atBottom) return sections[sections.length - 1].id;

  let activeId = sections[0].id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) activeId = section.id;
  }
  return activeId;
}

function updateScrollUI() {
  header.classList.toggle("scrolled", window.scrollY > 18);
  const activeId = getActiveSectionId();
  navLinks.forEach(link => {
    const isActive = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function initializeScrollState() {
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateScrollUI();
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", updateScrollUI);
  updateScrollUI();
}

// ---------- Reveal on scroll ----------
function initializeReveal() {
  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(item => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  items.forEach(item => observer.observe(item));
}

// ---------- Lab status summary ----------
// Counts come from the lab cards themselves, so changing a card's status updates the summary.
function initializeLabSummary() {
  const counts = { completed: 0, "in-progress": 0, planned: 0 };
  document.querySelectorAll(".lab-group .status").forEach(chip => {
    const key = ["completed", "in-progress", "planned"].find(name => chip.classList.contains(name));
    if (key) counts[key] += 1;
  });
  document.querySelectorAll("[data-count]").forEach(element => {
    element.textContent = counts[element.dataset.count] ?? 0;
  });
}

// ---------- Footer year ----------
function initializeYear() {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
}

// Each feature is isolated so one failure cannot stop the rest of the page from working.
[initializeIcons, initializeMenu, initializeScrollState, initializeReveal, initializeLabSummary, initializeYear]
  .forEach(init => {
    try {
      init();
    } catch (error) {
      console.error(`Portfolio script: ${init.name} failed`, error);
    }
  });
