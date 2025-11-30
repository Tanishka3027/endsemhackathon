import React from "react";
import { Card, Button, Badge, OverlayTrigger, Tooltip, ProgressBar } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaClock, FaInfoCircle, FaChartLine } from "react-icons/fa";

export default function AssessmentCard({ assessment, progress = 0, difficulty = "Medium" }) {
  return (
    <Card style={styles.card}>
      <Card.Body style={styles.cardBody}>
        {/* Title Section */}
        <div style={styles.headerRow}>
          <Card.Title style={styles.title}>{assessment.title}</Card.Title>
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id={`tooltip-${assessment.id}`}>{assessment.description}</Tooltip>}
          >
            <FaInfoCircle style={styles.infoIcon} />
          </OverlayTrigger>
        </div>

        {/* Description */}
        <Card.Text style={styles.description}>
          {assessment.description.length > 90
            ? assessment.description.slice(0, 90) + "..."
            : assessment.description}
        </Card.Text>

        {/* Badges */}
        <div style={styles.badgeRow}>
          <Badge bg="light" text="dark" style={styles.badge}>
            <FaClock style={styles.icon} /> {assessment.timeLimit || 0} sec
          </Badge>
          <Badge
            bg={
              difficulty === "Easy"
                ? "success"
                : difficulty === "Hard"
                ? "danger"
                : "warning"
            }
            style={styles.badge}
          >
            {difficulty}
          </Badge>
        </div>

        {/* Progress Bar (optional, for student progress tracking) */}
        {progress > 0 && (
          <div style={styles.progressContainer}>
            <div style={styles.progressLabel}>
              <FaChartLine style={styles.iconSmall} /> Progress: {progress}%
            </div>
            <ProgressBar now={progress} variant="info" animated style={styles.progressBar} />
          </div>
        )}

        {/* Action Button */}
        <div style={styles.footerRow}>
          <Button
            as={Link}
            to={`/student/take/${assessment.id}`}
            variant="primary"
            style={styles.button}
          >
            Start Assessment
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
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    marginBottom: "1rem",
    cursor: "pointer",
    background: "linear-gradient(180deg, #ffffff, #f8f9fa)",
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
  description: {
    color: "#6c757d",
    fontSize: "0.95rem",
    marginTop: "0.5rem",
    marginBottom: "1rem",
  },
  badgeRow: {
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    marginBottom: "0.8rem",
  },
  badge: {
    fontSize: "0.8rem",
    padding: "0.4rem 0.6rem",
    borderRadius: "8px",
  },
  icon: {
    marginRight: "4px",
    color: "#0d6efd",
  },
  progressContainer: {
    marginTop: "0.5rem",
    marginBottom: "1rem",
  },
  progressLabel: {
    fontSize: "0.85rem",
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
  footerRow: {
    display: "flex",
    justifyContent: "flex-end",
  },
  button: {
    borderRadius: "8px",
    padding: "0.4rem 1rem",
    fontWeight: 500,
  },
  iconSmall: {
    fontSize: "0.9rem",
    color: "#17a2b8",
  },
};

// ✨ Add hover effect via inline event attributes
styles.card["onMouseEnter"] = {
  transform: "translateY(-4px)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
};
