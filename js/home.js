/* home.js — renders Home sections from KU (js/data.js). Needs jQuery for the search form. */
(function () {
  "use strict";

  const universities = (window.KU && KU.universities) || [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---- Field chips ---- */
  function renderChips() {
    const list = document.getElementById("field-chips");
    if (!list) return;
    const fields = [...new Set(universities.flatMap(u => u.programmes.map(p => p.field)))].sort();
    list.innerHTML = fields.map(f =>
      '<li><a href="universities.html?field=' + encodeURIComponent(f) + '">' + esc(f) + "</a></li>"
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
  function cardHtml(u) {
    const initials = u.name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2)
      .map(w => w[0]).join("").toUpperCase();
    const media = u.image
      ? '<img src="' + esc(u.image) + '" alt="' + esc(u.imageAlt || "") + '" width="500" height="300" loading="lazy">'
      : '<div class="uni-placeholder" aria-hidden="true">' + esc(initials) + "</div>";
    const typeLabel = u.type === "private" ? "Private" : "Public";
    return '<li><article class="card uni-card">' +
      '<div class="uni-media">' + media + "</div>" +
      '<div class="uni-body">' +
        '<p class="uni-meta"><span class="badge" data-type="' + esc(u.type) + '">' + typeLabel + "</span><span>" + esc(u.city) + "</span></p>" +
        "<h3>" + esc(u.name) + "</h3>" +
        (u.description ? "<p>" + esc(u.description) + "</p>" : "") +
        '<a class="uni-link" href="university.html?id=' + encodeURIComponent(u.id) + '">View details<span class="sr-only"> for ' + esc(u.name) + "</span></a>" +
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
    list.innerHTML = featured.map(cardHtml).join("");
    /* Missing or broken image -> placeholder */
    list.querySelectorAll(".uni-media img").forEach(img => {
      img.addEventListener("error", function () {
        const ph = document.createElement("div");
        ph.className = "uni-placeholder";
        ph.setAttribute("aria-hidden", "true");
        ph.textContent = (img.alt || "?").charAt(0).toUpperCase();
        img.replaceWith(ph);
      });
    });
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
    location.href = "universities.html?q=" + encodeURIComponent(q);
  });

  $("#q").on("input", function () {
    $(this).removeAttr("aria-invalid");
    $("#q-error").text("");
  });
})();
