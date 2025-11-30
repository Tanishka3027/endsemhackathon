import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

export default function QuestionForm({ onSave, initial = null, onCancel = null }) {
  const [text, setText] = useState(initial?.text || "");
  const [optionsText, setOptionsText] = useState(
    initial?.options?.map(o => `${o.text}|${o.score}`).join('\n') || "Option A|1\nOption B|0\nOption C|0"
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      alert("Please enter a question before saving.");
      return;
    }

    const options = optionsText.split("\n").map((line) => {
      const [t, s] = line.split("|").map((p) => p?.trim());
      return { text: t || "", score: Number(s || 0) };
    });

    if (options.some((opt) => !opt.text)) {
      alert("Each option must have text before saving.");
      return;
    }

    const payload = initial?.id ? { id: initial.id, text, options } : { text, options };
    onSave(payload);
    if (!initial?.id) {
      setText("");
      setOptionsText("Option A|1\nOption B|0");
    }
  };

  return (
    <Card style={styles.card} className="shadow-sm">
      <Card.Body>
        <h5 style={styles.headerText}>➕ Add New Question</h5>
        <hr style={styles.divider} />

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label style={styles.label}>Question Text</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your question here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={styles.input}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={styles.label}>
              Options (each line = <b>Text | Score</b>)
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder={`Example:\nOption A | 1\nOption B | 0\nOption C | 0`}
              value={optionsText}
              onChange={(e) => setOptionsText(e.target.value)}
              style={styles.textarea}
              required
            />
            <small style={styles.hintText}>
              • Use <b>|</b> to separate text and score <br />
              • Score 1 = correct, 0 = incorrect
            </small>
          </Form.Group>

          <div className="d-flex justify-content-end gap-2">
            {initial?.id && (
              <Button variant="outline-secondary" onClick={onCancel}>Cancel</Button>
            )}
            <Button type="submit" style={styles.button}>
              {initial?.id ? 'Update Question' : '➕ Add Question'}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

// Inline CSS styles
const styles = {
  card: {
    borderRadius: "15px",
    backgroundColor: "#ffffff",
    padding: "20px",
    transition: "all 0.2s ease-in-out",
  },
  headerText: {
    fontWeight: "600",
    color: "#198754",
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
    backgroundColor: "#198754",
    border: "none",
    borderRadius: "10px",
    padding: "10px 20px",
    fontWeight: "500",
    transition: "background-color 0.3s ease",
  },
  hintText: {
    color: "#6c757d",
    fontSize: "0.85rem",
  },
};
