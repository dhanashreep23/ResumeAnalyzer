import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../Components/Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="skillify-footer">
      <Container>

        <Row className="mb-4">

          <Col md={4} className="mb-4 mb-md-0 footer-brand">
            
            <div>
              <h4 className="brand-name mt-3">Resume Analyzer</h4>
              <p className="footer-description">
                An AI-powered Resume Analyzer that helps users improve their resumes,
                score their skills, and become job-ready.
              </p>
            </div>
          </Col>

          {/* Quick Navigation Links */}
          <Col md={4} className="mb-4 mb-md-0" >
          <br />
            <h6 className="footer-title">Quick Links</h6>
            <ul className="list-unstyled small">
              <li className="mb-1">
                <a href="/" className="text-decoration-none text-light">Home</a>
              </li>
              <li className="mb-1">
                <a href="/about" className="text-decoration-none text-light">About</a>
              </li>
              <li className="mb-1">
                <a href="/contact" className="text-decoration-none text-light">Contact</a>
              </li>
              <li className="mb-1">
                <a href="/feedback" className="text-decoration-none text-light">Feedback</a>
              </li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={4}>
          <br />
            <h6 className="footer-title">Contact</h6>
            <ul className="footer-contact">
              <li><i className="bi bi-envelope" /> <a href="mailto:support@resume-analyzer.com">support@resume-analyzer.com</a></li>
              <li><i className="bi bi-telephone" /> +91 98765 43210</li>
              <li><i className="bi bi-geo-alt" /> Bangalore, India</li>
            </ul>
          </Col>

        </Row>

        <div className="footer-divider" />

        {/* Bottom Footer */}
        <Row>
          <Col className="text-center">
            <div className="footer-bottom">
              <p className="copyright">© {year} <strong>Resume Analyzer</strong> — All Rights Reserved</p>
             
            </div>
          </Col>
        </Row>

      </Container>
    </footer>
  );
}
