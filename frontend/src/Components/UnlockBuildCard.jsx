import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function UnlockBuildCard() {
  const navigate = useNavigate();

  return (
    <Card className="card-shadow unlock-card text-start home-card" style={{ width: '22rem', borderRadius: '14px' }}>
      <Card.Img variant="top" src="/image3.png" height={210} style={{ objectFit: 'cover', filter: 'brightness(0.95)' }} />
      <Card.Body>
        <h4 style={{ fontWeight: 800, marginBottom: 6 }}>Build resume with us</h4>
        <p style={{ color: 'var(--muted)', marginTop: 6 }}>Unlock a guided resume builder with templates and ATS optimization.</p>

        {/* <ul style={{ color: 'var(--muted)', marginTop: 6 }}>
          <li>Industry-specific keyword suggestions</li>
          <li>Role-tailored summary templates</li>
          <li>Automatic scoring & ATS advice</li>
        </ul> */}

        <div className="mt-3 d-flex flex-column gap-2">
          <Button className="btn-primary w-100" onClick={() => navigate('/payment')}>Unlock & Build</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
