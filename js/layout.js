/* layout.js — behaviour shared by every page. Plain JavaScript, no jQuery needed.
   Load order (guide): jQuery -> universities-data.js -> data.js -> utils.js -> layout.js -> page script.

   Phone menu: the header holds a <button class="nav-toggle"> and <nav id="site-nav">.
   Under 768px the CSS hides the nav; this file opens/closes it. */
(function () {
  "use strict";

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));   /* the label stays "Menu"; aria-expanded says open/closed */
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  /* Escape closes the menu and gives focus back to the button */
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  /* Choosing a link closes the menu (matters for same-page links) */
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  /* Growing the window to desktop width resets the menu */
  window.matchMedia("(min-width: 768px)").addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();
