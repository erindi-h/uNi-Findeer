window.KUUtils = (function () {
  const emptyFilters = { q: "", city: "", type: "", field: "", level: "", maxTuition: "", sort: "name" };

  const normalize = s => String(s || "").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").trim();
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const unique = list => list.reduce((acc, v) => (v && !acc.includes(v) ? [...acc, v] : acc), []).sort();
  const money = v => v == null ? "Not published" : "€" + v.toLocaleString("en-GB");
  const formatDate = iso => iso
    ? new Date(iso + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "Not yet checked";

  function lowestTuition(u) {
    const prices = u.programmes.map(x => x.tuitionPerYear).filter(v => v != null);
    return prices.length ? Math.min(...prices) : null;
  }

  function admissionStatus(u, today = new Date()) {
    const statuses = u.programmes.filter(x => x.applyFrom && x.applyTo).map(x => {
      if (today < new Date(x.applyFrom + "T00:00")) return "Opens soon";
      return today <= new Date(x.applyTo + "T23:59") ? "Open" : "Closed (last known cycle)";
    });
    return ["Open", "Opens soon", "Closed (last known cycle)"].find(s => statuses.includes(s))
      || "Dates not published";
  }

  function tuitionError(value) {
    const n = Number(value);
    return value !== "" && (!Number.isFinite(n) || n < 0) ? "Enter a number of 0 or more." : "";
  }

  function filterUniversities(list, f) {
    const q = normalize(f.q);
    const max = f.maxTuition !== "" && !tuitionError(f.maxTuition) ? Number(f.maxTuition) : null;

    const matches = list.filter(u => {
      const alias = u.city === "Prishtina" ? "Prishtinë" : "";
      const text = normalize([u.name, u.city, alias,
        ...u.programmes.map(x => x.name + " " + x.field)].join(" "));
      if (!text.includes(q) || (f.city && u.city !== f.city) || (f.type && u.type !== f.type)) return false;
      if (!f.field && !f.level && max === null) return true;
      return u.programmes.some(x =>
        (!f.field || x.field === f.field) &&
        (!f.level || x.level === f.level) &&
        (max === null || (x.tuitionPerYear != null && x.tuitionPerYear <= max)));
    });

    const byName = (a, b) => a.name.localeCompare(b.name);
    const sorters = {
      name: byName,
      city: (a, b) => a.city.localeCompare(b.city) || byName(a, b),
      tuition: (a, b) => (lowestTuition(a) ?? Infinity) - (lowestTuition(b) ?? Infinity) || byName(a, b)
    };
    return matches.sort(sorters[f.sort] || byName);
  }

  /* Letters shown on the placeholder that replaces a missing photo.
     "UBT Higher Education Institution" -> "UBT", "University of Prishtina ..." -> "UP". */
  function initials(name) {
    /* Public universities are named University "First Last" City: use the person's initials ("UH"), not "UU". */
    const quoted = String(name || "").match(/^University\s+["\u201C]([^"\u201D]+)["\u201D]/);
    const source = quoted ? quoted[1] : name;
    const words = String(source || "").replace(/[^A-Za-z\u00C0-\u024F ]/g, " ").split(/\s+/).filter(Boolean);
    if (!words.length) return "?";
    if (/^[A-Z]{2,4}$/.test(words[0])) return words[0];
    const skip = ["of", "the", "in", "and", "for"];
    return words.filter(w => !skip.includes(w.toLowerCase())).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  }

  const placeholderHtml = name =>
    '<div class="uni-placeholder" aria-hidden="true">' + esc(initials(name)) + "</div>";

  /* Call once for a container. Any <img data-name="..."> inside it that fails to load
     (missing file, wrong path) is swapped for the initials placeholder. "error" does not
     bubble, so it is caught in the capture phase; images added later are covered too. */
  function fallbackImages(container) {
    if (!container) return;
    container.addEventListener("error", function (event) {
      const img = event.target;
      if (!(img instanceof HTMLImageElement) || !img.dataset.name) return;
      img.insertAdjacentHTML("afterend", placeholderHtml(img.dataset.name));
      img.remove();
    }, true);
  }

  return { emptyFilters, normalize, esc, unique, money, formatDate, lowestTuition,
    admissionStatus, tuitionError, filterUniversities, initials, placeholderHtml, fallbackImages };
})();
export default window.KUUtils;
