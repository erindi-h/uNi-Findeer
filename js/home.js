/* home.js — renders Home sections from KU (js/data.js). Needs jQuery for the search form and js/utils.js (KUUtils). */
(function () {
  "use strict";

  const universities = (window.KU && KU.universities) || [];
  const U = window.KUUtils;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Links are written from this page's folder (the site root), the same way the main menu is. */
  const EXPLORE_PAGE = "Universities/universities.html";
  /* Set to "university.html" once Member 3's details page is merged; until then a featured card links to the official website.
     (explore.js has the same switch: "../university.html".) */
  const DETAILS_PAGE = null;

  /* ---- Field chips ---- */
  function renderChips() {
    const list = document.getElementById("field-chips");
    if (!list) return;
    const fields = [...new Set(universities.flatMap(u => u.programmes.map(p => p.field)))].sort();
    list.innerHTML = fields.map(f =>
      '<li><a href="' + EXPLORE_PAGE + "?field=" + encodeURIComponent(f) + '">' + U.esc(f) + "</a></li>"
    ).join("");
  }

  /* ---- Stats (counted from data, animated with setTimeout) ---- */
  function countUp(el, target) {
    if (reduceMotion || target < 2) { el.textContent = target; return; }
    const steps = 20;
    let step = 0;
    (function tick() {
      step += 1;
      el.textContent = Math.round(target * step / steps);
      if (step < steps) setTimeout(tick, 40);
    })();
  }

  function renderStats() {
    const stats = {
      universities: universities.length,
      programmes: universities.reduce((sum, u) => sum + u.programmes.length, 0),
      cities: new Set(universities.map(u => u.city)).size
    };
    document.querySelectorAll("[data-stat]").forEach(el => countUp(el, stats[el.dataset.stat] || 0));
  }

  /* ---- Featured universities ---- */
  function linkHtml(u) {
    const name = U.esc(u.name);
    if (DETAILS_PAGE) {
      return '<a class="uni-link" href="' + DETAILS_PAGE + "?id=" + encodeURIComponent(u.id) + '">View details<span class="sr-only"> for ' + name + "</span></a>";
    }
    if (u.website) {
      return '<a class="uni-link" href="' + U.esc(u.website) + '" target="_blank" rel="noopener noreferrer">Official website<span class="sr-only"> for ' + name + " (opens in a new tab)</span></a>";
    }
    return '<a class="uni-link" href="' + EXPLORE_PAGE + "?q=" + encodeURIComponent(u.name) + '">Find in Explore<span class="sr-only">: ' + name + "</span></a>";
  }

  function cardHtml(u) {
    const media = u.image
      ? '<img src="' + U.esc(u.image) + '" alt="' + U.esc(u.imageAlt || "") + '" data-name="' + U.esc(u.name) + '" width="500" height="300" loading="lazy">'
      : U.placeholderHtml(u.name);
    const typeLabel = u.type === "private" ? "Private" : "Public";
    return '<li><article class="card uni-card">' +
      '<div class="uni-media">' + media + "</div>" +
      '<div class="uni-body">' +
        '<p class="uni-meta"><span class="badge" data-type="' + U.esc(u.type) + '">' + typeLabel + "</span><span>" + U.esc(u.city) + "</span></p>" +
        "<h3>" + U.esc(u.name) + "</h3>" +
        (u.description ? "<p>" + U.esc(u.description) + "</p>" : "") +
        linkHtml(u) +
      "</div></article></li>";
  }

  function renderFeatured() {
    const list = document.getElementById("featured");
    if (!list) return;
    const featured = universities.filter(u => u.featured).slice(0, 3);
    if (!featured.length) {
      list.outerHTML = '<p class="empty-note">Featured universities will appear here soon. Browse all on the Explore page.</p>';
      return;
    }
    U.fallbackImages(list);          /* a missing or broken photo becomes an initials placeholder */
    list.innerHTML = featured.map(cardHtml).join("");
  }

  renderChips();
  renderStats();
  renderFeatured();

  /* ---- Hero search (validation, then go to Explore) ---- */
  $("#hero-search").on("submit", function (e) {
    e.preventDefault();
    const q = $("#q").val().trim();
    if (q.length < 2) {
      $("#q").attr("aria-invalid", "true");
      $("#q-error").text("Type at least 2 letters.");
      $("#q").trigger("focus");
      return;
    }
    location.href = EXPLORE_PAGE + "?q=" + encodeURIComponent(q);
  });

  $("#q").on("input", function () {
    $(this).removeAttr("aria-invalid");
    $("#q-error").text("");
  });
})();
