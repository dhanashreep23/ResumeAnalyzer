import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Payment(){
  const navigate = useNavigate();

  const handleProceed = () => {
    // For now, we navigate to upload-resume after 'payment' as a placeholder
    // In a real app this would integrate with a payment provider and create an order
    navigate('/upload-resume');
  }

  return (
    <Container style={{ maxWidth: 980 }} className="my-5">
      <Row className="justify-content-center">
        <Col xs={12} className="page-header">
          <div>
            <h1 className="title">Unlock & Build — Payment</h1>
            <p className="page-sub">Secure checkout for our resume building tools — one-time payment for full guided builder access.</p>
          </div>
        </Col>

        <Col md={8} xs={12}>
          <Card className="card-shadow p-3">
            <Card.Body>
              <h3 style={{ fontWeight: 800 }}>Resume Builder — One-time access</h3>
              <p style={{ color: 'var(--muted)' }}>Get step-by-step guidance, industry keyword suggestions, and downloadable ATS-optimized resumes.</p>

              <ul style={{ color: 'var(--muted)' }}>
                <li>Industry templates (Software / Finance / Design / Operations)</li>
                <li>ATS testing & keyword recommendations</li>
                <li>Tailored summary & achievements generator</li>
                <li>Export as PDF (downloadable) and resume score improvement reports</li>
              </ul>

              <div className="d-flex gap-3 justify-content-end mt-4">
                <Button className="btn-outline-primary" onClick={() => navigate(-1)}>Back</Button>
                <Button className="btn-primary" onClick={handleProceed}>Pay $9 — Unlock Builder</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
