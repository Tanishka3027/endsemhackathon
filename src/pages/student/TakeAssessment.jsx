import React, { useEffect, useState, useCallback, useRef, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import QuestionCard from "../../components/assessment/QuestionCard";
import ProgressBar from "../../components/assessment/ProgressBar";
import Timer from "../../components/assessment/Timer";
import { getAssessments, saveResults, getResults } from "../../services/storage";
import { Button, Row, Col, Card, Modal, Badge } from "react-bootstrap";
import { AuthContext } from "../../contexts/AuthContext";

/**
 * Enhanced TakeAssessment page
 *
 * Features:
 * - Autosave to localStorage so user can resume
 * - Keyboard navigation: Left/Right arrows and number keys for options (A,B,C..)
 * - Question review sidebar (jump to question)
 * - Confirm modal before finishing
 * - Prevent accidental tab close with beforeunload
 * - Live tentative score preview
 * - Inline CSS only
 */

export default function TakeAssessment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext) || {};
  const uid = user?.id ?? "guest";

  const [assessment, setAssessment] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionIndex: optionIndex }
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [resumeAvailable, setResumeAvailable] = useState(false);

  const progressKey = `inprogress_assessment_${id}_user_${uid}`;
  const questionCount = assessment?.questions?.length || 0;
  const mountedRef = useRef(false);

  // load assessment + any saved progress
  useEffect(() => {
    const list = getAssessments() || [];
    const a = list.find((x) => String(x.id) === String(id));
    setAssessment(a || null);

    // check autosave
    const savedRaw = localStorage.getItem(progressKey);
    if (savedRaw) {
      try {
        const parsed = JSON.parse(savedRaw);
        if (parsed && parsed.answers) {
          setAnswers(parsed.answers);
          setIndex(parsed.index || 0);
          setResumeAvailable(true);
        }
      } catch (e) {
        // ignore parse errors
      }
    }
    setLoading(false);
    mountedRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // autosave answers to localStorage (debounced-ish)
  useEffect(() => {
    if (!mountedRef.current) return;
    const payload = { answers, index, savedAt: Date.now() };
    localStorage.setItem(progressKey, JSON.stringify(payload));
  }, [answers, index, progressKey]);

  // beforeunload warning when in-progress
  useEffect(() => {
    const handler = (e) => {
      if (Object.keys(answers).length > 0) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [answers]);

  // keyboard navigation
  const onKeyDown = useCallback(
    (e) => {
      if (!assessment) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setIndex((i) => Math.min(questionCount - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      } else {
        // number keys or letter keys: 1..9 or a,b,c
        const key = e.key.toLowerCase();
        // letters a,b,c...
        if (key >= "a" && key <= "z") {
          const idx = key.charCodeAt(0) - "a".charCodeAt(0);
          if (assessment.questions?.[index]?.options?.[idx]) {
            handleAnswer(idx);
          }
        } else if (!isNaN(Number(key))) {
          const n = Number(key);
          const idx = n - 1;
          if (idx >= 0 && assessment.questions?.[index]?.options?.[idx]) {
            handleAnswer(idx);
          }
        }
      }
    },
    [assessment, index, questionCount]
  );

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  if (loading) {
    return <div style={styles.center}>Loading…</div>;
  }

  if (!assessment) {
    return <div style={styles.center}>Assessment not found.</div>;
  }

  const total = questionCount;
  const answeredCount = Object.keys(answers).length;

  function handleAnswer(optIndex) {
    setAnswers((prev) => ({ ...prev, [index]: optIndex }));
  }

  function goNext() {
    setIndex((i) => Math.min(total - 1, i + 1));
  }
  function goPrev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function jumpTo(qIndex) {
    if (qIndex < 0 || qIndex >= total) return;
    setIndex(qIndex);
  }

  // compute tentative score (raw & max)
  const tentative = (() => {
    let score = 0,
      max = 0;
    (assessment.questions || []).forEach((q, qi) => {
      const sel = answers[qi];
      const opt = q.options?.[sel];
      if (opt) score += Number(opt.score || 0);
      const m = Math.max(...(q.options || []).map((o) => Number(o.score || 0)));
      max += m || 0;
    });
    const percent = max === 0 ? 0 : Math.round((score / max) * 100);
    return { score, max, percent };
  })();

  // finalize: save result and navigate
  const computeAndSave = () => {
    // quick confirm if some unanswered
    if (answeredCount < total) {
      if (!window.confirm("You have unanswered questions. Finish anyway?")) return;
    }

    const results = getResults() || [];
    const newId = (results[results.length - 1]?.id || 0) + 1;
    const result = {
      id: newId,
      assessmentId: assessment.id,
      score: tentative.score,
      maxScore: tentative.max,
      takenAt: Date.now(),
      answers,
      timeTaken: null,
      totalQuestions: total,
      correctAnswers: Object.values(answers).filter((sel, qi) => {
        const q = assessment.questions?.[qi];
        const opt = q?.options?.[sel];
        return opt && opt.score && Number(opt.score) > 0;
      }).length,
    };
    results.push(result);
    saveResults(results);
    // clear autosave for this assessment & user
    localStorage.removeItem(progressKey);
    navigate(`/student/result/${result.id}`);
  };

  const handleFinishClick = () => setShowConfirm(true);
  const handleConfirmFinish = () => {
    setShowConfirm(false);
    computeAndSave();
  };

  const handleCancelFinish = () => setShowConfirm(false);

  const handleResetProgress = () => {
    if (!window.confirm("Reset your saved progress for this assessment?")) return;
    localStorage.removeItem(progressKey);
    setAnswers({});
    setIndex(0);
    setResumeAvailable(false);
  };

  return (
    <div style={styles.wrapper}>
      <Modal show={showConfirm} onHide={handleCancelFinish} centered>
        <Modal.Header closeButton>
          <Modal.Title>Finish assessment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to finish? Your answers will be submitted and can't be changed.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCancelFinish}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleConfirmFinish}>
            Yes, finish
          </Button>
        </Modal.Footer>
      </Modal>

      <Row>
        {/* Main column: question + controls */}
        <Col md={8}>
          <Card style={styles.card}>
            <Card.Body>
              <div style={styles.headerRow}>
                <div>
                  <h4 style={styles.title}>{assessment.title}</h4>
                  <div style={styles.meta}>
                    <Badge bg="info" style={styles.badge}>Questions: {total}</Badge>{" "}
                    <Badge bg="secondary" style={styles.badge}>Time: {assessment.timeLimit || 0}s</Badge>{" "}
                    <Badge bg="light" text="dark" style={styles.badge}>Answered: {answeredCount}</Badge>
                  </div>
                </div>

                <div style={styles.topRight}>
                  <div style={styles.tentative}>
                    <div style={styles.tentativeLabel}>Estimated</div>
                    <div style={styles.tentativeScore}>{tentative.percent}%</div>
                  </div>
                  <div style={{ marginLeft: 12 }}>
                    <Timer seconds={assessment.timeLimit || 0} onTimeUp={computeAndSave} />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <ProgressBar
                  current={Math.min(index + 1, total)}
                  total={total}
                  showLabel
                  showSteps
                  onStepClick={(i) => jumpTo(i)}
                />
              </div>

              <div style={{ marginTop: 16 }}>
                <QuestionCard
                  question={assessment.questions[index]}
                  selectedIndex={answers[index]}
                  onAnswer={handleAnswer}
                  questionNumber={index + 1}
                  totalQuestions={total}
                />
              </div>

              <div style={styles.controlsRow}>
                <div>
                  <Button variant="secondary" onClick={goPrev} disabled={index === 0} style={styles.ctrlBtn}>
                    Previous
                  </Button>
                  {index < total - 1 ? (
                    <Button
                      variant="primary"
                      onClick={goNext}
                      disabled={answers[index] === undefined}
                      style={{ ...styles.ctrlBtn, marginLeft: 8 }}
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      variant="success"
                      onClick={handleFinishClick}
                      style={{ ...styles.ctrlBtn, marginLeft: 8 }}
                    >
                      Finish
                    </Button>
                  )}
                </div>

                <div style={styles.shortcuts}>
                  <small className="text-muted">Tip: Use ← → to navigate, A/B/C or 1/2/3 to answer</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Sidebar: question review + summary */}
        <Col md={4}>
          <Card style={styles.sideCard}>
            <Card.Body>
              <h5 style={styles.sideTitle}>Review & Summary</h5>

              <div style={styles.reviewGrid}>
                {(assessment.questions || []).map((q, qi) => {
                  const done = answers[qi] !== undefined;
                  return (
                    <button
                      key={qi}
                      onClick={() => jumpTo(qi)}
                      aria-label={`Question ${qi + 1} ${done ? "answered" : "unanswered"}`}
                      style={{
                        ...styles.qButton,
                        ...(done ? styles.qButtonDone : styles.qButtonPending),
                        ...(qi === index ? styles.qButtonActive : {}),
                      }}
                    >
                      {qi + 1}
                    </button>
                  );
                })}
              </div>

              <div style={styles.summary}>
                <div style={styles.summaryRow}>
                  <div>Total</div>
                  <div>{total}</div>
                </div>
                <div style={styles.summaryRow}>
                  <div>Answered</div>
                  <div>{answeredCount}</div>
                </div>
                <div style={styles.summaryRow}>
                  <div>Estimated Score</div>
                  <div>{tentative.percent}%</div>
                </div>

                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                  <Button variant="outline-secondary" size="sm" onClick={() => setIndex(0)}>
                    Start Over
                  </Button>
                  <Button variant="outline-danger" size="sm" onClick={handleResetProgress}>
                    Reset Progress
                  </Button>
                </div>

                {resumeAvailable && (
                  <div style={styles.resumeNote} className="mt-3">
                    You had saved progress — it was restored. Progress is autosaved locally.
                  </div>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

/* ===================== INLINE STYLES ===================== */
const styles = {
  wrapper: {
    padding: "20px",
  },
  center: {
    padding: "40px",
    textAlign: "center",
    color: "#6c757d",
  },
  card: {
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
  },
  sideCard: {
    borderRadius: "12px",
    position: "sticky",
    top: "20px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    margin: 0,
    fontSize: "1.25rem",
    fontWeight: 700,
  },
  meta: {
    marginTop: "6px",
  },
  topRight: {
    display: "flex",
    alignItems: "center",
  },
  badge: {
    marginRight: "6px",
  },
  tentative: {
    textAlign: "right",
    marginBottom: 6,
  },
  tentativeLabel: {
    fontSize: "0.75rem",
    color: "#6c757d",
  },
  tentativeScore: {
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "#0d6efd",
  },
  controlsRow: {
    marginTop: 18,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ctrlBtn: {
    borderRadius: "8px",
  },
  shortcuts: {
    color: "#6c757d",
    fontSize: "0.85rem",
  },

  // review grid
  reviewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(6, 1fr)",
    gap: 8,
    marginBottom: 12,
  },
  qButton: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #e9ecef",
    background: "#fff",
    cursor: "pointer",
    fontWeight: 600,
  },
  qButtonDone: {
    background: "linear-gradient(180deg,#e6f4ea,#d1e7dd)",
    borderColor: "#c3e6cb",
    color: "#0f5132",
  },
  qButtonPending: {
    background: "#fff",
    color: "#6c757d",
  },
  qButtonActive: {
    boxShadow: "0 4px 10px rgba(13,110,253,0.12)",
    transform: "scale(1.05)",
  },

  // summary
  summary: {
    marginTop: 12,
    borderTop: "1px dashed #e9ecef",
    paddingTop: 12,
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px 0",
    color: "#495057",
  },
  resumeNote: {
    marginTop: 10,
    fontSize: "0.85rem",
    color: "#6c757d",
    background: "#f8f9fa",
    padding: "8px",
    borderRadius: "8px",
  },
};
