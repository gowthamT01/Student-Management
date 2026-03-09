import { Navbar, Nav, Container } from "react-bootstrap";
import { FaUserGraduate, FaUserPlus, FaList } from "react-icons/fa";

function Header({ scrollToForm, scrollToTable }) {

return (

<Navbar 
bg="dark" 
variant="dark" 
expand="lg" 
className="shadow-sm custom-navbar"
>

<Container>

<Navbar.Brand className="fw-bold brand-logo">
<FaUserGraduate className="me-2"/>
Student Management
</Navbar.Brand>

<Navbar.Toggle aria-controls="basic-navbar-nav" />

<Navbar.Collapse id="basic-navbar-nav">

<Nav className="ms-auto nav-links">

<Nav.Link onClick={scrollToForm}>
<FaUserPlus className="me-1"/> Add Student
</Nav.Link>

<Nav.Link onClick={scrollToTable}>
<FaList className="me-1"/> Students
</Nav.Link>

</Nav>

</Navbar.Collapse>

</Container>

</Navbar>

)

}

export default Header