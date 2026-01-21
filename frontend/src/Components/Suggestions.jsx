import React from 'react';
import { Container, Row, Col, Card, Button, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Skills.css';

export default function Suggestions() {
  const navigate = useNavigate();

  const suggestions = [
    {
      title: 'Strong summary',
      text: 'Start with a concise 2–3 sentence summary that highlights your top skills and what you deliver to employers.',
    },
    {
      title: 'Keywords for ATS',
      text: 'Review job descriptions and add industry keywords (tools, certifications, role names) so your resume passes ATS filters.',
    },
    {
      title: 'Quantify achievements',
      text: 'Whenever possible, add metrics to demonstrate impact (e.g. "increased conversions by 28%" or "reduced costs by $12K").',
    },
    {
      title: 'Relevant skills section',
      text: 'Group skills by category (Tools, Languages, Frameworks, Methodologies) and keep it focused to the role you are applying for.',
    },
  ];

  return (
    <Container className="my-5" style={{ maxWidth: '980px' }}>
      <Row className="justify-content-center">
        <Col xs={12} className="page-header">
          <div>
            <h1 className="title">Resume Suggestions</h1>
            <p className="page-sub">Actionable tips tailored to building an industry-ready resume — fast.</p>
          </div>
        </Col>

        <Col md={7} xs={12} className="mb-3">
          <Card className="card-shadow">
            <Card.Body>
              <Card.Title style={{ fontWeight: 700 }}>Top suggestions</Card.Title>
              <ListGroup variant="flush" className="mt-3">
                {suggestions.map((s, i) => (
                  <ListGroup.Item key={i} className="d-flex flex-column gap-2">
                    <div style={{ fontWeight: 700 }}>{s.title}</div>
                    <small style={{ color: 'var(--muted)' }}>{s.text}</small>
                  </ListGroup.Item>
                ))}
              </ListGroup>

              <div className="mt-4 d-flex justify-content-between align-items-center">
                <div>
                  <small className="muted-small">Want more tailored feedback?</small>
                </div>
                <div>
                  <Button className="btn-primary me-2" onClick={() => navigate('/upload-resume')}>Upload Resume</Button>
                  <Button className="btn-outline-primary" onClick={() => navigate('/')}>Back</Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={5} xs={12} className="mb-3">
          <Card className="card-shadow unlock-card" style={{ padding: '20px' }}>
            <h4 style={{ fontWeight: 800 }}>Build an industry-ready resume with us</h4>
            <p style={{ color: 'var(--muted)', marginTop: 6 }}>
              Unlock a guided resume builder that helps you structure, optimize, and tailor resumes across 30+ industries.
            </p>

            <ul style={{ color: 'var(--muted)' }}>
              <li>Industry-specific keyword suggestions</li>
              <li>Role-tailored summary templates</li>
              <li>Automatic scoring & ATS advice</li>
            </ul>

              <div className="mt-3">
              <Button className="btn-primary w-100" onClick={() => navigate('/payment')}>Unlock & Build</Button>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
