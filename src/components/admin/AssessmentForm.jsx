import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

export default function AssessmentForm({ onSave, initial = {}, onCancel }) {
  const safeInitial = initial || {};
  const [title, setTitle] = useState(safeInitial.title || "");
  const [description, setDescription] = useState(safeInitial.description || "");
  const [timeLimit, setTimeLimit] = useState(safeInitial.timeLimit || 300);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields before saving.");
      return;
    }
    onSave({ ...safeInitial, title, description, timeLimit: Number(timeLimit) });
  };

  return (
    <Card style={styles.card} className="shadow-sm">
      <Card.Body>
        <h5 style={styles.headerText}>
          {safeInitial.id ? "Edit Assessment" : "Create New Assessment"}
        </h5>
        <hr style={styles.divider} />

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label style={styles.label}>Assessment Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter assessment title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={styles.input}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={styles.label}>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Short description about this assessment"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={styles.textarea}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label style={styles.label}>Time Limit (seconds)</Form.Label>
            <Form.Control
              type="number"
              min="60"
              step="30"
              placeholder="300"
              value={timeLimit}
              onChange={(e) => setTimeLimit(e.target.value)}
              style={styles.input}
            />
            <small style={styles.hintText}>
              * Minimum 60 seconds, multiples of 30 recommended
            </small>
          </Form.Group>

          <div className="d-flex justify-content-end">
            {onCancel && (
              <Button
                variant="secondary"
                onClick={onCancel}
                style={{ ...styles.button, marginRight: "10px", backgroundColor: "#6c757d" }}
                type="button"
              >
                ✖ Cancel
              </Button>
            )}

            <Button type="submit" style={styles.button}>
              💾 {safeInitial.id ? "Update" : "Save"} Assessment
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

// Inline CSS Styles
const styles = {
  card: {
    borderRadius: "15px",
    backgroundColor: "#ffffff",
    padding: "20px",
    transition: "all 0.2s ease",
  },
  headerText: {
    fontWeight: "600",
    color: "#0d6efd",
    marginBottom: "10px",
  },
  divider: {
    borderTop: "2px solid #e9ecef",
    marginBottom: "20px",
  },
  label: {
    fontWeight: "500",
    color: "#495057",
  },
  input: {
    borderRadius: "10px",
    padding: "10px",
    border: "1px solid #ced4da",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  textarea: {
    borderRadius: "10px",
    padding: "10px",
    border: "1px solid #ced4da",
  },
  button: {
    backgroundColor: "#0d6efd",
    border: "none",
    borderRadius: "10px",
    padding: "10px 20px",
    fontWeight: "500",
    transition: "background-color 0.3s ease",
  },
  hintText: {
    color: "#6c757d",
    fontSize: "0.8rem",
  },
};
