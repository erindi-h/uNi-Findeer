import { Card, Form } from "react-bootstrap";
export default function UniversityCard({ university: u, selected, onToggle }) {
  return (
    <Card className="h-100">
      <Card.Body>
        <Card.Title as="h2">{u.name}</Card.Title>
        <Card.Text>{u.city}, {u.type}</Card.Text>
        <Form.Check id={"compare-" + u.id} label={"Compare " + u.name}
          checked={selected} onChange={() => onToggle(u.id)} />
      </Card.Body>
    </Card>
  );
}