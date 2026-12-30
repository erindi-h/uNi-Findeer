

import { useState, useEffect } from "react";

function FilterBar({ universities, onFilter }) {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");
  const [type, setType] = useState("all");
  const [level, setLevel] = useState("all");

  useEffect(() => {
    const filtered = universities.filter((university) => {
      const matchesSearch = university.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCity =
        city === "all" || university.city === city;

      const matchesType =
        type === "all" || university.type === type;

      const levels = [
        ...(university.programmeLevels || []),
        ...(university.programmes || []).map(
          (programme) => programme.level
        ),
      ];

      const matchesLevel =
        level === "all" || levels.includes(level);

      return (
        matchesSearch &&
        matchesCity &&
        matchesType &&
        matchesLevel
      );
    });

    onFilter(filtered);
  }, [search, city, type, level, universities, onFilter]);

  function clearFilters() {
    setSearch("");
    setCity("all");
    setType("all");
    setLevel("all");
  }

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search by university name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="all">All cities</option>
        <option value="Prishtina">Prishtina</option>
        <option value="Lipjan">Lipjan</option>
        <option value="Prizren">Prizren</option>
      </select>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="all">All types</option>
        <option value="public">Public</option>
        <option value="private">Private</option>
      </select>

      <select value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="all">All study levels</option>
        <option value="Bachelor">Bachelor</option>
        <option value="Bachelor of Science">Bachelor of Science</option>
        <option value="Bachelor Profesional">Bachelor Profesional</option>
        <option value="Master">Master</option>
        <option value="Master of Science">Master of Science</option>
      </select>

      <button type="button" onClick={clearFilters}>
        Clear Filters
      </button>
    </div>
  );
}

export default FilterBar;
