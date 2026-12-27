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

  return { emptyFilters, normalize, esc, unique, money, formatDate, lowestTuition,
    admissionStatus, tuitionError, filterUniversities };
})();
export default window.KUUtils;
