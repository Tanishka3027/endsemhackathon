import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import { AuthProvider, AuthContext } from "./contexts/AuthContext";

// 🔐 Auth Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// 🏠 Public Page
import Home from "./pages/Home";

// 👨‍💼 Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageAssessments from "./pages/admin/ManageAssessments";
import ManageQuestions from "./pages/admin/ManageQuestions";
import ManageRecommendations from "./pages/admin/ManageRecommendations";

// 📚 Careers
import Careers from "./pages/Careers";
// 🎓 Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./components/student/StudentProfile";
import ErrorBoundary from "./components/common/ErrorBoundary";
import TakeAssessment from "./pages/student/TakeAssessment";
import ViewResult from "./pages/student/ViewResult";

// 🛡️ Utility Component
import ProtectedRoute from "./components/common/ProtectedRoute";

// ===============================================
// 🌍 MAIN APP COMPONENT
// ===============================================
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppNavbar />
        <Container className="mt-4">
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/manage-assessments"
              element={
                <ProtectedRoute role="admin">
                  <ErrorBoundary>
                    <ManageAssessments />
                  </ErrorBoundary>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/manage-questions/:id"
              element={
                <ProtectedRoute role="admin">
                  <ManageQuestions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/manage-recommendations/:id"
              element={
                <ProtectedRoute role="admin">
                  <ManageRecommendations />
                </ProtectedRoute>
              }
            />

            {/* Student Routes */}
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute role="student">
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/profile"
              element={
                <ProtectedRoute role="student">
                  <ErrorBoundary>
                    <StudentProfile />
                  </ErrorBoundary>
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/take/:id"
              element={
                <ProtectedRoute role="student">
                  <TakeAssessment />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/result/:id"
              element={
                <ProtectedRoute role="student">
                  <ViewResult />
                </ProtectedRoute>
              }
            />
          
            {/* Careers Page */}
            <Route path="/careers" element={<Careers />} />
            <Route
              path="/student/careers"
              element={
                <ProtectedRoute role="student">
                  <Careers />
                </ProtectedRoute>
              }
            />
            {/* Fallback Route */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Container>
      </Router>

      {/* Inline CSS styling inside same file */}
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #f0f4ff, #e8f0fe);
          margin: 0;
          min-height: 100vh;
        }
        .navbar {
          background-color: #0d6efd;
        }
        .navbar-brand, .nav-link {
          color: #fff !important;
          font-weight: 500;
        }
        .nav-link:hover {
          text-decoration: underline;
        }
        .container {
          animation: fadeIn 0.4s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </AuthProvider>
  );
}

// ===============================================
// 🧭 NAVBAR COMPONENT
// ===============================================
function AppNavbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Navbar expand="lg" className="navbar shadow-sm">
      <Container>
        <Navbar.Brand href="/">Career Tool</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar" className="justify-content-end">
          <Nav>
            {!user && (
              <>
                <Nav.Link href="/login">Login</Nav.Link>
                <Nav.Link href="/signup">Signup</Nav.Link>
              </>
            )}
            {user?.role === "admin" && (
              <>
                <Nav.Link href="/admin/dashboard">Dashboard</Nav.Link>
                <Nav.Link href="/admin/manage-assessments">Manage</Nav.Link>
                <Nav.Link onClick={logout}>Logout</Nav.Link>
              </>
            )}
            {user?.role === "student" && (
              <>
                <Nav.Link href="/student/dashboard">Dashboard</Nav.Link>
                <Nav.Link href="/student/careers">Careers</Nav.Link>
                <Nav.Link href="/student/profile">Profile</Nav.Link>
                <Nav.Link onClick={logout}>Logout</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
