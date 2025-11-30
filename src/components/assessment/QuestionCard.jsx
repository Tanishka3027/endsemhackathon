import React from "react";
import { Card, ListGroup } from "react-bootstrap";

export default function QuestionCard({
  question,
  onAnswer,
  selectedIndex,
  questionNumber = 1,
  totalQuestions = 1,
}) {
  const handleSelect = (idx) => onAnswer(idx);

  return (
    <Card style={styles.card} className="shadow-sm mb-4">
      {/* Question header */}
      <Card.Header style={styles.header}>
        <div style={styles.qNum}>
          Question {questionNumber} <span style={styles.subText}>/ {totalQuestions}</span>
        </div>
      </Card.Header>

      <Card.Body>
        <h5 style={styles.title}>{question.text}</h5>

        <ListGroup variant="flush" style={styles.optionList}>
          {question.options?.map((opt, i) => {
            const isSelected = selectedIndex === i;

            return (
              <ListGroup.Item
                key={i}
                onClick={() => handleSelect(i)}
                style={{
                  ...styles.optionItem,
                  ...(isSelected ? styles.optionSelected : {}),
                }}
              >
                <div style={styles.optionText}>
                  <span style={styles.optionIndex}>{String.fromCharCode(65 + i)}.</span>{" "}
                  {opt.text}
                </div>

                <div style={styles.optionCircle(isSelected)} />
              </ListGroup.Item>
            );
          })}
        </ListGroup>
      </Card.Body>
    </Card>
  );
}

// Inline styles
const styles = {
  card: {
    borderRadius: "15px",
    border: "1px solid #dee2e6",
    backgroundColor: "#ffffff",
    overflow: "hidden",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  header: {
    backgroundColor: "#f8f9fa",
    fontWeight: "600",
    fontSize: "1rem",
    color: "#198754",
    padding: "10px 16px",
    borderBottom: "1px solid #dee2e6",
  },
  qNum: {
    fontWeight: "600",
  },
  subText: {
    color: "#6c757d",
    fontWeight: "500",
    fontSize: "0.9rem",
  },
  title: {
    fontWeight: "600",
    fontSize: "1.1rem",
    color: "#212529",
    marginBottom: "15px",
  },
  optionList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  optionItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #e9ecef",
    borderRadius: "10px",
    padding: "10px 15px",
    marginBottom: "8px",
    backgroundColor: "#fdfdfd",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  },
  optionSelected: {
    backgroundColor: "#d1e7dd",
    borderColor: "#0f5132",
    boxShadow: "0 2px 6px rgba(25,135,84,0.2)",
    transform: "scale(1.02)",
  },
  optionText: {
    fontSize: "1rem",
    color: "#212529",
    fontWeight: "500",
    flex: 1,
  },
  optionIndex: {
    fontWeight: "600",
    color: "#198754",
  },
  optionCircle: (selected) => ({
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    border: selected ? "6px solid #198754" : "2px solid #adb5bd",
    transition: "all 0.2s ease",
  }),
};
