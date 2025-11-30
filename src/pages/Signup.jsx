import React, { useState, useContext } from "react";
import { Card, Form, Button, Alert, Spinner, ProgressBar } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Signup() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ Password strength meter
  const getPasswordStrength = () => {
    if (password.length === 0) return 0;
    let score = 0;
    if (password.length >= 6) score += 30;
    if (/[A-Z]/.test(password)) score += 20;
    if (/[0-9]/.test(password)) score += 20;
    if (/[^A-Za-z0-9]/.test(password)) score += 30;
    return Math.min(score, 100);
  };

  // ✅ Form validation
  const validateForm = () => {
    if (!email.trim() || !password.trim() || !confirm.trim()) {
      setError("Please fill in all fields.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return false;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      const res = signup(email, password, role);
      setLoading(false);

      if (res.success) {
        setSuccess("Account created successfully! Redirecting...");
        setTimeout(() => {
          navigate(role === "admin" ? "/admin/dashboard" : "/student/dashboard");
        }, 1500);
      } else {
        setError(res.message || "Signup failed. Try again.");
      }
    }, 800);
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div style={styles.page}>
      <Card style={styles.card}>
        <h3 style={styles.title}>Create Your Account 🚀</h3>
        <p style={styles.subtitle}>Join the platform to explore and grow your career path.</p>

        {error && <Alert variant="danger" style={styles.alert}>{error}</Alert>}
        {success && <Alert variant="success" style={styles.alert}>{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          {/* Role Selection */}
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
              />
              <Form.Check
                inline
                label="Admin"
                name="role"
                type="radio"
                checked={role === "admin"}
                onChange={() => setRole("admin")}
              />
            </div>
          </Form.Group>

          {/* Email */}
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

          {/* Password */}
          <Form.Group className="mb-3" style={styles.formGroup}>
            <Form.Label style={styles.label}>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
            {password && (
              <ProgressBar
                now={passwordStrength}
                variant={
                  passwordStrength < 40
                    ? "danger"
                    : passwordStrength < 70
                    ? "warning"
                    : "success"
                }
                style={styles.progress}
              />
            )}
          </Form.Group>

          {/* Confirm Password */}
          <Form.Group className="mb-3" style={styles.formGroup}>
            <Form.Label style={styles.label}>Confirm Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Re-enter your password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              style={styles.input}
            />
          </Form.Group>

          {/* Submit */}
          <Button
            type="submit"
            variant="success"
            disabled={loading}
            style={styles.button}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Creating...
              </>
            ) : (
              "Create Account"
            )}
          </Button>
        </Form>

        <div style={styles.footer}>
          <span>Already have an account?</span>
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </div>
      </Card>
    </div>
  );
}

// ----------------------------
// Inline CSS Styling
// ----------------------------
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #20c997 0%, #007bff 100%)",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "450px",
    padding: "30px",
    borderRadius: "16px",
    backgroundColor: "#fff",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
    animation: "fadeIn 0.5s ease-in-out",
  },
  title: {
    textAlign: "center",
    fontWeight: "700",
    color: "#222",
    marginBottom: "6px",
  },
  subtitle: {
    textAlign: "center",
    fontSize: "0.95rem",
    color: "#666",
    marginBottom: "20px",
  },
  formGroup: {
    textAlign: "left",
  },
  label: {
    fontWeight: "600",
    color: "#444",
  },
  input: {
    borderRadius: "8px",
    border: "1px solid #ccc",
    padding: "10px",
  },
  button: {
    width: "100%",
    borderRadius: "8px",
    padding: "10px 0",
    fontWeight: "600",
    transition: "0.3s all",
  },
  progress: {
    height: "6px",
    marginTop: "5px",
    borderRadius: "8px",
  },
  alert: {
    fontSize: "0.9rem",
    borderRadius: "8px",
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
};
