import React from "react";
import { Card, Button, ProgressBar, Badge, OverlayTrigger, Tooltip } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaClock, FaTrophy, FaChartPie, FaInfoCircle } from "react-icons/fa";

export default function ResultCard({ result, assessment }) {
  if (!result) return null;

  const percentage = ((result.score / result.maxScore) * 100).toFixed(1);
  const passed = percentage >= 50; // threshold
  const accuracy = result.totalQuestions
    ? ((result.correctAnswers / result.totalQuestions) * 100).toFixed(1)
    : null;

  return (
    <Card style={styles.card}>
      <Card.Body style={styles.cardBody}>
        {/* Header Section */}
        <div style={styles.headerRow}>
          <Card.Title style={styles.title}>
            {assessment?.title || "Assessment Result"}
          </Card.Title>
          <OverlayTrigger
            placement="top"
            overlay={
              <Tooltip id={`tooltip-${result.id}`}>
                {assessment?.description || "Assessment result summary"}
              </Tooltip>
            }
          >
            <FaInfoCircle style={styles.infoIcon} />
          </OverlayTrigger>
        </div>

        {/* Date and Score */}
        <div style={styles.detailsRow}>
          <div>
            <div style={styles.date}>
              Taken: {new Date(result.takenAt).toLocaleString()}
            </div>
            <div style={styles.scoreText}>
              <FaTrophy style={styles.icon} /> Score:{" "}
              <span style={styles.scoreValue}>
                {result.score} / {result.maxScore}
              </span>
            </div>
          </div>
          <Badge
            bg={passed ? "success" : "danger"}
            style={styles.badge}
          >
            {passed ? "Passed" : "Failed"}
          </Badge>
        </div>

        {/* Progress Visualization */}
        <div style={styles.progressContainer}>
          <div style={styles.progressLabel}>
            <FaChartPie style={styles.iconSmall} /> Performance: {percentage}%
          </div>
          <ProgressBar
            now={percentage}
            variant={passed ? "success" : "danger"}
            animated
            style={styles.progressBar}
          />
        </div>

        {/* Accuracy & Time Details */}
        <div style={styles.statsRow}>
          {accuracy && (
            <div style={styles.statBox}>
              <span style={styles.statLabel}>Accuracy</span>
              <span style={styles.statValue}>{accuracy}%</span>
            </div>
          )}
          {result.timeTaken && (
            <div style={styles.statBox}>
              <span style={styles.statLabel}>
                <FaClock style={styles.iconTiny} /> Time Taken
              </span>
              <span style={styles.statValue}>{result.timeTaken}s</span>
            </div>
          )}
        </div>

        {/* View Button */}
        <div style={styles.footerRow}>
          <Button
            as={Link}
            to={`/student/result/${result.id}`}
            variant="outline-primary"
            style={styles.button}
          >
            View Detailed Report
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

// 💅 Inline CSS styles
const styles = {
  card: {
    border: "none",
    borderRadius: "14px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
    background: "linear-gradient(180deg, #ffffff, #f9fafb)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    cursor: "pointer",
    marginBottom: "1rem",
  },
  cardBody: {
    padding: "1.5rem",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: "1.3rem",
    fontWeight: 600,
    color: "#212529",
  },
  infoIcon: {
    color: "#0d6efd",
    fontSize: "1.1rem",
    cursor: "pointer",
  },
  detailsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "0.5rem",
  },
  date: {
    fontSize: "0.85rem",
    color: "#6c757d",
  },
  scoreText: {
    marginTop: "0.3rem",
    fontSize: "1rem",
    fontWeight: 500,
  },
  scoreValue: {
    color: "#0d6efd",
    fontWeight: 600,
  },
  badge: {
    padding: "0.5rem 0.8rem",
    fontSize: "0.8rem",
    borderRadius: "8px",
  },
  progressContainer: {
    marginTop: "1rem",
  },
  progressLabel: {
    fontSize: "0.9rem",
    color: "#495057",
    marginBottom: "4px",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  progressBar: {
    height: "8px",
    borderRadius: "6px",
  },
  statsRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "1rem",
    gap: "1rem",
  },
  statBox: {
    flex: 1,
    background: "#f1f3f5",
    borderRadius: "8px",
    padding: "0.6rem",
    textAlign: "center",
  },
  statLabel: {
    display: "block",
    fontSize: "0.8rem",
    color: "#6c757d",
  },
  statValue: {
    fontWeight: 600,
    color: "#212529",
  },
  footerRow: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "1.2rem",
  },
  button: {
    borderRadius: "8px",
    padding: "0.45rem 1.1rem",
    fontWeight: 500,
  },
  icon: { marginRight: "4px", color: "#ffc107" },
  iconSmall: { color: "#17a2b8" },
  iconTiny: { marginRight: "4px", color: "#0d6efd" },
};

// Optional hover effect
styles.card[":hover"] = {
  transform: "translateY(-4px)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
};
