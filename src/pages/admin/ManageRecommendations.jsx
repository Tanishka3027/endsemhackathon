import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAssessments, saveAssessments } from "../../services/storage";
import { Form, Button, ListGroup, Card, Alert } from "react-bootstrap";
import "../admin/ManageRecommendations.css";

export default function ManageRecommendations() {
  const { id } = useParams();
  const [assessment, setAssessment] = useState(null);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [text, setText] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [alert, setAlert] = useState(null);

  // Load assessment by ID
  useEffect(() => {
    const list = getAssessments() || [];
    const a = list.find((x) => String(x.id) === String(id));
    setAssessment(a || null);
  }, [id]);

  // Save or update recommendation
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim() || min === "" || max === "") {
      setAlert({ type: "danger", msg: "Please fill all fields." });
      return;
    }

    if (Number(min) >= Number(max)) {
      setAlert({ type: "warning", msg: "Min % must be less than Max %." });
      return;
    }

    const list = getAssessments() || [];
    const updated = list.map((a) => {
      if (a.id !== assessment.id) return a;

      const currentRecs = a.recommendations || [];
      if (editingIndex !== null) {
        // update existing rec
        currentRecs[editingIndex] = {
          min: Number(min),
          max: Number(max),
          text,
        };
      } else {
        // add new rec
        currentRecs.push({ min: Number(min), max: Number(max), text });
      }
      return { ...a, recommendations: currentRecs };
    });

    saveAssessments(updated);
    setAssessment(updated.find((a) => a.id === assessment.id));
    setText("");
    setMin("");
    setMax("");
    setEditingIndex(null);
    setAlert({ type: "success", msg: "Recommendation saved successfully!" });
  };

  const handleEdit = (idx) => {
    const rec = assessment.recommendations[idx];
    setMin(rec.min);
    setMax(rec.max);
    setText(rec.text);
    setEditingIndex(idx);
  };

  const handleDelete = (idx) => {
    if (!window.confirm("Are you sure you want to delete this recommendation?"))
      return;

    const list = getAssessments() || [];
    const updated = list.map((a) =>
      a.id === assessment.id
        ? {
            ...a,
            recommendations: (a.recommendations || []).filter((_, i) => i !== idx),
          }
        : a
    );
    saveAssessments(updated);
    setAssessment(updated.find((a) => a.id === assessment.id));
    setAlert({ type: "info", msg: "Recommendation deleted." });
  };

  if (!assessment) return <div>Assessment not found.</div>;

  return (
    <div className="recommendations-container">
      <Card className="p-4 shadow-sm mb-3">
        <h3 className="mb-3 text-primary">
          Recommendations for: {assessment.title}
        </h3>

        {alert && <Alert variant={alert.type}>{alert.msg}</Alert>}

        <Form onSubmit={handleSubmit} className="mb-3">
          <div className="d-flex flex-wrap gap-2 mb-2">
            <Form.Control
              type="number"
              value={min}
              onChange={(e) => setMin(e.target.value)}
              placeholder="Min %"
              className="flex-grow-1"
            />
            <Form.Control
              type="number"
              value={max}
              onChange={(e) => setMax(e.target.value)}
              placeholder="Max %"
              className="flex-grow-1"
            />
          </div>

          <Form.Control
            as="textarea"
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter recommendation text"
            className="mb-2"
          />

          <div className="d-flex justify-content-end gap-2">
            {editingIndex !== null && (
              <Button
                variant="secondary"
                onClick={() => {
                  setMin("");
                  setMax("");
                  setText("");
                  setEditingIndex(null);
                }}
              >
                Cancel
              </Button>
            )}
            <Button type="submit" variant="primary">
              {editingIndex !== null ? "Update" : "Add"} Recommendation
            </Button>
          </div>
        </Form>
      </Card>

      <Card className="shadow-sm">
        <Card.Body>
          <h5 className="mb-3">Existing Recommendations</h5>
          {(!assessment.recommendations || assessment.recommendations.length === 0) ? (
            <div className="text-muted fst-italic">No recommendations added yet.</div>
          ) : (
            <ListGroup>
              {assessment.recommendations.map((r, idx) => (
                <ListGroup.Item
                  key={idx}
                  className="d-flex justify-content-between align-items-start rec-item"
                >
                  <div>
                    <div className="small text-muted">{r.min}% - {r.max}%</div>
                    <div>{r.text}</div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      variant="outline-primary"
                      onClick={() => handleEdit(idx)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => handleDelete(idx)}
                    >
                      Delete
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
