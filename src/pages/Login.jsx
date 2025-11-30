import React, { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      const success = login(email, password, role);
      setLoading(false);
      if (success) {
        navigate(role === "admin" ? "/admin/dashboard" : "/student/dashboard");
      } else {
        setError("Invalid credentials. Please try again.");
      }
    }, 800);
  };

  return (
    <div style={styles.page}>
      <Card style={styles.card}>
        <h3 style={styles.title}>Welcome Back 👋</h3>
        <p style={styles.subtitle}>Login to access your personalized dashboard</p>

        {error && <Alert variant="danger" style={styles.alert}>{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          {/* Role Selector */}
          <Form.Group className="mb-3" style={styles.formGroup}>
            <Form.Label style={styles.label}>Role</Form.Label>
            <div>
              <Form.Check
                inline
                label="Student"
                name="role"
                type="radio"
                checked={role === "student"}
                onChange={() => setRole("student")}
                style={styles.radio}
              />
              <Form.Check
                inline
                label="Admin"
                name="role"
                type="radio"
                checked={role === "admin"}
                onChange={() => setRole("admin")}
                style={styles.radio}
              />
            </div>
          </Form.Group>

          {/* Email Field */}
          <Form.Group className="mb-3" style={styles.formGroup}>
            <Form.Label style={styles.label}>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </Form.Group>

          {/* Password Field */}
          <Form.Group className="mb-3" style={styles.formGroup}>
            <Form.Label style={styles.label}>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </Form.Group>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            style={styles.button}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </Button>
        </Form>

        <div style={styles.footer}>
          <span>Don’t have an account?</span>
          <Link to="/signup" style={styles.link}>
            Sign up
          </Link>
        </div>
      </Card>
    </div>
  );
}

// ----------------------------
// Inline CSS Styles
// ----------------------------
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #007bff 0%, #6610f2 100%)",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
    backgroundColor: "#fff",
    animation: "fadeIn 0.5s ease",
  },
  title: {
    textAlign: "center",
    fontWeight: "700",
    color: "#333",
    marginBottom: "8px",
  },
  subtitle: {
    textAlign: "center",
    fontSize: "0.95rem",
    color: "#555",
    marginBottom: "20px",
  },
  formGroup: {
    textAlign: "left",
  },
  label: {
    fontWeight: "600",
    fontSize: "0.9rem",
    color: "#444",
  },
  input: {
    borderRadius: "8px",
    border: "1px solid #ccc",
    padding: "10px",
    transition: "0.3s all",
  },
  button: {
    width: "100%",
    borderRadius: "8px",
    padding: "10px 0",
    fontWeight: "600",
    backgroundColor: "#007bff",
    border: "none",
    transition: "all 0.3s ease",
  },
  footer: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "0.9rem",
  },
  link: {
    marginLeft: "6px",
    color: "#007bff",
    fontWeight: "600",
    textDecoration: "none",
  },
  alert: {
    borderRadius: "8px",
    fontSize: "0.9rem",
  },
  radio: {
    marginRight: "10px",
  },
};
