"use strict";

function initializeLucideIcons() {
  if (!window.lucide) return;
  window.lucide.createIcons({
    attrs: {
      "stroke-width": 1.8,
      "aria-hidden": "true"
    }
  });
}

initializeLucideIcons();

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");

function closeMenu() {
  const wasOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  menu.classList.remove("open");
  document.body.classList.remove("menu-open");
  if (wasOpen && window.innerWidth <= 930) menuButton.focus();
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  menu.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
  if (!isOpen) menu.querySelector(".nav-link")?.focus();
});

menu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.querySelector(".nav > .brand").addEventListener("click", closeMenu);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    return;
  }

  if (event.key !== "Tab" || menuButton.getAttribute("aria-expanded") !== "true") return;
  const menuItems = [...menu.querySelectorAll('a[href], button:not([disabled])')];
  const firstItem = menuItems[0];
  const lastItem = menuItems[menuItems.length - 1];
  if (event.shiftKey && document.activeElement === firstItem) {
    event.preventDefault();
    lastItem.focus();
  } else if (!event.shiftKey && document.activeElement === lastItem) {
    event.preventDefault();
    firstItem.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 930) closeMenu();
});

function updateScrollUI() {
  header.classList.toggle("scrolled", window.scrollY > 18);
  const activeSection = [...document.querySelectorAll("main > section[id]")]
    .filter(section => section.getBoundingClientRect().top <= header.offsetHeight + 20)
    .pop();
  if (activeSection) {
    document.querySelectorAll("[data-nav-section]").forEach(link => {
      const sections = link.dataset.navSection.split(" ");
      const isActive = sections.includes(activeSection.id);
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
}

document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const status = document.querySelector("#contact-form-status");

  if (!name || !email || !message) {
    status.textContent = "Please complete all fields before continuing.";
    return;
  }

  const subject = `Portfolio message from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:nuredink765@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Opening your email app. Review the message and press Send to deliver it.";
  window.location.href = mailto;
});