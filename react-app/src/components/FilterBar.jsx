import { Form, Row, Col, Button } from "react-bootstrap";
export default function FilterBar({ filters, options, error, onChange, onClear }) {
  const change = e => onChange(e.target.name, e.target.value);
  return (
    <Form className="mb-3" onSubmit={e => e.preventDefault()}>
      <Row className="g-2">
        <Col md={4}><Form.Group controlId="q"><Form.Label>Search</Form.Label>
          <Form.Control name="q" value={filters.q} onChange={change} /></Form.Group></Col>
        {Object.entries(options).map(([name, values]) => (
          <Col md={4} key={name}><Form.Group controlId={name}><Form.Label className="text-capitalize">{name}</Form.Label>
            <Form.Select name={name} value={filters[name]} onChange={change}>
              <option value="">All</option>
              {values.map(v => <option key={v}>{v}</option>)}
            </Form.Select></Form.Group></Col>
        ))}
        <Col md={4}><Form.Group controlId="maxTuition"><Form.Label>Maximum tuition (€)</Form.Label>
          <Form.Control name="maxTuition" value={filters.maxTuition} onChange={change} isInvalid={Boolean(error)} />
          <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback></Form.Group></Col>
        <Col md={4}><Form.Group controlId="sort"><Form.Label>Sort by</Form.Label>
          <Form.Select name="sort" value={filters.sort} onChange={change}>
            <option value="name">Name</option><option value="city">City</option><option value="tuition">Lowest tuition</option>
          </Form.Select></Form.Group></Col>
      </Row>
      <Button type="button" variant="outline-primary" className="mt-2" onClick={onClear}>Clear filters</Button>
    </Form>
  );
}