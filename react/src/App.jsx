
import { useState } from "react";
import FilterBar from "./components/FilterBar";
import "./App.css";
const universities = [
  {
    id: "up",
    name: "University of Prishtina Hasan Prishtina",
    city: "Prishtina",
    type: "public",
    programmes: [
      { level: "Bachelor" },
      { level: "Master" },
    ],
  },
  {
    id: "ubt",
    name: "UBT Higher Education Institution",
    city: "Prishtina",
    type: "private",
    programmes: [
      { level: "Bachelor" },
      { level: "Master" },
    ],
  },
  {
    id: "rit-kosovo",
    name: "RIT Kosovo (A.U.K.)",
    city: "Prishtina",
    type: "private",
    programmes: [
      { level: "Bachelor of Science" },
      { level: "Master of Science" },
    ],
  },
  {
    id: "universum",
    name: "Universum International College",
    city: "Lipjan",
    type: "private",
    programmes: [
      { level: "Bachelor" },
      { level: "Bachelor Profesional" },
      { level: "Master" },
    ],
  },
  {
    id: "aab",
    name: "AAB College",
    city: "Prishtina",
    type: "private",
    programmes: [
      { level: "Bachelor" },
    ],
  },
  {
    id: "prizren",
    name: "University Ukshin Hoti Prizren",
    city: "Prizren",
    type: "public",
    programmes: [],
  },
];

function App() {
  const [filteredUniversities, setFilteredUniversities] =
    useState(universities);

  return (
    <main>
      <h1>UniFinder</h1>
      <h2>Find your university</h2>

      <FilterBar
        universities={universities}
        onFilter={setFilteredUniversities}
      />

      <section>
        {filteredUniversities.map((university) => (
          <article key={university.id}>
            <h3>{university.name}</h3>
            <p>City: {university.city}</p>
            <p>Type: {university.type}</p>
          </article>
        ))}

        {filteredUniversities.length === 0 && (
          <p>No universities found.</p>
        )}
      </section>
    </main>
  );
}

export default App;
