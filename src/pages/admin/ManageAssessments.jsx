import React, { useState, useEffect } from "react";
import { getAssessments, saveAssessments, getResults, saveResults } from "../../services/storage";
import AssessmentForm from "../../components/admin/AssessmentForm";
import { Button, ListGroup, Modal, Form, InputGroup, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaSearch, FaTrashAlt, FaEdit, FaClipboardList, FaFileExport, FaClone, FaUpload, FaEye, FaToggleOn, FaToggleOff } from "react-icons/fa";

export default function ManageAssessments() {
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setList(getAssessments() || []);
    } catch (e) {
      console.error("Error loading assessments:", e);
      setError(e);
    }
  }, []);

  const save = (assessment) => {
    let next = [];
    if (assessment.id) {
      next = list.map((l) => (l.id === assessment.id ? { ...l, ...assessment } : l));
    } else {
      const id = (list[list.length - 1]?.id || 0) + 1;
      next = [...list, { ...assessment, id, questions: [], recommendations: [], published: false }];
    }
    saveAssessments(next);
    setList(next);
    setSelected(null);
  };

  const confirmDelete = (assessment) => {
    setSelected(assessment);
    setShowDelete(true);
  };

  const remove = () => {
    const next = list.filter((l) => l.id !== selected.id);
    saveAssessments(next);
    setList(next);
    setShowDelete(false);
  };

  // Export one assessment as JSON file
  const exportAssessment = (assessment) => {
    try {
      const dataStr = JSON.stringify(assessment, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeTitle = (assessment && assessment.title) ? String(assessment.title).replace(/\s+/g, "_") : 'assessment';
      a.download = `${safeTitle}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Failed to export assessment:", e);
      alert("Failed to export assessment. See console for details.");
    }
  };

  const cloneAssessment = (assessment) => {
    const id = (list[list.length - 1]?.id || 0) + 1;
    const copy = { ...assessment, id, title: `${assessment.title} (copy)` };
    const next = [...list, copy];
    saveAssessments(next);
    setList(next);
    alert("Assessment cloned.");
  };

  const togglePublish = (assessment) => {
    const next = list.map((a) => (a.id === assessment.id ? { ...a, published: !a.published } : a));
    saveAssessments(next);
    setList(next);
  };

  const handleImportFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed)) {
          // merge with existing assessments
          const existing = getAssessments() || [];
          // ensure unique ids
          const maxId = existing[existing.length - 1]?.id || 0;
          const withIds = parsed.map((p, idx) => ({ ...p, id: maxId + idx + 1 }));
          const merged = [...existing, ...withIds];
          saveAssessments(merged);
          setList(merged);
          setShowImport(false);
          alert(`Imported ${parsed.length} assessments.`);
        } else if (parsed && parsed.title) {
          const existing = getAssessments() || [];
          const id = (existing[existing.length - 1]?.id || 0) + 1;
          const merged = [...existing, { ...parsed, id }];
          saveAssessments(merged);
          setList(merged);
          setShowImport(false);
          alert("Imported 1 assessment.");
        } else {
          alert("Invalid import file format: expected an assessment object or array.");
        }
      } catch (err) {
        console.error(err);
        alert("Failed to parse JSON file.");
      }
    };
    reader.readAsText(f);
  };

  const filteredList = list.filter(
    (a) => {
      const title = (a && a.title) ? String(a.title).toLowerCase() : "";
      const desc = (a && a.description) ? String(a.description).toLowerCase() : "";
      const q = String(search || "").toLowerCase();
      return title.includes(q) || desc.includes(q);
    }
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Manage Assessments</h2>
      <p style={styles.subHeader}>Create, edit, and manage assessments assigned to students.</p>

      {/* Search bar */}
      <InputGroup className="mb-4" style={styles.searchBox}>
        <InputGroup.Text>
          <FaSearch />
        </InputGroup.Text>
        <Form.Control
          placeholder="Search assessments by title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </InputGroup>

      {/* Add / Edit form */}
      <div style={{ marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <AssessmentForm onSave={save} initial={selected} onCancel={() => setSelected(null)} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Button variant="outline-secondary" onClick={() => setShowImport(true)} style={{ minWidth: 140 }}>
            <FaUpload /> Import
          </Button>
          <Button variant="outline-primary" onClick={() => {
            // create a quick blank assessment
            setSelected({ title: '', description: '', timeLimit: 300 });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} style={{ minWidth: 140 }}>
            New Assessment
          </Button>
        </div>
      </div>

      {/* Assessment list */}
      <ListGroup style={styles.listGroup}>
        {filteredList.length === 0 ? (
          <div style={styles.emptyState}>No assessments found. Try creating one above!</div>
        ) : (
          filteredList.map((a) => (
            <ListGroup.Item
              key={a.id}
              style={styles.listItem}
              className="d-flex justify-content-between align-items-center"
            >
                <div style={styles.assessmentInfo}>
                <div style={styles.title}>
                  <FaClipboardList style={{ marginRight: "6px" }} />
                  {a.title}
                </div>
                <div style={styles.description}>{a.description}</div>
                <div style={styles.meta}>
                  🕒 Time Limit: {a.timeLimit || 0}s | Questions: {a.questions?.length || 0}
                </div>
                {/* Stats: attempts and avg score */}
                <div style={{ marginTop: 8 }}>
                  <AssessmentStats assessment={a} />
                </div>
              </div>
              <div>
                <Button
                  variant="outline-primary"
                  size="sm"
                  as={Link}
                  to={`/admin/manage-questions/${a.id}`}
                  className="me-2"
                  style={styles.actionBtn}
                >
                  Questions
                </Button>
                <Button
                  variant="outline-success"
                  size="sm"
                  as={Link}
                  to={`/admin/manage-recommendations/${a.id}`}
                  className="me-2"
                  style={styles.actionBtn}
                >
                  Recs
                </Button>
                <Button
                  variant="outline-info"
                  size="sm"
                  className="me-2"
                  onClick={() => exportAssessment(a)}
                  title="Export assessment JSON"
                  style={styles.actionBtn}
                >
                  <FaFileExport /> Export
                </Button>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  className="me-2"
                  onClick={() => cloneAssessment(a)}
                  title="Clone assessment"
                  style={styles.actionBtn}
                >
                  <FaClone /> Clone
                </Button>
                <Button
                  variant={a.published ? "outline-success" : "outline-warning"}
                  size="sm"
                  className="me-2"
                  onClick={() => togglePublish(a)}
                  title={a.published ? 'Unpublish' : 'Publish'}
                  style={styles.actionBtn}
                >
                  {a.published ? <><FaToggleOn /> Published</> : <><FaToggleOff /> Draft</>}
                </Button>
                <Button
                  variant="outline-warning"
                  size="sm"
                  className="me-2"
                  onClick={() => setSelected(a)}
                  style={styles.actionBtn}
                >
                  <FaEdit /> Edit
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => confirmDelete(a)}
                  style={styles.actionBtn}
                >
                  <FaTrashAlt /> Delete
                </Button>
              </div>
            </ListGroup.Item>
          ))
        )}
      </ListGroup>

      {/* Delete Confirmation Modal */}
      <Modal show={showDelete} onHide={() => setShowDelete(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Assessment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to permanently delete{" "}
          <strong>{selected?.title}</strong>? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelete(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={remove}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Import Modal */}
      <Modal show={showImport} onHide={() => setShowImport(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Import Assessments</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Upload a JSON file exported from this app containing an array of assessments.</p>
          <Form.Group>
            <Form.Control type="file" accept="application/json" onChange={(e) => handleImportFile(e)} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowImport(false)}>Close</Button>
        </Modal.Footer>
      </Modal>

      {/* Error display */}
      {error && (
        <div style={{ marginTop: 12, color: '#dc3545' }}>
          Error loading assessments: {String(error)}
        </div>
      )}
    </div>
  );
}

function AssessmentStats({ assessment }) {
  // compute attempts and average from results
  let results = [];
  try {
    results = getResults() || [];
  } catch (e) {
    results = [];
  }
  const relevant = results.filter((r) => String(r.assessmentId) === String(assessment.id));
  const attempts = relevant.length;
  const avgScore = attempts ? Math.round(relevant.reduce((s, r) => s + (Number(r.score) || 0), 0) / attempts) : 0;

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Badge bg="secondary">Attempts: {attempts}</Badge>
      <Badge bg="info">Avg: {avgScore}%</Badge>
    </div>
  );
}

/* Inline CSS */
const styles = {
  container: {
    backgroundColor: "#f8f9fa",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginTop: "20px",
  },
  header: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#343a40",
  },
  subHeader: {
    color: "#6c757d",
    marginBottom: "20px",
  },
  searchBox: {
    maxWidth: "500px",
  },
  listGroup: {
    marginTop: "20px",
    borderRadius: "10px",
    overflow: "hidden",
  },
  listItem: {
    padding: "15px 20px",
    transition: "all 0.3s ease",
    borderBottom: "1px solid #e9ecef",
    backgroundColor: "#fff",
  },
  listItemHover: {
    backgroundColor: "#f1f3f5",
  },
  assessmentInfo: {
    flex: 1,
  },
  title: {
    fontWeight: "600",
    fontSize: "1.1rem",
    display: "flex",
    alignItems: "center",
  },
  description: {
    color: "#6c757d",
    fontSize: "0.9rem",
  },
  meta: {
    color: "#999",
    fontSize: "0.85rem",
    marginTop: "5px",
  },
  actionBtn: {
    borderRadius: "8px",
    transition: "all 0.2s ease",
  },
  emptyState: {
    textAlign: "center",
    color: "#6c757d",
    padding: "30px",
    fontStyle: "italic",
  },
};
