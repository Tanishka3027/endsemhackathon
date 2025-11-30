import React from "react";
import { Card, ListGroup, ProgressBar } from "react-bootstrap";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function ResultView({ result, assessment }) {
  if (!result || !assessment) return null;

  const percent = Math.round((result.score / result.maxScore) * 100);
  const matched =
    (assessment.recommendations || []).find(
      (r) => percent >= r.min && percent <= r.max
    ) || {};

  // Pie chart data
  const chartData = [
    { name: "Score", value: result.score },
    { name: "Remaining", value: result.maxScore - result.score },
  ];

  const COLORS = ["#198754", "#dee2e6"];

  return (
    <Card style={styles.card} className="shadow-lg mb-4">
      <Card.Header style={styles.header}>
        🧭 Assessment Results
      </Card.Header>

      <Card.Body style={styles.body}>
        {/* Score Summary Section */}
        <div style={styles.scoreContainer}>
          <div style={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ percent }) =>
                    `${(percent * 100).toFixed(0)}%`
                  }
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={styles.scoreDetails}>
            <h2 style={styles.scoreText}>
              {result.score} / {result.maxScore}
            </h2>
            <ProgressBar
              now={percent}
              label={`${percent}%`}
              style={styles.progressBar}
              variant={percent >= 70 ? "success" : percent >= 40 ? "warning" : "danger"}
            />
            <p style={styles.performanceText}>
              {percent >= 80
                ? "Excellent performance! 💪"
                : percent >= 60
                ? "Good effort — you can improve further! 👍"
                : "Keep learning and try again — you’ll get there! 🚀"}
            </p>
          </div>
        </div>

        {/* Assessment Info */}
        <ListGroup variant="flush" style={styles.infoList}>
          <ListGroup.Item style={styles.infoItem}>
            <strong>Assessment:</strong> {assessment.title}
          </ListGroup.Item>
          <ListGroup.Item style={styles.infoItem}>
            <strong>Taken On:</strong>{" "}
            {new Date(result.takenAt).toLocaleString()}
          </ListGroup.Item>
          <ListGroup.Item style={styles.infoItem}>
            <strong>Recommendation:</strong>{" "}
            {matched.text || "No specific recommendation found"}
          </ListGroup.Item>
        </ListGroup>

        {/* Recommendation Card */}
        {matched.text && (
          <div style={styles.recommendationCard}>
            <h5 style={styles.recTitle}>📘 Recommended Path</h5>
            <p style={styles.recText}>{matched.text}</p>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

// =================== Inline Styles ===================
const styles = {
  card: {
    borderRadius: "16px",
    border: "1px solid #e9ecef",
    background: "linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)",
    transition: "all 0.3s ease",
  },
  header: {
    fontWeight: "700",
    fontSize: "1.25rem",
    backgroundColor: "#198754",
    color: "#fff",
    padding: "12px 20px",
    borderTopLeftRadius: "16px",
    borderTopRightRadius: "16px",
  },
  body: {
    padding: "20px",
  },
  scoreContainer: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-around",
    gap: "20px",
  },
  chartContainer: {
    width: "250px",
    height: "220px",
  },
  scoreDetails: {
    flex: "1",
    minWidth: "250px",
  },
  scoreText: {
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#212529",
    marginBottom: "10px",
  },
  progressBar: {
    height: "25px",
    borderRadius: "12px",
    fontWeight: "600",
    marginBottom: "10px",
  },
  performanceText: {
    fontSize: "1rem",
    color: "#495057",
    fontStyle: "italic",
  },
  infoList: {
    marginTop: "20px",
    borderRadius: "8px",
    overflow: "hidden",
  },
  infoItem: {
    backgroundColor: "#fff",
    fontSize: "1rem",
    borderLeft: "4px solid #198754",
    marginBottom: "6px",
    borderRadius: "6px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  },
  recommendationCard: {
    marginTop: "20px",
    backgroundColor: "#e8f5e9",
    borderLeft: "5px solid #198754",
    borderRadius: "10px",
    padding: "15px 20px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease-in-out",
  },
  recTitle: {
    fontWeight: "700",
    color: "#155d27",
    marginBottom: "8px",
  },
  recText: {
    fontSize: "1rem",
    color: "#212529",
  },
};
