import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './NavBar.css'; // تأكد أن ملف التنسيق موجود
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
export default function NavBar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // مسح البيانات من LocalStorage
    localStorage.removeItem("user_email");
    localStorage.removeItem("token"); // إذا كنت تستخدم توكن مصادقة مثلا

    // إعادة التوجيه لصفحة تسجيل الدخول مثلا
    navigate("/login");
  };

  return (


      <Navbar expand="lg" className="navbar">
      <Container id='navbar-container'>
        <Navbar.Toggle aria-controls="basic-navbar-nav" style={{marginLeft:'200px'}} />
        <Navbar.Collapse id="basic-navbar-nav" className='nav-menu'>
          <Nav className="nav-menu">
          <li><Link to="/">الرئيسية</Link></li>
          <li><Link to="/categories">اقسام المهام</Link></li>
          <li><Link to="/all_posts">المهام</Link></li>
          <li><Link to="/about">عن الموقع</Link></li>

          <li>
            <button className="logout-button" onClick={handleLogout}>
              تسجيل الخروج
            </button>
          </li>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
