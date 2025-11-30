import React, { useMemo } from "react";
import PropTypes from "prop-types";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Row, Col, Card } from "react-bootstrap";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28BFF"];

export default function AdminAnalytics({ results = [], assessments = [] }) {
  // average score per assessment
  const barData = useMemo(() => {
    if (!assessments || assessments.length === 0) return [];
    return assessments.map((a) => {
      const rel = results.filter((r) => String(r.assessmentId) === String(a.id));
      if (rel.length === 0) return { name: a.title || `#${a.id}`, avg: 0 };
      const totalScore = rel.reduce((s, r) => s + (r.score || 0), 0);
      const totalMax = rel.reduce((s, r) => s + (r.maxScore || 0), 0) || 1;
      return { name: a.title || `#${a.id}`, avg: Math.round((totalScore / totalMax) * 100) };
    });
  }, [assessments, results]);

  // score buckets for pie chart (based on individual result percentages)
  const pieData = useMemo(() => {
    const buckets = ["0-20", "21-40", "41-60", "61-80", "81-100"].map((k) => ({ name: k, value: 0 }));
    results.forEach((r) => {
      const pct = Math.round(((r.score || 0) / (r.maxScore || 1)) * 100);
      if (pct <= 20) buckets[0].value += 1;
      else if (pct <= 40) buckets[1].value += 1;
      else if (pct <= 60) buckets[2].value += 1;
      else if (pct <= 80) buckets[3].value += 1;
      else buckets[4].value += 1;
    });
    return buckets;
  }, [results]);

  return (
    <div>
      <Row>
        <Col md={7} style={{ minHeight: 260 }}>
          <Card style={{ height: "100%" }}>
            <Card.Body>
              <Card.Title style={{ fontWeight: 600 }}>Average Score per Assessment</Card.Title>
              <div style={{ width: "100%", height: 260 }}>
                <ResponsiveContainer>
                  <BarChart data={barData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis unit="%" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avg" fill="#0d6efd" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={5} style={{ minHeight: 260 }}>
          <Card style={{ height: "100%" }}>
            <Card.Body>
              <Card.Title style={{ fontWeight: 600 }}>Score Distribution</Card.Title>
              <div style={{ width: "100%", height: 260 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={40} outerRadius={80} label>
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

AdminAnalytics.propTypes = {
  results: PropTypes.array,
  assessments: PropTypes.array,
};
