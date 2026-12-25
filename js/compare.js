$(function () {
  "use strict";
  const U = window.KUUtils;
  const asked = (new URLSearchParams(location.search).get("ids") || "").split(",").filter(Boolean);
  const unknown = asked.some(id => !KU.universities.some(u => u.id === id));
  let ids = asked.filter((id, i) => asked.indexOf(id) === i && KU.universities.some(u => u.id === id)).slice(0, 3);

  const list = (u, key) => U.unique(u.programmes.map(x => x[key])).join(", ") || "Not published";
  const rows = [
    ["Type", u => u.type === "public" ? "Public" : "Private"],
    ["City", u => U.esc(u.city)],
    ["Website", u => u.website ? `<a href="${U.esc(u.website)}" target="_blank" rel="noopener noreferrer">Visit<span class="sr-only"> ${U.esc(u.name)} (opens in a new tab)</span></a>` : "Not added"],
    ["Listed programmes", u => u.programmes.length],
    ["Fields", u => U.esc(list(u, "field"))],
    ["Levels", u => U.esc(list(u, "level"))],
    ["Durations", u => U.esc(list(u, "duration"))],
    ["Languages", u => U.esc(list(u, "language"))],
    ["Lowest published tuition per year", u => U.money(U.lowestTuition(u))],
    ["Admission status", u => U.admissionStatus(u)],
    ["Last checked", u => U.formatDate(u.checkedOn)]
  ];

  function render() {
    const chosen = ids.map(id => KU.universities.find(u => u.id === id));
    const notes = [];
    if (unknown) notes.push("Some requested universities were not found.");
    if (chosen.length < 2) notes.push(chosen.length ? "Add one more university to compare." : "No universities selected yet.");
    $("#message").text(notes.join(" "));
    $("#back").attr("href", "../Universities/universities.html" + (ids.length ? "?ids=" + ids.join(",") : ""));
    $("#comparison").prop("hidden", !chosen.length).html(!chosen.length ? "" : `
      <table style="--cols:${chosen.length}">
        <caption>Selected universities side by side</caption>
        <thead><tr><th scope="col">Detail</th>${chosen.map(u => `
          <th scope="col">${U.esc(u.name)}<br>
            <button type="button" data-id="${U.esc(u.id)}">Remove<span class="sr-only"> ${U.esc(u.name)}</span></button>
          </th>`).join("")}</tr></thead>
        <tbody>${rows.map(([label, value]) =>
          `<tr><th scope="row">${label}</th>${chosen.map(u => `<td>${value(u)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>`);
    $("#comparison td").filter(function () {
      return /^(Not published|Not added|Not yet checked|Dates not published)$/.test($(this).text().trim());
    }).addClass("is-unknown");
  }

  $("#comparison").on("click", "button", function () {
    const removed = String($(this).data("id"));
    ids = ids.filter(id => id !== removed);
    history.replaceState(null, "", location.pathname + (ids.length ? "?ids=" + ids.join(",") : ""));
    render();
    $("#title").trigger("focus");
  });

  render();
});