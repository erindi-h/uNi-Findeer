/* university.js — renders university.html from KU (js/data.js) using KUUtils (js/utils.js) and jQuery. */
$(function () {
  "use strict";

  const universities = window.KU && Array.isArray(window.KU.universities) ? window.KU.universities : [];
  const U = window.KUUtils;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const id = new URLSearchParams(location.search).get("id");
  const uni = id ? universities.find((u) => u.id === id) : null;

  function setMetaDescription(text) {
    $("#meta-description").attr("content", text);
  }

  function isSafeHttpUrl(url) {
    if (typeof url !== "string" || url.trim() === "") return false;
    try {
      const parsed = new URL(url, location.origin);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }

  function createStatusBadge(statusText) {
    const text = statusText || "Dates not published";
    let variant = "unknown";
    let symbol = "—";

    if (text === "Open") {
      variant = "open";
      symbol = "●";
    } else if (text === "Opens soon") {
      variant = "soon";
      symbol = "▲";
    } else if (text.startsWith("Closed")) {
      variant = "closed";
      symbol = "■";
    }

    return $("<span>")
      .addClass("status-badge status-" + variant)
      .append($("<span>").attr("aria-hidden", "true").text(symbol))
      .append($("<span>").text(text));
  }

  function levelKey(level) {
    const norm = U.normalize(level);
    if (norm.startsWith("bachelor")) return "bachelor";
    if (norm.startsWith("master")) return "master";
    if (norm === "phd" || norm.startsWith("doctor")) return "phd";
    if (norm.startsWith("associate")) return "associate";
    return "other";
  }

  /* ---- Handle missing or wrong id ---- */
  if (!uni) {
    $("#content").hide();
    $("#not-found").prop("hidden", false);
    $("#uni-hero-meta").hide();
    $("#uni-hero-actions").hide();
    $("#breadcrumb-current").text("Not found");
    $("#uni-name").text("University not found");
    document.title = "University not found | Kosovo University Finder";
    setMetaDescription("The requested university could not be found in Kosovo University Finder.");
    return;
  }

  const programmes = Array.isArray(uni.programmes) ? uni.programmes : [];
  const typeLabel = uni.type === "private" ? "Private" : "Public";
  const cityText = uni.city || "Not published";
  const lowestTuition = U.lowestTuition(uni);
  const lowestTuitionText = U.money(lowestTuition);
  const overallStatus = U.admissionStatus(uni);
  const checkedText = U.formatDate(uni.checkedOn);
  const compareUrl = "./Compare/compare.html?ids=" + encodeURIComponent(uni.id);

  /* ---- Title & meta description ---- */
  document.title = uni.name + " | Kosovo University Finder";
  setMetaDescription(
    "Explore programmes, duration, tuition fees, admission status, and official sources for " +
      uni.name +
      (uni.city ? " in " + uni.city : "") +
      "."
  );

  /* ---- Hero & breadcrumb ---- */
  $("#breadcrumb-current").text(uni.name);
  $("#uni-name").text(uni.name);
  $("#uni-type-badge").attr("data-type", uni.type || "public").text(typeLabel);
  $("#uni-city").text(cityText);
  $("#compare-link").attr("href", compareUrl);
  $("#admissions-compare-link").attr("href", compareUrl);

  if (isSafeHttpUrl(uni.website)) {
    $("#hero-website-link")
      .attr("href", uni.website)
      .attr("target", "_blank")
      .attr("rel", "noopener noreferrer")
      .text("Official website")
      .append($("<span>").addClass("sr-only").text(" (opens in a new tab)"));
  }

  /* ---- Campus image (with initials placeholder fallback from KUUtils) ---- */
  const mediaEl = document.getElementById("uni-media");
  const $media = $("#uni-media").empty();
  U.fallbackImages(mediaEl);

  if (uni.image) {
    $media.append(
      $("<img>").attr({
        src: uni.image,
        alt: uni.imageAlt || uni.name + " campus",
        "data-name": uni.name,
        width: 500,
        height: 300
      })
    );
  } else {
    $media.append(
      $("<div>").addClass("uni-placeholder").attr("aria-hidden", "true").text(U.initials(uni.name))
    );
  }

  /* ---- Quick facts ---- */
  $("#fact-type").text(typeLabel);
  $("#fact-city").text(cityText).toggleClass("is-unknown", !uni.city);
  $("#fact-count").text(String(programmes.length));
  $("#fact-tuition").text(lowestTuitionText).toggleClass("is-unknown", lowestTuition == null);
  $("#fact-status").empty().append(createStatusBadge(overallStatus));
  $("#fact-checked").text(checkedText).toggleClass("is-unknown", !uni.checkedOn);

  /* ---- About & "Show description" toggle ---- */
  if (uni.description && String(uni.description).trim() !== "") {
    $("#uni-description-text").text(uni.description).removeClass("is-unknown");
  } else {
    $("#uni-description-text")
      .text("Description not published yet. Visit the official website for more details.")
      .addClass("is-unknown");
  }

  $("#toggle-description").on("click", function () {
    const $btn = $(this);
    const $panel = $("#uni-description");
    const isExpanded = $btn.attr("aria-expanded") === "true";

    if (isExpanded) {
      $btn.attr("aria-expanded", "false").text("Show description");
      if (reduceMotion) {
        $panel.prop("hidden", true);
      } else {
        $panel.stop(true, true).slideUp(180, function () {
          $panel.prop("hidden", true);
        });
      }
    } else {
      $btn.attr("aria-expanded", "true").text("Hide description");
      if (reduceMotion) {
        $panel.prop("hidden", false);
      } else {
        $panel.prop("hidden", false).hide().stop(true, true).slideDown(180);
      }
    }
  });

  /* ---- Admissions cards ---- */
  $("#admissions-status-wrap").empty().append(createStatusBadge(overallStatus));
  $("#admissions-tuition")
    .text(lowestTuition == null ? "Not published" : "From " + lowestTuitionText)
    .toggleClass("is-unknown", lowestTuition == null);

  /* ---- Programmes table, filters, search, summary with reduce ---- */
  $("#programmes-caption").text(uni.name + " study programmes");

  let activeLevel = "all";
  let searchText = "";

  function buildSummary(filteredList, totalCount) {
    const counts = filteredList.reduce(
      function (acc, prog) {
        const key = levelKey(prog.level);
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      },
      { bachelor: 0, master: 0, phd: 0, associate: 0, other: 0 }
    );

    const parts = [
      counts.bachelor + " bachelor",
      counts.master + " master",
      counts.phd + " PhD"
    ];
    if (counts.associate > 0) parts.push(counts.associate + " associate");
    if (counts.other > 0) parts.push(counts.other + " other");

    const word = (n) => (n === 1 ? "programme" : "programmes");
    const prefix =
      filteredList.length === totalCount
        ? filteredList.length + " " + word(filteredList.length)
        : "Showing " + filteredList.length + " of " + totalCount + " " + word(totalCount);

    return prefix + ": " + parts.join(", ");
  }

  function renderProgrammes(shouldFade) {
    const query = U.normalize(searchText);

    const filtered = programmes.filter(function (prog) {
      const matchesLevel = activeLevel === "all" || levelKey(prog.level) === activeLevel;
      const haystack = U.normalize([prog.name, prog.faculty, prog.field, prog.level].join(" "));
      const matchesSearch = query === "" || haystack.includes(query);
      return matchesLevel && matchesSearch;
    });

    $("#programme-summary").text(buildSummary(filtered, programmes.length));

    const $tbody = $("#programmes-body").empty();
    const $tableWrap = $("#programmes-table-wrap");
    const $table = $("#programmes-table");
    const $empty = $("#programmes-empty");

    if (programmes.length === 0) {
      $tableWrap.hide();
      $empty.text("No programmes have been published for this university yet.").prop("hidden", false);
      return;
    }

    if (filtered.length === 0) {
      $tableWrap.hide();
      $empty
        .text("No programmes match the selected level and search text. Try clearing your filters.")
        .prop("hidden", false);
      return;
    }

    $empty.prop("hidden", true);
    $tableWrap.show();

    filtered.forEach(function (prog) {
      const fieldText = prog.faculty || prog.field;
      const durationText = prog.duration || (prog.years != null ? prog.years + " years" : null);
      const tuitionText = U.money(prog.tuitionPerYear);
      const statusText = U.admissionStatus({ programmes: [prog] });

      const $tr = $("<tr>")
        .append($("<td>").text(prog.name || "Not published").toggleClass("is-unknown", !prog.name))
        .append($("<td>").text(fieldText || "Not published").toggleClass("is-unknown", !fieldText))
        .append($("<td>").text(prog.level || "Not published").toggleClass("is-unknown", !prog.level))
        .append($("<td>").text(durationText || "Not published").toggleClass("is-unknown", !durationText))
        .append($("<td>").text(tuitionText).toggleClass("is-unknown", prog.tuitionPerYear == null))
        .append($("<td>").append(createStatusBadge(statusText)));

      $tbody.append($tr);
    });

    if (shouldFade && !reduceMotion) {
      $table.stop(true, true).hide().fadeIn(220);
    }
  }

  $(".filter-btn").on("click", function () {
    const $clicked = $(this);
    activeLevel = String($clicked.data("level") || "all");
    $(".filter-btn").attr("aria-pressed", "false");
    $clicked.attr("aria-pressed", "true");
    renderProgrammes(true);
  });

  $("#programme-search").on("input", function () {
    searchText = $(this).val() || "";
    renderProgrammes(false);
  });

  renderProgrammes(true);

  /* ---- Sources list & Checked on ---- */
  const $sources = $("#sources-list").empty();

  function addSourceLink(label, url) {
    const $li = $("<li>");
    if (isSafeHttpUrl(url)) {
      $li.append(
        $("<a>")
          .addClass("uni-site")
          .attr({ href: url, target: "_blank", rel: "noopener noreferrer" })
          .text(label)
          .append($("<span>").addClass("sr-only").text(" (opens in a new tab)"))
      );
    } else {
      $li.addClass("is-unknown").text(label + ": Not published");
    }
    $sources.append($li);
  }

  addSourceLink("Official website", uni.website);
  if (uni.sourceUrl && uni.sourceUrl !== uni.website) {
    addSourceLink("Programmes source", uni.sourceUrl);
  }

  if (isSafeHttpUrl(uni.kaaUrl)) {
    addSourceLink("KAA accreditation list (2026/27)", uni.kaaUrl);
  } else {
    const accreditedCount = programmes.filter((p) => p.accredited === true).length;
    const kaaNote =
      programmes.length > 0
        ? "KAA accreditation list (2026/27): " +
          accreditedCount +
          " of " +
          programmes.length +
          " listed programmes marked accredited (link not published yet)."
        : "KAA accreditation list (2026/27): Not published yet.";
    $sources.append($("<li>").addClass("is-unknown").text(kaaNote));
  }

  $("#checked-on")
    .text("Checked on: " + checkedText)
    .toggleClass("is-unknown", !uni.checkedOn);
});
