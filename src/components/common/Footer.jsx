import React from "react";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Brand Section */}
        <div style={styles.section}>
          <h5 style={styles.brand}>Career Tool</h5>
          <p style={styles.text}>
            Empowering students and professionals to find the right career path through smart assessment.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.section}>
          <h6 style={styles.heading}>Quick Links</h6>
          <ul style={styles.linkList}>
            <li><Link to="/" style={styles.link}>Home</Link></li>
            <li><Link to="/about" style={styles.link}>About</Link></li>
            <li><Link to="/contact" style={styles.link}>Contact</Link></li>
            <li><Link to="/login" style={styles.link}>Login</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={styles.section}>
          <h6 style={styles.heading}>Get in Touch</h6>
          <p style={styles.text}>📧 support@careertool.com</p>
          <div style={styles.socials}>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={styles.iconLink}>
              <FaLinkedin />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={styles.iconLink}>
              <FaGithub />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={styles.iconLink}>
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        © {currentYear} Career Tool — Built with ❤️ using React + Vite
      </div>
    </footer>
  );
}

// ===================== INLINE CSS =====================
const styles = {
  footer: {
    background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
    padding: "40px 20px 0px",
    color: "#212529",
    borderTop: "2px solid #dee2e6",
    fontFamily: "'Inter', sans-serif",
    marginTop: "40px",
  },
  container: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: "30px",
    maxWidth: "1100px",
    margin: "0 auto",
    paddingBottom: "20px",
  },
  section: {
    flex: "1 1 250px",
    textAlign: "center",
  },
  brand: {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#0d6efd",
    marginBottom: "10px",
  },
  heading: {
    fontSize: "1.1rem",
    fontWeight: "600",
    marginBottom: "8px",
    color: "#198754",
  },
  text: {
    fontSize: "0.9rem",
    color: "#495057",
    lineHeight: "1.4",
  },
  linkList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    display: "block",
    color: "#0d6efd",
    textDecoration: "none",
    fontSize: "0.95rem",
    marginBottom: "6px",
    transition: "color 0.2s ease",
  },
  iconLink: {
    color: "#0d6efd",
    fontSize: "1.3rem",
    margin: "0 8px",
    transition: "transform 0.2s ease, color 0.2s ease",
  },
  socials: {
    marginTop: "8px",
  },
  bottomBar: {
    borderTop: "1px solid #dee2e6",
    textAlign: "center",
    padding: "12px 0",
    fontSize: "0.85rem",
    color: "#6c757d",
    marginTop: "20px",
  },
};

// Hover effects
Object.assign(styles.link, {
  ":hover": {
    color: "#0a58ca",
  },
});
