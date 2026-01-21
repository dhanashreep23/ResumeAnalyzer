import React from "react";
import { Container, Card, Row, Col, ListGroup } from "react-bootstrap";

export default function About() {
  return (
    <Container className="py-4">
      <Card className="card-shadow p-4">
        <Row>
          <Col md={8}>
            <h3>About Resume Analyzer</h3>
            <br />
            <p className="text-muted" style={{ lineHeight: 1.65 }}>
              Resume Analyzer is a lightweight, practical tool that helps job
              seekers turn a resume into interview opportunities. We scan and
              score uploaded resumes for format, clarity, and skills match, then
              provide actionable recommendations you can apply right away.
            </p>

            <p className="text-muted" style={{ marginTop: 12 }}>
              Our mission is to make resume feedback fast, unbiased, and easy to
              understand. This demo combines intuitive scoring with helpful
              suggestions so you can iterate quickly and improve your chances
              with recruiters and applicant tracking systems.
            </p>
          </Col>

          <Col md={4} className="text-center">
            <img src="/img3.jpg" alt="About" style={{ maxWidth: 400 }} />
          </Col>
        </Row>

        <hr />
        <div className="mt-3">
          <h5>Key features</h5>
          <ListGroup horizontal className="mt-2" style={{ gap: "10px" }}>
            <ListGroup.Item>Resume upload & scoring</ListGroup.Item>
            <ListGroup.Item>Skill matching</ListGroup.Item>
            <ListGroup.Item>Admin & user demo flows</ListGroup.Item>
          </ListGroup>
        </div>
      </Card>
    </Container>
  );
}
