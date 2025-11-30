import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import { Spinner } from "react-bootstrap";
import { FaLock, FaUserShield } from "react-icons/fa";

export default function ProtectedRoute({
  children,
  role,
  redirectTo = "/login",
  showLoader = true,
}) {
  const { user } = useContext(AuthContext);
  const [checking, setChecking] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  // Simulate loading/verification (for UX)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!user) setChecking(false);
      else if (role && user.role !== role) {
        setAccessDenied(true);
        setChecking(false);
      } else {
        setChecking(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [user, role]);

  if (checking && showLoader) {
    return (
      <div style={styles.loaderContainer}>
        <Spinner animation="border" variant="primary" style={styles.spinner} />
        <div style={styles.loadingText}>Checking access...</div>
      </div>
    );
  }

  if (!user && !checking) return <Navigate to={redirectTo} replace />;
  if (accessDenied)
    return (
      <div style={styles.deniedContainer}>
        <div style={styles.iconWrapper}>
          <FaLock style={styles.lockIcon} />
          <FaUserShield style={styles.shieldIcon} />
        </div>
        <h3 style={styles.title}>Access Denied</h3>
        <p style={styles.message}>
          You do not have permission to access this page.
        </p>
        <p style={styles.hint}>
          Logged in as <b>{user?.role}</b>. Required: <b>{role}</b>.
        </p>
        <button style={styles.btn} onClick={() => (window.location.href = "/")}>
          Go Home
        </button>
      </div>
    );

  return (
    <div style={styles.fadeIn}>
      {children}
    </div>
  );
}

// 💅 Inline CSS styles
const styles = {
  fadeIn: {
    animation: "fadeIn 0.4s ease-in",
  },
  loaderContainer: {
    height: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#6c757d",
    textAlign: "center",
  },
  spinner: {
    width: "3rem",
    height: "3rem",
    marginBottom: "10px",
  },
  loadingText: {
    fontSize: "0.95rem",
    fontWeight: "500",
  },
  deniedContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
    background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
    borderRadius: "12px",
    margin: "2rem",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    animation: "fadeIn 0.6s ease-in-out",
  },
  iconWrapper: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "1rem",
  },
  lockIcon: {
    fontSize: "3rem",
    color: "#dc3545",
  },
  shieldIcon: {
    position: "absolute",
    right: "-1.5rem",
    bottom: "-0.5rem",
    fontSize: "1.5rem",
    color: "#6c757d",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#343a40",
  },
  message: {
    color: "#6c757d",
    fontSize: "1rem",
    marginBottom: "0.3rem",
  },
  hint: {
    color: "#495057",
    fontSize: "0.9rem",
    marginBottom: "1.2rem",
  },
  btn: {
    backgroundColor: "#0d6efd",
    border: "none",
    color: "#fff",
    padding: "0.5rem 1.2rem",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.95rem",
    transition: "all 0.2s ease",
  },
};

// ✨ Add smooth hover feedback
styles.btn[":hover"] = {
  backgroundColor: "#0b5ed7",
};
