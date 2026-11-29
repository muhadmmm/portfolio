"use strict";
const webFonts = document.getElementById("web-fonts");
if (webFonts) webFonts.media = "all";
const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
function closeMenu() {
  if (!menuButton || !nav) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Menu: open navigation");
  nav.classList.remove("is-open");
}
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(opening));
    menuButton.setAttribute("aria-label", opening ? "Menu: close navigation" : "Menu: open navigation");
    nav.classList.toggle("is-open", opening);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { closeMenu(); menuButton.focus(); }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}
const year = document.getElementById("currentYear");
if (year) year.textContent = String(new Date().getFullYear());
