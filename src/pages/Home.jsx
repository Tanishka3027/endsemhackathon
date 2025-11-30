import React from "react";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    {
      title: "Career Assessments",
      text: "Take tailored quizzes to discover your strengths and career alignment.",
      icon: "🎯",
    },
    {
      title: "Personalized Insights",
      text: "Get AI-based recommendations to guide your next professional steps.",
      icon: "💡",
    },
    {
      title: "Track Your Growth",
      text: "View your results, progress, and career path all in one dashboard.",
      icon: "📊",
    },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content text-center">
          <h1 className="title">Welcome to <span className="brand">Career Tool</span></h1>
          <p className="subtitle">
            Explore your potential. Take assessments, unlock insights, and
            plan your career with confidence.
          </p>
          <div className="cta-buttons">
            <Button as={Link} to="/login" size="lg" className="mx-2">
              Login
            </Button>
            <Button
              variant="outline-light"
              as={Link}
              to="/signup"
              size="lg"
              className="mx-2"
            >
              Signup
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="features-section">
        <h2 className="section-title text-center mb-4">
          Why Choose Career Tool?
        </h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <Card key={i} className="feature-card text-center">
              <div className="icon">{f.icon}</div>
              <Card.Body>
                <Card.Title>{f.title}</Card.Title>
                <Card.Text>{f.text}</Card.Text>
              </Card.Body>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section text-center">
        <h3>Ready to begin your journey?</h3>
        <p>Sign up today and take your first career assessment!</p>
        <Button as={Link} to="/signup" variant="primary" size="lg">
          Get Started 🚀
        </Button>
      </section>

      {/* Scoped CSS */}
      <style jsx>{`
        .home-container {
          font-family: 'Poppins', sans-serif;
          color: #212529;
          overflow-x: hidden;
        }

        .hero-section {
          background: linear-gradient(135deg, #007bff, #6610f2);
          color: #fff;
          padding: 100px 20px;
          text-align: center;
          border-bottom-left-radius: 80px;
          border-bottom-right-radius: 80px;
          animation: fadeIn 1s ease-in-out;
        }

        .title {
          font-size: 3rem;
          font-weight: 700;
        }

        .brand {
          color: #ffd700;
        }

        .subtitle {
          max-width: 700px;
          margin: 10px auto 30px;
          font-size: 1.2rem;
          opacity: 0.9;
        }

        .cta-buttons button {
          font-weight: 600;
          border-radius: 30px;
          transition: transform 0.3s ease;
        }

        .cta-buttons button:hover {
          transform: scale(1.05);
        }

        .features-section {
          padding: 60px 20px;
          background: #f8f9fa;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          justify-content: center;
          align-items: stretch;
          max-width: 1000px;
          margin: 0 auto;
        }

        .feature-card {
          border: none;
          border-radius: 20px;
          padding: 25px;
          background: #fff;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
        }

        .icon {
          font-size: 2.5rem;
          margin-top: 15px;
        }

        .cta-section {
          padding: 60px 20px;
          background: linear-gradient(135deg, #6610f2, #007bff);
          color: #fff;
        }

        .cta-section h3 {
          font-size: 2rem;
          margin-bottom: 10px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .title {
            font-size: 2.2rem;
          }

          .subtitle {
            font-size: 1rem;
          }

          .cta-buttons button {
            width: 100%;
            margin: 8px 0;
          }
        }
      `}</style>
    </div>
  );
}
