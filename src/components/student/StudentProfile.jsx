import React, { useContext, useState, useMemo } from "react";
import { Card, Button, Form, ProgressBar, Badge, Row, Col, ListGroup } from "react-bootstrap";
import { AuthContext } from "../../contexts/AuthContext";
import { FaEnvelope, FaUser, FaEdit, FaSignOutAlt, FaClock } from "react-icons/fa";
import { getResults, getAssessments } from "../../services/storage";
import StudentProgressChart from "./StudentProgressChart";

export default function StudentProfile() {
  const { user, logout } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "Student",
    email: user?.email || "",
  });

  if (!user) return null;

  const handleEditToggle = () => setEditing(!editing);

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    // Normally, you’d call an API here
    setEditing(false);
    alert("Profile updated successfully!");
  };

  // derive stats from stored results — defensive: protect against malformed storage
  let allResultsRaw = [];
  try {
    allResultsRaw = getResults() || [];
    if (!Array.isArray(allResultsRaw)) allResultsRaw = [];
  } catch (e) {
    console.error("Failed reading results from storage:", e);
    allResultsRaw = [];
  }

  const userResults = useMemo(() => {
    try {
      return (allResultsRaw || [])
        .filter((r) => r && (r.userId === user?.id || r.userEmail === user?.email))
        .map((r) => ({
          // normalize fields safely
          id: r.id,
          assessmentId: r.assessmentId,
          assessmentTitle: r.assessmentTitle || (r.assessment && r.assessment.title) || "Assessment",
          score: Number(r.score || 0),
          correct: Number(r.correct || 0),
          total: Number(r.total || 0),
          date: r.date || r.createdAt || new Date().toISOString(),
        }))
        .sort((a, b) => new Date(a.date) - new Date(b.date));
    } catch (e) {
      console.error("Failed processing user results:", e);
      return [];
    }
  }, [allResultsRaw, user]);

  const attempts = userResults.length;
  const avgScore = attempts
    ? Math.round(userResults.reduce((s, r) => s + (r.score || 0), 0) / attempts)
    : 0;
  const lastLogin = new Date().toLocaleString();

  // Prepare chart data
  const assessments = getAssessments() || [];
  const chartData = userResults.map((r, idx) => ({
    label: r.assessmentTitle || `Attempt ${idx + 1}`,
    score: Math.round(r.score || 0),
  }));

  return (
    <div style={styles.container}>
      <Card style={styles.card}>
        <Card.Body style={styles.cardBody}>
          {/* Profile Header */}
          <div style={styles.header}>
            <div style={styles.avatar}>
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  style={styles.avatarImg}
                />
              ) : (
                <div style={styles.initials}>
                  {formData.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div>
              <Card.Title style={styles.title}>{formData.name}</Card.Title>
              <div style={styles.roleBadge}>
                <Badge bg="primary">{user.role || "student"}</Badge>
              </div>
            </div>
          </div>

          {/* Editable Info Section */}
          <div style={styles.infoSection}>
            <div style={styles.infoRow}>
              <FaEnvelope style={styles.icon} />
              {editing ? (
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  size="sm"
                  style={styles.input}
                />
              ) : (
                <span style={styles.infoText}>{formData.email}</span>
              )}
            </div>
            <div style={styles.infoRow}>
              <FaUser style={styles.icon} />
              {editing ? (
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  size="sm"
                  style={styles.input}
                />
              ) : (
                <span style={styles.infoText}>{formData.name}</span>
              )}
            </div>
            <div style={styles.infoRow}>
              <FaClock style={styles.icon} />
              <span style={styles.infoText}>Last login: {lastLogin}</span>
            </div>
          </div>

          {/* Progress & Stats Section */}
          <div style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <Row>
              <Col md={5} sm={12} style={{ marginBottom: 12 }}>
                <div style={styles.statBox}>
                  <div style={styles.statLabel}>Tests Attempted</div>
                  <div style={styles.statValue}>{attempts}</div>
                </div>
                <div style={styles.statBox}>
                  <div style={styles.statLabel}>Average Score</div>
                  <div style={styles.statValue}>{avgScore}%</div>
                </div>
                <div style={{ marginTop: 10 }}>
                  <div style={styles.progressLabel}>Completion: {avgScore}%</div>
                  <ProgressBar now={avgScore} animated variant="info" style={styles.progressBar} />
                </div>
              </Col>
              <Col md={7} sm={12}>
                <StudentProgressChart data={chartData} />
              </Col>
            </Row>
          </div>

          {/* Action Buttons */}
          <div style={styles.buttonRow}>
            {!editing ? (
              <Button variant="outline-secondary" onClick={handleEditToggle} style={styles.button}>
                <FaEdit /> Edit Profile
              </Button>
            ) : (
              <Button variant="success" onClick={handleSave} style={styles.button}>
                Save Changes
              </Button>
            )}
            <Button variant="outline-danger" onClick={logout} style={styles.button}>
              <FaSignOutAlt /> Logout
            </Button>
          </div>

          {/* Recent Attempts List */}
          <div style={{ marginTop: 18 }}>
            <h6 style={{ marginBottom: 8, color: "#495057" }}>Recent Attempts</h6>
            {attempts === 0 ? (
              <div style={{ color: "#6c757d", fontStyle: "italic" }}>No attempts yet.</div>
            ) : (
              <ListGroup>
                {userResults.slice(-5).reverse().map((r) => (
                  <ListGroup.Item key={r.id || `${r.assessmentId}-${r.date}`} className="d-flex justify-content-between align-items-center">
                    <div>
                      <div style={{ fontWeight: 600 }}>{r.assessmentTitle || "Assessment"}</div>
                      <div style={{ color: "#6c757d", fontSize: "0.85rem" }}>{new Date(r.date).toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, color: "#0d6efd" }}>{Math.round(r.score || 0)}%</div>
                      <div style={{ fontSize: "0.85rem", color: "#6c757d" }}>{r.correct || 0}/{r.total || 0} correct</div>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

// 💅 Inline Styles
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "2rem",
    padding: "1rem",
  },
  card: {
    width: "100%",
    maxWidth: "600px",
    border: "none",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    background: "linear-gradient(180deg, #ffffff, #f8f9fa)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
  },
  cardBody: {
    padding: "2rem",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "1.5rem",
  },
  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    overflow: "hidden",
    background: "#e9ecef",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "inset 0 0 6px rgba(0,0,0,0.1)",
  },
  avatarImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  initials: {
    fontSize: "1.8rem",
    color: "#495057",
    fontWeight: 600,
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: 600,
    marginBottom: "0.25rem",
  },
  roleBadge: {
    fontSize: "0.9rem",
  },
  infoSection: {
    marginBottom: "1.2rem",
  },
  infoRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: "0.6rem",
  },
  icon: {
    marginRight: "0.6rem",
    color: "#0d6efd",
  },
  infoText: {
    fontSize: "0.95rem",
    color: "#212529",
  },
  input: {
    maxWidth: "300px",
  },
  progressContainer: {
    marginTop: "1rem",
    marginBottom: "1.5rem",
  },
  progressLabel: {
    fontSize: "0.9rem",
    marginBottom: "0.3rem",
    color: "#495057",
  },
  progressBar: {
    height: "10px",
    borderRadius: "5px",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "1rem",
  },
  button: {
    borderRadius: "8px",
    fontWeight: 500,
  },
};
