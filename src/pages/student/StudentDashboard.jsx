import React, { useEffect, useState } from "react";
import { getAssessments, getResults } from "../../services/storage";
import AssessmentCard from "../../components/student/AssessmentCard";
import ResultCard from "../../components/student/ResultCard";
import { Row, Col, Card, InputGroup, FormControl, Button, Badge, Spinner } from "react-bootstrap";
import "../student/StudentDashboard.css";

export default function StudentDashboard() {
  const [assessments, setAssessments] = useState([]);
  const [results, setResults] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Simulate fetch/loading
  useEffect(() => {
    setTimeout(() => {
      setAssessments(getAssessments() || []);
      setResults(getResults() || []);
      setLoading(false);
    }, 500);
  }, []);

  const filteredAssessments = assessments.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  const recentResults = results.slice().reverse().slice(0, 5);

  return (
    <div className="student-dashboard-container">
      <div className="dashboard-header mb-4">
        <h2 className="text-primary fw-bold">🎓 Student Dashboard</h2>
        <p className="text-muted">Track your assessments, results, and progress easily.</p>
      </div>

      {/* Search Bar */}
      <Card className="p-3 mb-4 shadow-sm">
        <InputGroup>
          <FormControl
            placeholder="Search assessments by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="primary">Search</Button>
        </InputGroup>
      </Card>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" role="status" />
          <div className="mt-2 text-muted">Loading your dashboard...</div>
        </div>
      ) : (
        <Row>
          {/* Assessments Section */}
          <Col md={8}>
            <Card className="p-3 shadow-sm mb-4">
              <h5 className="mb-3 fw-semibold text-success">
                Available Assessments <Badge bg="secondary">{filteredAssessments.length}</Badge>
              </h5>
              {filteredAssessments.length === 0 ? (
                <div className="text-muted">No assessments found.</div>
              ) : (
                <div className="assessment-list">
                  {filteredAssessments.map((a) => (
                    <AssessmentCard key={a.id} assessment={a} />
                  ))}
                </div>
              )}
            </Card>
          </Col>

          {/* Results Section */}
          <Col md={4}>
            <Card className="p-3 shadow-sm">
              <h5 className="mb-3 fw-semibold text-info">Recent Results</h5>
              {recentResults.length === 0 ? (
                <div className="text-muted">No results yet. Start your first assessment!</div>
              ) : (
                <div className="result-list">
                  {recentResults.map((r) => (
                    <ResultCard
                      key={r.id}
                      result={r}
                      assessment={assessments.find((a) => a.id === r.assessmentId)}
                    />
                  ))}
                </div>
              )}
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
}
