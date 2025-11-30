import React, { useState, useMemo } from "react";
import { Container, Row, Col, Card, Badge, Modal, Button, Form, InputGroup } from "react-bootstrap";

const CAREERS = [
  {
    id: "se",
    title: "Software Engineer",
    summary: "Design and build software applications. Strong in algorithms, data structures, and system design.",
    skills: ["Programming", "Algorithms", "Debugging", "System Design"],
    responsibilities: [
      "Design and implement features",
      "Participate in code reviews",
      "Debug and improve performance",
    ],
    education: "BSc in Computer Science or related field",
    avgSalary: "$90k - $140k",
  },
  {
    id: "ds",
    title: "Data Scientist",
    summary: "Analyze and model data to inform product decisions and build ML models.",
    skills: ["Statistics", "Python", "Machine Learning", "Data Visualization"],
    responsibilities: ["Explore data and build models", "Communicate insights to stakeholders"],
    education: "BSc / MSc in Statistics, CS, or related field",
    avgSalary: "$95k - $150k",
  },
  {
    id: "ux",
    title: "UX / Product Designer",
    summary: "Design intuitive user experiences, prototype and iterate on interfaces.",
    skills: ["User Research", "Prototyping", "Figma", "Interaction Design"],
    responsibilities: ["Run user research", "Create wireframes and prototypes"],
    education: "Portfolio demonstrating design work",
    avgSalary: "$70k - $120k",
  },
  {
    id: "pm",
    title: "Product Manager",
    summary: "Define product strategy, prioritize features, and coordinate cross-functional teams.",
    skills: ["Roadmapping", "Stakeholder Mgmt", "Analytics", "Communication"],
    responsibilities: ["Define roadmap", "Prioritize features based on impact", "Coordinate teams"],
    education: "Experience shipping products; degree in any relevant field",
    avgSalary: "$85k - $140k",
  },
  {
    id: "devops",
    title: "DevOps Engineer",
    summary: "Bridge development and operations to automate deployment, scaling and monitoring of systems.",
    skills: ["CI/CD", "Docker", "Kubernetes", "Scripting", "Cloud"],
    responsibilities: ["Build deployment pipelines", "Manage infrastructure as code", "Improve reliability and observability"],
    education: "BSc in CS or related field; hands-on infra experience",
    avgSalary: "$95k - $160k",
  },
  {
    id: "cyber",
    title: "Cybersecurity Analyst",
    summary: "Protect systems and data by identifying vulnerabilities and responding to incidents.",
    skills: ["Security Monitoring", "Incident Response", "Network Security", "Forensics"],
    responsibilities: ["Monitor and triage alerts", "Perform vulnerability assessments", "Investigate incidents"],
    education: "Certifications (e.g., Security+, CISSP) helpful; degree in security/CS",
    avgSalary: "$70k - $130k",
  },
  {
    id: "qa",
    title: "QA / Test Engineer",
    summary: "Ensure product quality through automated and manual testing and close collaboration with dev teams.",
    skills: ["Test Automation", "Selenium", "Cypress", "API Testing", "Test Design"],
    responsibilities: ["Design test plans", "Create automated test suites", "Report and verify bug fixes"],
    education: "BSc in CS or testing experience; knowledge of test frameworks",
    avgSalary: "$60k - $110k",
  },
  {
    id: "dataeng",
    title: "Data Engineer",
    summary: "Design and maintain data pipelines, ETL processes and data warehouses for analytics and ML.",
    skills: ["SQL", "Python/Scala", "ETL", "Spark", "Data Modeling"],
    responsibilities: ["Build data pipelines", "Optimize ETL jobs", "Ensure data quality and availability"],
    education: "BSc in CS/Engineering; experience with distributed systems",
    avgSalary: "$95k - $150k",
  },
  {
    id: "cloud",
    title: "Cloud Architect",
    summary: "Design cloud solutions and architectures for scalability, cost-efficiency and security.",
    skills: ["AWS/Azure/GCP", "Architecture", "Networking", "Security"],
    responsibilities: ["Design cloud architecture", "Advise on migrations", "Define best practices"],
    education: "Experience with cloud platforms; architecture experience",
    avgSalary: "$120k - $200k",
  },
  {
    id: "ba",
    title: "Business Analyst",
    summary: "Translate business needs into product requirements and measure outcomes with analytics.",
    skills: ["Requirements Gathering", "SQL", "Stakeholder Engagement", "Analytics"],
    responsibilities: ["Elicit requirements", "Define success metrics", "Support product decisions"],
    education: "Degree in business/analytics or equivalent experience",
    avgSalary: "$60k - $100k",
  },
  {
    id: "ai",
    title: "AI / ML Researcher",
    summary: "Research and develop machine learning models and experiments for novel product features.",
    skills: ["Machine Learning", "Research", "Python", "TensorFlow/PyTorch"],
    responsibilities: ["Prototype models", "Conduct experiments", "Publish or integrate research"],
    education: "MSc/PhD in ML, CS, or related field often required",
    avgSalary: "$110k - $200k",
  },
  {
    id: "techwriter",
    title: "Technical Writer",
    summary: "Create clear documentation, tutorials and developer guides to help users and engineers.",
    skills: ["Technical Writing", "API Docs", "Markdown", "Attention to Detail"],
    responsibilities: ["Write and maintain docs", "Work with engineers to clarify concepts", "Produce tutorials"],
    education: "Strong writing background; technical familiarity with software products",
    avgSalary: "$55k - $95k",
  },
  {
    id: "uxr",
    title: "UX Researcher",
    summary: "Plan and run research to understand user needs and inform design decisions.",
    skills: ["User Research", "Interviewing", "Usability Testing", "Analysis"],
    responsibilities: ["Plan studies", "Synthesize insights", "Recommend product changes"],
    education: "Background in HCI, psychology or design; portfolio of studies",
    avgSalary: "$70k - $120k",
  },
  {
    id: "sysadmin",
    title: "Systems Administrator",
    summary: "Manage servers, networks, and system health to keep services running smoothly.",
    skills: ["Linux", "Networking", "Scripting", "Monitoring"],
    responsibilities: ["Manage system updates", "Monitor uptime and performance", "Respond to incidents"],
    education: "Practical experience with server administration and networking",
    avgSalary: "$55k - $95k",
  },
];

export default function Careers() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAREERS;
    return CAREERS.filter((c) => {
      return (
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.skills.join(" ").toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <Container style={{ marginTop: 20 }}>
      <h2 style={{ marginBottom: 12 }}>Career Options</h2>
      <p style={{ color: '#6c757d' }}>Browse career paths, required skills, responsibilities and typical salary ranges.</p>

      <InputGroup className="mb-3">
        <Form.Control
          placeholder="Search careers, skills, or keywords..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button variant="outline-secondary" onClick={() => setQuery("")}>Clear</Button>
      </InputGroup>

      <Row xs={1} md={2} lg={3} className="g-3">
        {filtered.map((c) => (
          <Col key={c.id}>
            <Card className="h-100 shadow-sm" role="button" onClick={() => setSelected(c)}>
              <Card.Body>
                <Card.Title style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {c.title}
                  <Badge bg="secondary">Suggested</Badge>
                </Card.Title>
                <Card.Text style={{ color: '#495057' }}>{c.summary}</Card.Text>
                <div style={{ marginTop: 12 }}>
                  {c.skills.map((s) => (
                    <Badge bg="light" text="dark" key={s} style={{ marginRight: 6, marginBottom: 6 }}>{s}</Badge>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={!!selected} onHide={() => setSelected(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{selected?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p style={{ color: '#495057' }}>{selected?.summary}</p>

          <h6>Key Skills</h6>
          <div style={{ marginBottom: 10 }}>
            {(selected?.skills || []).map((s) => (
              <Badge bg="light" text="dark" key={s} style={{ marginRight: 6, marginBottom: 6 }}>{s}</Badge>
            ))}
          </div>

          <h6>Responsibilities</h6>
          <ul>
            {(selected?.responsibilities || []).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <p><strong>Typical education:</strong> {selected?.education}</p>
          <p><strong>Average salary:</strong> {selected?.avgSalary}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelected(null)}>Close</Button>
          <Button variant="primary" onClick={() => {
            // placeholder: would navigate to a deeper resource or save preference
            setSelected(null);
          }}>I'm interested</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
