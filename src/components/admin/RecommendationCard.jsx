import React from "react";
import { Card, Badge, Button } from "react-bootstrap";

export default function RecommendationCard({ rec }) {
  return (
    <Card style={styles.card} className="shadow-sm mb-3">
      <Card.Body>
        {/* Header section */}
        <div style={styles.header}>
          <h5 style={styles.title}>{rec.title || "Career Recommendation"}</h5>
          <Badge bg="success" style={styles.badge}>
            Score Range: {rec.min} - {rec.max}
          </Badge>
        </div>

        {/* Description */}
        <p style={styles.text}>{rec.text}</p>

        {/* Optional Skills section */}
        {rec.skills && rec.skills.length > 0 && (
          <div style={styles.skillsSection}>
            <h6 style={styles.subHeader}>Key Skills:</h6>
            <div style={styles.skillList}>
              {rec.skills.map((skill, i) => (
                <Badge key={i} bg="info" style={styles.skillBadge}>
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Optional Resources */}
        {rec.resources && rec.resources.length > 0 && (
          <div style={styles.resourcesSection}>
            <h6 style={styles.subHeader}>Learn More:</h6>
            <ul style={styles.resourceList}>
              {rec.resources.map((r, i) => (
                <li key={i}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" style={styles.link}>
                    {r.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action button */}
        <div style={styles.footer}>
          <Button
            variant="outline-success"
            style={styles.button}
            onClick={() => window.open(rec.link || "#", "_blank")}
          >
            Explore Career Path
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

// 💅 Inline CSS styles
const styles = {
  card: {
    borderRadius: "15px",
    border: "1px solid #e9ecef",
    backgroundColor: "#ffffff",
    transition: "all 0.3s ease-in-out",
    padding: "10px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  title: {
    fontWeight: "600",
    color: "#0d6efd",
    margin: 0,
  },
  badge: {
    fontSize: "0.8rem",
    padding: "6px 10px",
  },
  text: {
    color: "#495057",
    fontSize: "0.95rem",
    marginBottom: "10px",
  },
  subHeader: {
    fontWeight: "500",
    color: "#198754",
    marginBottom: "5px",
  },
  skillsSection: {
    marginTop: "10px",
  },
  skillList: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
  },
  skillBadge: {
    borderRadius: "8px",
    fontSize: "0.8rem",
  },
  resourcesSection: {
    marginTop: "15px",
  },
  resourceList: {
    listStyle: "none",
    paddingLeft: "0",
  },
  link: {
    color: "#0d6efd",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
  footer: {
    textAlign: "right",
    marginTop: "15px",
  },
  button: {
    borderRadius: "8px",
    fontWeight: "500",
    fontSize: "0.9rem",
    transition: "background-color 0.2s ease, color 0.2s ease",
  },
};
