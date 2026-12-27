import { useState } from "react";
import { Container, Pagination, Alert } from "react-bootstrap";
import KU from "./data/data.js";
import U from "./data/utils.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import FilterBar from "./components/FilterBar.jsx";
import UniversityList from "./components/UniversityList.jsx";
import Footer from "./components/Footer.jsx";
import CompareBar from "./components/CompareBar.jsx";

const programmes = KU.universities.flatMap(u => u.programmes);
const options = {
  city: U.unique(KU.universities.map(u => u.city)),
  type: ["public", "private"],
  field: U.unique(programmes.map(p => p.field)),
  level: U.unique(programmes.map(p => p.level))
};

export default function App() {
  const [filters, setFilters] = useState(U.emptyFilters);
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);

  const results = U.filterUniversities(KU.universities, filters);
  const pages = Math.ceil(results.length / 6);

  function changeFilter(name, value) {
    setFilters({ ...filters, [name]: value });
    setPage(1);
  }
  function toggle(id) {
    if (selected.includes(id)) setSelected(selected.filter(x => x !== id));
    else if (selected.length < 3) setSelected([...selected, id]);
  }

  return (
    <>
      <Header />
      <Container as="main" className="py-4">
        <Hero />
        <FilterBar filters={filters} options={options} error={U.tuitionError(filters.maxTuition)}
          onChange={changeFilter} onClear={() => { setFilters(U.emptyFilters); setPage(1); }} />
        <p aria-live="polite">Universities found: {results.length}. Selected: {selected.length} of 3.</p>
        {filters.maxTuition !== "" && <Alert variant="info">Unpublished tuition is excluded.</Alert>}
        {selected.length === 3 && <Alert variant="warning">Maximum reached. Remove one to choose another.</Alert>}
        <UniversityList universities={results.slice((page - 1) * 6, page * 6)}
          selected={selected} onToggle={toggle} />
        {pages > 1 && (
          <Pagination>
            {Array.from({ length: pages }, (_, i) => (
              <Pagination.Item key={i} active={page === i + 1} onClick={() => setPage(i + 1)}>{i + 1}</Pagination.Item>
            ))}
          </Pagination>
        )}
       <CompareBar selected={selected} />
      </Container>
      <Footer />
    </>
  );
}