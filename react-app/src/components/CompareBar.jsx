import { useState } from "react";
import { Button, Modal, Table } from "react-bootstrap";
import KU from "../data/data.js";
import U from "../data/utils.js";

const rows = [
  ["Type", u => u.type === "public" ? "Public" : "Private"],
  ["City", u => u.city],
  ["Listed programmes", u => u.programmes.length],
  ["Lowest tuition per year", u => U.money(U.lowestTuition(u))],
  ["Admission status", u => U.admissionStatus(u)]
];

export default function CompareBar({ selected }) {
  const [show, setShow] = useState(false);
  const chosen = KU.universities.filter(u => selected.includes(u.id));

  if (chosen.length === 0) return null;

  return (
    <div className="sticky-bottom bg-white shadow rounded p-3 text-center">
      <Button variant="warning" disabled={chosen.length < 2} onClick={() => setShow(true)}>
        {chosen.length < 2 ? "Select one more to compare" : `Compare ${chosen.length} universities`}
      </Button>

      <Modal show={show} onHide={() => setShow(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Comparison</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table responsive bordered>
            <caption>Tuition excludes additional fees.</caption>
            <thead>
              <tr>
                <th scope="col">Detail</th>
                {chosen.map(u => <th scope="col" key={u.id}>{u.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {chosen.map(u => <td key={u.id}>{value(u)}</td>)}
                </tr>
              ))}
            </tbody>
          </Table>
        </Modal.Body>
      </Modal>
    </div>
  );
}