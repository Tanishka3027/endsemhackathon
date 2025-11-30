import React, { createContext, useState, useEffect } from "react";
import {
  getUsers,
  saveUsers,
  getCurrentUser,
  saveCurrentUser,
  clearCurrentUser,
} from "../services/storage";
import { getAssessments, saveAssessments } from "../services/storage";

// Create Context
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sessionExpiry, setSessionExpiry] = useState(null);

  // seed default accounts
  useEffect(() => {
    const users = getUsers();
    if (!users || users.length === 0) {
      const seed = [
        { id: 1, email: "admin@example.com", password: "password", role: "admin", name: "Admin User" },
        { id: 2, email: "student@example.com", password: "password", role: "student", name: "Student User" },
      ];
      saveUsers(seed);
    }
    // seed a sample assessment if none exist
    const assessments = getAssessments?.() || [];
    if (!assessments || assessments.length === 0) {
      const sample = [
        {
          id: 1,
          title: "Career Aptitude - Basic",
          description: "A short sample test to assess aptitudes and recommend paths.",
          timeLimit: 300,
          questions: [
            {
              id: 1,
              text: "I enjoy solving logical puzzles and problems.",
              options: [
                { text: "Strongly Agree", score: 1 },
                { text: "Agree", score: 1 },
                { text: "Neutral", score: 0 },
                { text: "Disagree", score: 0 },
              ],
            },
            {
              id: 2,
              text: "I like working with computers and technology.",
              options: [
                { text: "Strongly Agree", score: 1 },
                { text: "Agree", score: 1 },
                { text: "Neutral", score: 0 },
                { text: "Disagree", score: 0 },
              ],
            },
            {
              id: 3,
              text: "I prefer creative, design-oriented tasks.",
              options: [
                { text: "Strongly Agree", score: 1 },
                { text: "Agree", score: 1 },
                { text: "Neutral", score: 0 },
                { text: "Disagree", score: 0 },
              ],
            },
          ],
          recommendations: [
            { min: 0, max: 33, text: "Consider exploring broader skills and practice problem solving." },
            { min: 34, max: 66, text: "You have balanced strengths — explore technical and creative roles." },
            { min: 67, max: 100, text: "High aptitude — consider focused technical or specialized career paths." },
          ],
        },
      ];
      try {
        saveAssessments?.(sample);
      } catch (e) {
        // ignore if saveAssessments not available in this context
      }
    }
  }, []);

  // auto-logout on expiry
  useEffect(() => {
    if (!sessionExpiry) return;
    const interval = setInterval(() => {
      if (Date.now() > sessionExpiry) {
        logout();
        showToast("Session expired, please login again.", "error");
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [sessionExpiry]);

  function login(email, password, role, remember = false) {
    setLoading(true);
    setError("");
    const users = getUsers() || [];
    const found = users.find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    if (found) {
      setTimeout(() => {
        setUser(found);
        saveCurrentUser(found, remember);
        setSessionExpiry(Date.now() + 1000 * 60 * 15); // 15 mins session
        setLoading(false);
        showToast(`Welcome back, ${found.name || found.email}!`, "success");
      }, 700);
      return true;
    } else {
      setTimeout(() => {
        setLoading(false);
        setError("Invalid credentials");
        showToast("Invalid credentials, please try again.", "error");
      }, 700);
      return false;
    }
  }

  function signup(email, password, role = "student", name = "New User") {
    const users = getUsers() || [];
    if (users.find((u) => u.email === email)) {
      setError("Email already registered");
      showToast("Email already registered!", "error");
      return { success: false };
    }
    const id = (users[users.length - 1]?.id || 0) + 1;
    const newUser = { id, email, password, role, name };
    users.push(newUser);
    saveUsers(users);
    setUser(newUser);
    saveCurrentUser(newUser);
    showToast("Signup successful! Logged in.", "success");
    return { success: true, user: newUser };
  }

  function logout() {
    setUser(null);
    clearCurrentUser();
    setSessionExpiry(null);
    showToast("You’ve been logged out.", "info");
  }

  // Utility helpers
  const isAdmin = user?.role === "admin";
  const isStudent = user?.role === "student";

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        signup,
        logout,
        isAdmin,
        isStudent,
      }}
    >
      {children}
      <ToastContainer />
    </AuthContext.Provider>
  );
}

export default AuthContext;

/* 🧠 Simple Toast System with Inline CSS */
function ToastContainer() {
  return <div id="toast-container" style={styles.toastContainer}></div>;
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast-message ${type}`;
  toast.textContent = message;
  Object.assign(toast.style, styles.toastMessage, styles[`toast-${type}`]);
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

/* 💅 Inline Styles */
const styles = {
  toastContainer: {
    position: "fixed",
    top: "1rem",
    right: "1rem",
    zIndex: 9999,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  toastMessage: {
    background: "#fff",
    color: "#333",
    padding: "0.75rem 1rem",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
    fontSize: "0.9rem",
    fontWeight: 500,
    opacity: "1",
    transition: "opacity 0.5s ease",
    animation: "slideInRight 0.3s ease",
  },
  "toast-success": { borderLeft: "4px solid #28a745" },
  "toast-error": { borderLeft: "4px solid #dc3545" },
  "toast-info": { borderLeft: "4px solid #0d6efd" },
};
