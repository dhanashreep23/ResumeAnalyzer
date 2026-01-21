import React from "react";
import { Card, Button, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const items = [
  {
    title: "Strong summary",
    text: "Short 2–3 sentence summary highlighting your value.",
  },
  {
    title: "Keywords for ATS",
    text: "Include industry keywords from target job descriptions.",
  },
  {
    title: "Quantify achievements",
    text: "Add metrics where possible to show impact.",
  },
];

export default function SuggestionsCard() {
  const navigate = useNavigate();

  return (
    <Card
      className="card-shadow home-card text-start"
      style={{ width: "22rem", borderRadius: "14px" }}
    >
        <Card.Img variant="top" src="/image2.png" height={210} style={{ objectFit: 'cover', filter: 'brightness(0.95)' }} />
      <Card.Body>
        <Card.Title style={{ fontSize: "1.3rem", fontWeight: 800 }}>
          Suggestions
        </Card.Title>
        <Card.Text style={{ color: "var(--muted)", marginTop: 6 }}>
          Quick tips to improve your resume and pass ATS checks.
        </Card.Text>

        {/* <ListGroup variant="flush" className="mt-3">
          {items.map((it, idx) => (
            <ListGroup.Item
              key={idx}
              style={{ border: "none", paddingLeft: 0, paddingRight: 0 }}
            >
              <strong>{it.title}</strong>
              <div style={{ color: "var(--muted)", fontSize: ".92rem" }}>
                {it.text}
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup> */}

        <div className="mt-3 d-flex flex-column gap-2">
           
          <Button
            className="btn-primary w-100"
            onClick={() => navigate("/payment")}
          >
            View Suggestions
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
