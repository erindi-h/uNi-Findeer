import { Row, Col } from "react-bootstrap";
import UniversityCard from "./UniversityCard.jsx";

export default function UniversityList({ universities, selected, onToggle }) {
  if (!universities.length) return <p>No universities match.</p>;
  return (
    <Row xs={1} md={2} lg={3} className="g-3 mb-3">
      {universities.map(u => (
        <Col key={u.id}>
          <UniversityCard university={u} selected={selected.includes(u.id)} onToggle={onToggle} />
        </Col>
      ))}
    </Row>
  );
}