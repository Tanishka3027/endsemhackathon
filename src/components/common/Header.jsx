import React, { useContext, useState } from "react";
import { Navbar, Nav, Container, Button, Image, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.style.backgroundColor = darkMode ? "#fff" : "#f8f9fa";
  };

  return (
    <Navbar expand="lg" style={darkMode ? styles.navbarDark : styles.navbarLight} sticky="top">
      <Container fluid style={styles.container}>
        {/* Brand / Logo */}
        <Navbar.Brand as={Link} to="/" style={styles.brand}>
          <Image
            src="/logo192.png"
            alt="Career Tool"
            roundedCircle
            style={styles.logo}
          />
          <span style={styles.brandText}>Career Tool</span>
        </Navbar.Brand>

        {/* Theme Toggle */}
        <Button
          onClick={toggleTheme}
          style={styles.themeToggle}
          variant="outline-light"
          title="Toggle theme"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </Button>

        <Navbar.Toggle aria-controls="basic-navbar-nav" style={styles.toggle} />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto" style={styles.navLinks}>
            {!user && (
              <>
                <Nav.Link as={Link} to="/login" style={styles.link}>
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/signup" style={styles.link}>
                  Signup
                </Nav.Link>
              </>
            )}

            {/* Careers link visible to all users */}
            <Nav.Link as={Link} to="/careers" style={styles.link}>
              Careers
            </Nav.Link>

            {user?.role === "student" && (
              <>
                <Nav.Link as={Link} to="/student/dashboard" style={styles.link}>
                  Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/student/profile" style={styles.link}>
                  Profile
                </Nav.Link>
                {/* Career Options Dropdown */}
                <NavDropdown title="Career Paths" id="career-dropdown" align="end" style={{ marginLeft: 6 }}>
                  <NavDropdown.Item as={Link} to="#">Software Engineer</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="#">Data Scientist</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="#">UX / Product Designer</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="#">Product Manager</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="#">Business Analyst</NavDropdown.Item>
                </NavDropdown>
                <div style={styles.userSection}>
                  <span style={styles.greeting}>Hi, {user.name || "Student"}</span>
                  <Button variant="outline-danger" size="sm" onClick={handleLogout} style={styles.logoutBtn}>
                    Logout
                  </Button>
                </div>
              </>
            )}

            {user?.role === "admin" && (
              <>
                <Nav.Link as={Link} to="/admin/dashboard" style={styles.link}>
                  Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/admin/manage-assessments" style={styles.link}>
                  Manage
                </Nav.Link>
                <div style={styles.userSection}>
                  <span style={styles.greeting}>👋 Admin</span>
                  <Button variant="outline-danger" size="sm" onClick={handleLogout} style={styles.logoutBtn}>
                    Logout
                  </Button>
                </div>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

// ===================== INLINE STYLES =====================
const styles = {
  navbarLight: {
    background: "linear-gradient(90deg, #e3f2fd, #bbdefb)",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "0.3s ease",
  },
  navbarDark: {
    background: "linear-gradient(90deg, #343a40, #212529)",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    transition: "0.3s ease",
  },
  container: {
    maxWidth: "1200px",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none",
  },
  brandText: {
    fontWeight: "700",
    fontSize: "1.3rem",
    color: "#0d6efd",
  },
  logo: {
    width: "35px",
    height: "35px",
  },
  navLinks: {
    alignItems: "center",
  },
  link: {
    color: "#0d6efd",
    margin: "0 12px",
    fontWeight: "500",
    textDecoration: "none",
    transition: "color 0.2s ease",
  },
  userSection: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginLeft: "10px",
  },
  greeting: {
    fontSize: "0.9rem",
    fontWeight: "500",
    color: "#495057",
  },
  logoutBtn: {
    fontSize: "0.8rem",
    borderRadius: "6px",
  },
  toggle: {
    border: "none",
  },
  themeToggle: {
    borderRadius: "50%",
    padding: "6px 8px",
    fontSize: "1rem",
    marginRight: "10px",
    transition: "transform 0.2s ease",
  },
};
