import React from "react";
import { Card } from "react-bootstrap";

export default function AdminDashboardCard({ title, value, icon, color = "#007bff" }) {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body className="d-flex align-items-center justify-content-between">
        <div>
          <div className="small text-muted">{title}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{value}</div>
        </div>
        <div style={{ fontSize: '1.8rem', color }}>{icon}</div>
      </Card.Body>
    </Card>
  );
}
