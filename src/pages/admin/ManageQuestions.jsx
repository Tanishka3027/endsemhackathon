import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getAssessments, saveAssessments } from "../../services/storage";
import QuestionForm from "../../components/admin/QuestionForm";
import { ListGroup, Button, Modal, InputGroup, Form } from "react-bootstrap";
import { FaQuestionCircle, FaTrashAlt, FaEdit, FaSearch, FaPlusCircle } from "react-icons/fa";

export default function ManageQuestions() {
  const { id } = useParams();
  const [assessment, setAssessment] = useState(null);
  const [search, setSearch] = useState("");
  const [editQuestion, setEditQuestion] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedQ, setSelectedQ] = useState(null);

  // Load assessment
  useEffect(() => {
    const list = getAssessments() || [];
    const a = list.find((x) => String(x.id) === String(id));
    setAssessment(a || null);
  }, [id]);

  // Save or update question
  const saveQuestion = (q) => {
    const list = getAssessments() || [];
    const next = list.map((a) => {
      if (a.id !== assessment.id) return a;

      let questions = [...(a.questions || [])];
      if (editQuestion) {
        questions = questions.map((oldQ) => (oldQ.id === editQuestion.id ? { ...oldQ, ...q } : oldQ));
      } else {
        const qid = (questions[questions.length - 1]?.id || 0) + 1;
        questions.push({ id: qid, ...q });
      }
      return { ...a, questions };
    });

    saveAssessments(next);
    setAssessment(next.find((a) => a.id === assessment.id));
    setEditQuestion(null);
  };

  const confirmDelete = (q) => {
    setSelectedQ(q);
    setShowDelete(true);
  };

  const removeQuestion = () => {
    const list = getAssessments() || [];
    const next = list.map((a) =>
      a.id === assessment.id
        ? { ...a, questions: (a.questions || []).filter((q) => q.id !== selectedQ.id) }
        : a
    );
    saveAssessments(next);
    setAssessment(next.find((a) => a.id === assessment.id));
    setShowDelete(false);
  };

  if (!assessment) return <div style={styles.notFound}>⚠️ Assessment not found.</div>;

  const filteredQuestions =
    assessment.questions?.filter((q) =>
      q.text.toLowerCase().includes(search.toLowerCase())
    ) || [];

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>
        Manage Questions — <span style={styles.assessmentTitle}>{assessment.title}</span>
      </h2>
      <p style={styles.subHeader}>Create, edit, and manage questions for this assessment.</p>

      {/* Search and count */}
      <div style={styles.topBar}>
        <InputGroup style={styles.searchBar}>
          <InputGroup.Text>
            <FaSearch />
          </InputGroup.Text>
          <Form.Control
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </InputGroup>
        <div style={styles.statsBox}>
          <FaQuestionCircle /> Total Questions:{" "}
          <strong>{assessment.questions?.length || 0}</strong>
        </div>
      </div>

      {/* Question form */}
      <div style={styles.formSection}>
        <QuestionForm onSave={saveQuestion} initial={editQuestion} onCancel={() => setEditQuestion(null)} />
      </div>

      {/* Question list */}
      <ListGroup style={styles.listGroup}>
        {filteredQuestions.length === 0 ? (
          <div style={styles.emptyState}>
            <FaPlusCircle /> No questions found. Add one using the form above.
          </div>
        ) : (
          filteredQuestions.map((q) => (
            <ListGroup.Item
              key={q.id}
              style={styles.questionCard}
              className="d-flex justify-content-between align-items-start"
            >
              <div style={styles.questionContent}>
                <div style={styles.questionTitle}>
                  <FaQuestionCircle style={{ marginRight: "6px" }} />
                  {q.text}
                </div>
                <div style={styles.optionList}>
                  {q.options?.map((o, i) => (
                    <span key={i} style={styles.optionTag}>
                      {o.text} <span style={styles.optionScore}>({o.score})</span>
                    </span>
                  ))}
                </div>
              </div>
              <div style={styles.actionButtons}>
                <Button
                  size="sm"
                  variant="outline-warning"
                  className="me-2"
                  onClick={() => setEditQuestion(q)}
                >
                  <FaEdit /> Edit
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => confirmDelete(q)}>
                  <FaTrashAlt /> Delete
                </Button>
              </div>
            </ListGroup.Item>
          ))
        )}
      </ListGroup>

      {/* Delete confirmation modal */}
      <Modal show={showDelete} onHide={() => setShowDelete(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Question</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{selectedQ?.text}</strong>? This action cannot be
          undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelete(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={removeQuestion}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

/* Inline CSS */
const styles = {
  container: {
    backgroundColor: "#f8f9fa",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    marginTop: "20px",
  },
  header: {
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#343a40",
  },
  subHeader: {
    color: "#6c757d",
    marginBottom: "20px",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
    flexWrap: "wrap",
  },
  searchBar: {
    width: "320px",
  },
  statsBox: {
    color: "#495057",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  listGroup: {
    marginTop: "20px",
    borderRadius: "8px",
    overflow: "hidden",
  },
  questionCard: {
    backgroundColor: "#fff",
    padding: "15px 20px",
    borderBottom: "1px solid #e9ecef",
    transition: "all 0.3s ease",
  },
  questionCardHover: {
    backgroundColor: "#f1f3f5",
  },
  questionContent: {
    flex: 1,
  },
  questionTitle: {
    fontWeight: "600",
    color: "#212529",
    fontSize: "1.05rem",
  },
  optionList: {
    marginTop: "8px",
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  optionTag: {
    backgroundColor: "#e9ecef",
    borderRadius: "20px",
    padding: "3px 10px",
    fontSize: "0.85rem",
    color: "#495057",
  },
  optionScore: {
    color: "#0d6efd",
  },
  actionButtons: {
    display: "flex",
    gap: "8px",
  },
  emptyState: {
    textAlign: "center",
    color: "#6c757d",
    padding: "30px",
    fontStyle: "italic",
  },
  notFound: {
    textAlign: "center",
    marginTop: "50px",
    color: "#dc3545",
    fontWeight: "600",
  },
};
