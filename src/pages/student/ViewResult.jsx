import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { getResults, getAssessments } from "../../services/storage";
import { Card, Button, ProgressBar } from "react-bootstrap";

export default function ViewResult() {
  const { id } = useParams();
  const results = getResults() || [];
  const result = results.find((r) => String(r.id) === String(id));
  const assessments = getAssessments() || [];
  const assessment = assessments.find((a) => a.id === result?.assessmentId);

  const percentage = useMemo(() => {
    if (!result) return 0;
    return ((result.score / result.maxScore) * 100).toFixed(1);
  }, [result]);

  if (!result)
    return (
      <div className="not-found">
        <h3>⚠️ Result Not Found</h3>
        <p>We couldn’t find the result you’re looking for.</p>
        <Link to="/student/dashboard" className="back-btn">
          Back to Dashboard
        </Link>
        <style jsx>{`
          .not-found {
            text-align: center;
            padding: 40px;
          }
          .back-btn {
            display: inline-block;
            margin-top: 10px;
            padding: 8px 16px;
            background: #007bff;
            color: #fff;
            text-decoration: none;
            border-radius: 6px;
            transition: 0.3s;
          }
          .back-btn:hover {
            background: #0056b3;
          }
        `}</style>
      </div>
    );

  const recommendation = useMemo(() => {
    const rec = assessment?.recommendations?.find(
      (r) => percentage >= r.min && percentage <= r.max
    );
    return rec ? rec.text : "No specific recommendation found.";
  }, [assessment, percentage]);

  const getPerformanceLevel = () => {
    if (percentage >= 80) return "Excellent 🎯";
    if (percentage >= 60) return "Good 👍";
    if (percentage >= 40) return "Needs Improvement ⚙️";
    return "Poor 😞";
  };

  return (
    <div className="view-result-container">
      <Card className="result-card">
        <Card.Body>
          <div className="header-section">
            <h3>{assessment?.title || "Assessment Result"}</h3>
            <p className="taken-at">
              Taken on: {new Date(result.takenAt).toLocaleString()}
            </p>
          </div>

          <div className="score-section">
            <h4>
              Score:{" "}
              <span className="highlight">
                {result.score} / {result.maxScore}
              </span>
            </h4>
            <ProgressBar
              now={percentage}
              label={`${percentage}%`}
              variant={percentage >= 60 ? "success" : "warning"}
              className="mb-3"
              animated
            />
            <div className="performance">{getPerformanceLevel()}</div>
          </div>

          <div className="recommendation-section">
            <h5>Recommendation</h5>
            <p className="recommend-text">{recommendation}</p>
          </div>

          <div className="button-section">
            <Button as={Link} to="/student/dashboard" variant="primary">
              Back to Dashboard
            </Button>
          </div>
        </Card.Body>
      </Card>

      <style jsx>{`
        .view-result-container {
          padding: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: fadeIn 0.8s ease-in;
        }

        .result-card {
          max-width: 600px;
          width: 100%;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          border: none;
          border-radius: 15px;
          transition: 0.3s;
        }

        .result-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }

        .header-section {
          text-align: center;
          margin-bottom: 20px;
        }

        .taken-at {
          font-size: 0.9rem;
          color: #6c757d;
        }

        .highlight {
          color: #007bff;
          font-weight: bold;
        }

        .score-section {
          text-align: center;
          margin: 20px 0;
        }

        .performance {
          font-size: 1.2rem;
          font-weight: 600;
          margin-top: 10px;
          color: #28a745;
        }

        .recommendation-section {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 10px;
          margin-top: 20px;
        }

        .recommend-text {
          margin-top: 5px;
          font-style: italic;
          color: #495057;
        }

        .button-section {
          text-align: center;
          margin-top: 20px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
