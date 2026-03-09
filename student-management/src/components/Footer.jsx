import { Container, Row, Col } from "react-bootstrap";
import { FaUserGraduate, FaGithub, FaLinkedin } from "react-icons/fa";

function Footer({ scrollToForm, scrollToTable }) {

const scrollToTop = () => {
window.scrollTo({ top: 0, behavior: "smooth" });
};

return (

<footer className="footer-section mt-5 p-5 text-white">

<Container>

<Row className="text-center text-md-start">

{/* Project Info */}

<Col md={4} className="mb-3">

<h5 className="fw-bold">
<FaUserGraduate className="me-2"/>
Student Management
</h5>

<p className="small">
A simple system to manage student records including
adding, editing, deleting and exporting data.
</p>

</Col>

{/* Quick Links */}

<Col md={4} className="mb-3">

<h6 className="fw-bold">Quick Links</h6>

<ul className="footer-links">

<li onClick={scrollToTop}>
Home
</li>

<li onClick={scrollToForm}>
Add Student
</li>

<li onClick={scrollToTable}>
Student List
</li>

</ul>

</Col>

{/* Developer Info */}

<Col md={4} className="mb-3">

<h6 className="fw-bold">Developer</h6>

<p className="small">
Developed by <strong>Gowtham T</strong>
</p>

<div className="social-icons">

<FaGithub className="me-3"/>
<FaLinkedin/>

</div>

</Col>

</Row>

<hr/>

<p className="text-center small mb-0">

© {new Date().getFullYear()} Student Management System. All rights reserved.

</p>

</Container>

</footer>

)

}

export default Footer