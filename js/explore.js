$(function () {
  "use strict";
  const U = window.KUUtils;
  const all = KU.universities;
  const PER_PAGE = 6;
  const DETAILS_PAGE = null; // set to "../university.html" once Member 3's page is merged
  const $form = $("#filters");
  const params = new URLSearchParams(location.search);
  const state = Object.assign({}, U.emptyFilters);
  let page = Math.max(1, parseInt(params.get("page"), 10) || 1);
  let selected = U.unique((params.get("ids") || "").split(","))
    .filter(id => all.some(u => u.id === id)).slice(0, 3);
  let timer;

  const programmes = all.reduce((list, u) => list.concat(u.programmes), []);
  const addOptions = (name, values) => values.forEach(v =>
    $("#" + name).append($("<option>", { value: v, text: v })));
  addOptions("city", U.unique(all.map(u => u.city)));
  addOptions("field", U.unique(programmes.map(x => x.field)));
  addOptions("level", U.unique(programmes.map(x => x.level)));

  Object.keys(state).forEach(key => {
    const $input = $form.find("[name='" + key + "']");
    if (params.has(key)) $input.val(params.get(key));
    else $input.val(state[key]);
    state[key] = $input.val() || U.emptyFilters[key];
    $input.val(state[key]);
  });

  /* A photo that is missing or fails to load is replaced by an initials placeholder (see utils.js). */
  U.fallbackImages(document.getElementById("results"));

  const isUnknown = value => /^Not (published|yet checked|added)/.test(String(value));
  const fact = (label, value) =>
    `<div><dt>${label}</dt><dd${isUnknown(value) ? ' class="is-unknown"' : ""}>${U.esc(value)}</dd></div>`;

  function card(u) {
    const link = DETAILS_PAGE ? DETAILS_PAGE + "?id=" + encodeURIComponent(u.id) : u.website;
    const media = u.image
      ? `<img src="../${U.esc(u.image)}" alt="${U.esc(u.imageAlt)}" data-name="${U.esc(u.name)}" width="500" height="300" loading="lazy">`
      : U.placeholderHtml(u.name);
    const action = !link ? '<span class="uni-note">Website not added yet</span>'
      : DETAILS_PAGE
        ? `<a class="uni-site" href="${U.esc(link)}">View details<span class="sr-only"> for ${U.esc(u.name)}</span></a>`
        : `<a class="uni-site" href="${U.esc(link)}" target="_blank" rel="noopener noreferrer">Official website<span class="sr-only"> for ${U.esc(u.name)} (opens in a new tab)</span></a>`;
    return `<article class="card uni-card">
      <div class="uni-media">${media}</div>
      <div class="uni-body">
        <p class="uni-meta"><span class="badge" data-type="${u.type}">${u.type === "public" ? "Public" : "Private"}</span> <span>${U.esc(u.city)}</span></p>
        <h3>${U.esc(u.name)}</h3>
        <dl class="uni-facts">
          ${fact("Listed programmes", u.programmes.length)}
          ${fact("Lowest tuition", U.money(U.lowestTuition(u)))}
          ${fact("Last checked", U.formatDate(u.checkedOn))}
        </dl>
        <div class="uni-actions">
          ${action}
          <label class="compare-check">
            <input type="checkbox" value="${U.esc(u.id)}" ${selected.includes(u.id) ? "checked" : ""}>
            Compare<span class="sr-only"> ${U.esc(u.name)}</span>
          </label>
        </div>
      </div>
    </article>`;
  }

  function saveUrl() {
    const out = new URLSearchParams();
    Object.keys(state).filter(k => state[k] !== U.emptyFilters[k]).forEach(k => out.set(k, state[k]));
    if (page > 1) out.set("page", page);
    if (selected.length) out.set("ids", selected.join(","));
    history.replaceState(null, "", location.pathname + (out.toString() ? "?" + out : ""));
  }

  function showSelected(message) {
    $("#compare-status").text(message || selected.length + " of 3 selected for comparison.");
  }

  /* "Filters (2)" on the phone button, so you can see filters are active while the panel is folded */
  function showActiveFilters() {
    const active = Object.keys(state).filter(k => k !== "sort" && state[k] !== U.emptyFilters[k]).length;
    $("#filter-toggle").text(active ? "Filters (" + active + ")" : "Filters");
  }

  function render() {
    const error = U.tuitionError(state.maxTuition);
    $("#tuition-error").text(error);
    $("#maxTuition").attr("aria-invalid", Boolean(error));
    $("#tuition-note").prop("hidden", state.maxTuition === "" || Boolean(error));

    const list = U.filterUniversities(all, state);
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    page = Math.min(page, pages);
    $("#count").text(list.length + (list.length === 1 ? " university found" : " universities found"));
    $("#results").html(list.length
      ? list.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(card).join("")
      : '<p class="empty-state">No universities match. Try clearing some filters.</p>');
    $("#pagination").html(pages < 2 ? "" : Array.from({ length: pages }, (_, i) =>
      `<button type="button" data-page="${i + 1}" aria-label="Page ${i + 1}" ${i + 1 === page ? 'aria-current="page"' : ""}>${i + 1}</button>`).join(""));
    showSelected();
    showActiveFilters();
    saveUrl();
  }

  $form.on("submit", e => e.preventDefault());
  $form.on("input change", function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      Object.keys(state).forEach(k => { state[k] = $form.find("[name='" + k + "']").val().trim(); });
      page = 1;
      render();
    }, 250);
  });

  $("#clear").on("click", function () {
    clearTimeout(timer);
    Object.assign(state, U.emptyFilters);
    Object.keys(state).forEach(k => $form.find("[name='" + k + "']").val(state[k]));
    page = 1;
    render();
  });

  $("#results").on("change", "input[type='checkbox']", function () {
    if (this.checked && selected.length >= 3) {
      this.checked = false;
      showSelected("You can compare up to 3 universities. Remove one first.");
      return;
    }
    selected = this.checked ? [...selected, this.value] : selected.filter(id => id !== this.value);
    showSelected();
    saveUrl();
  });

  $("#compare-go").on("click", function () {
    if (selected.length < 2) return showSelected("Select at least 2 universities.");
    location.href = "../Compare/compare.html?ids=" + selected.join(",");
  });

  $("#pagination").on("click", "button", function () {
    page = Number($(this).data("page"));
    render();
    $(`#pagination [data-page='${page}']`).trigger("focus");
  });

  $("#filter-toggle").on("click", function () {
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open);
    $("#filter-panel").stop(true, true).slideToggle();
  });

  render();
});
