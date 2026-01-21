import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function HomeResumeCard({ onUploadClick }) {
  const navigate = useNavigate();

  return (
    <Card className="card-shadow home-card text-start" style={{ width: '22rem', borderRadius: '14px' }}>
      <Card.Img variant="top" src="/image1.png" height={210} style={{ objectFit: 'cover', filter: 'brightness(0.95)' }} />
      <Card.Body>
        <h4 style={{ fontWeight: 800, marginBottom: 6 }}>Sign In to Build resume</h4>
        <p style={{ color: 'var(--muted)', marginTop: 6 }}>Upload your resume and get an instant score.</p>
        <div className="mt-3 d-flex flex-column gap-2">
          <Button className="btn-primary w-100" onClick={() => navigate('/upload-resume')}> Upload Resume</Button>
        </div>
      </Card.Body>
    </Card>

    // <Card className="card-shadow unlock-card text-start home-card" style={{ width: '22rem', borderRadius: '14px' }}>
    //       <Card.Img variant="top" src="/image1.png" height={210} style={{ objectFit: 'cover', filter: 'brightness(0.95)' }} />
    //       <Card.Body>
    //         <h4 style={{ fontWeight: 800, marginBottom: 6 }}>Build resume with us</h4>
    //         <p style={{ color: 'var(--muted)', marginTop: 6 }}>Unlock a guided resume builder with templates and ATS optimization.</p>
    
    //         {/* <ul style={{ color: 'var(--muted)', marginTop: 6 }}>
    //           <li>Industry-specific keyword suggestions</li>
    //           <li>Role-tailored summary templates</li>
    //           <li>Automatic scoring & ATS advice</li>
    //         </ul> */}
    
    //         <div className="mt-3 d-flex flex-column gap-2">
    //           <Button className="btn-primary w-100" onClick={() => navigate('/payment')}>Unlock & Build</Button>
    //         </div>
    //       </Card.Body>
    //     </Card>
  );
}
