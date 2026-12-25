import { Navbar, Container } from "react-bootstrap";
export default function Header() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container><Navbar.Brand href="../index.html">Uni-Findeer</Navbar.Brand></Container>
    </Navbar>
  );
}