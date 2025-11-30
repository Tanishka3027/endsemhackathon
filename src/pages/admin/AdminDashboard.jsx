import React, { useMemo } from "react";
import { getAssessments, getResults, getUsers } from "../../services/storage";
import AdminDashboardCard from "../../components/admin/AdminDashboardCard";
import AdminAnalytics from "../../components/admin/AdminAnalytics";
import { Row, Col, Card, ProgressBar } from "react-bootstrap";
import { FaUserGraduate, FaClipboardList, FaChartBar, FaUserShield } from "react-icons/fa";

export default function AdminDashboard() {
  const assessments = getAssessments() || [];
  const results = getResults() || [];
  const users = getUsers() || [];

  // Analytics breakdown
  const studentCount = users.filter(u => u.role === "student").length;
  const adminCount = users.filter(u => u.role === "admin").length;
  const avgScore = useMemo(() => {
    if (results.length === 0) return 0;
    const total = results.reduce((sum, r) => sum + r.score, 0);
    const max = results.reduce((sum, r) => sum + r.maxScore, 0);
    return Math.round((total / max) * 100);
  }, [results]);

  // Recent assessments (limit to 3)
  const recentAssessments = [...assessments].slice(-3);

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Admin Dashboard</h2>
      <p style={styles.subHeader}>Welcome back, Admin 👋 — here’s a summary of your platform activity.</p>

      {/* Stats Cards */}
      <Row style={styles.row}>
        <Col md={3}>
          <AdminDashboardCard icon={<FaClipboardList />} title="Assessments" value={assessments.length} color="#007bff" />
        </Col>
        <Col md={3}>
          <AdminDashboardCard icon={<FaChartBar />} title="Results" value={results.length} color="#28a745" />
        </Col>
        <Col md={3}>
          <AdminDashboardCard icon={<FaUserGraduate />} title="Students" value={studentCount} color="#ffc107" />
        </Col>
        <Col md={3}>
          <AdminDashboardCard icon={<FaUserShield />} title="Admins" value={adminCount} color="#dc3545" />
        </Col>
      </Row>

      {/* Analytics Section */}
      <Card style={styles.analyticsCard}>
        <Card.Body>
          <Card.Title style={styles.cardTitle}>Performance Overview</Card.Title>
          <div style={styles.analyticsBody}>
            <p style={styles.analyticsText}>Average Score Across All Tests:</p>
            <ProgressBar now={avgScore} label={`${avgScore}%`} style={styles.progressBar} />
            {/* Charts: bar (avg per assessment) + pie (score distribution) */}
            <div style={{ marginTop: 18 }}>
              <AdminAnalytics results={results} assessments={assessments} />
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Recent Assessments */}
      <Card style={styles.recentCard}>
        <Card.Body>
          <Card.Title style={styles.cardTitle}>Recent Assessments</Card.Title>
          {recentAssessments.length === 0 ? (
            <p style={styles.emptyText}>No assessments available.</p>
          ) : (
            <ul style={styles.assessmentList}>
              {recentAssessments.map(a => (
                <li key={a.id} style={styles.assessmentItem}>
                  <span style={styles.assessmentTitle}>{a.title}</span>
                  <span style={styles.assessmentMeta}>
                    ⏱ {a.timeLimit || 0} sec • {a.questions?.length || 0} questions
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

/* Inline CSS */
const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f8f9fa",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  header: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#343a40",
  },
  subHeader: {
    color: "#6c757d",
    marginBottom: "25px",
  },
  row: {
    marginBottom: "30px",
  },
  analyticsCard: {
    marginTop: "20px",
    marginBottom: "20px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
  },
  cardTitle: {
    fontWeight: "600",
    fontSize: "1.2rem",
    marginBottom: "15px",
  },
  analyticsBody: {
    display: "flex",
    flexDirection: "column",
  },
  analyticsText: {
    color: "#495057",
    fontWeight: "500",
    marginBottom: "10px",
  },
  progressBar: {
    height: "25px",
    borderRadius: "8px",
  },
  recentCard: {
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
  },
  assessmentList: {
    listStyleType: "none",
    paddingLeft: "0",
    margin: "0",
  },
  assessmentItem: {
    padding: "10px 0",
    borderBottom: "1px solid #e9ecef",
  },
  assessmentTitle: {
    fontWeight: "600",
    display: "block",
  },
  assessmentMeta: {
    color: "#6c757d",
    fontSize: "0.9rem",
  },
  emptyText: {
    color: "#999",
    fontStyle: "italic",
  },
};
