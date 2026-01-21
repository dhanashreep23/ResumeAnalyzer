import React from "react";

import { Container, Card, Row, Col } from "react-bootstrap";

export function Contact() {
	return (
		<Container className="py-4">
			<Card className="p-4 card-shadow">
				<Row>
					
					<Col md={7}>
						<h3>Contact Us</h3>
						<br />
						<p className="text-muted" style={{ lineHeight: 1.7 }}>
							We're here to help — if you have questions about the service, have
							trouble uploading a resume, or would like help interpreting your
							score, contact our support team. We typically respond within one
							business day and aim to be as helpful and practical as possible.
						</p>
						<br />
						<ul className="list-unstyled" style={{ lineHeight: 1.7 }}>
							<li>
								<strong>Email:</strong> <a href="mailto:support@resume-analyzer.com">support@resume-analyzer.com</a>
							</li>
							<li>
								<strong>Phone:</strong> +91 98765 43210
							</li>
						</ul>
						<hr />
						<h6 style={{marginTop:"40px"}}>Office</h6>
						<address className="small text-muted">123 Startup Ave, Bangalore, India</address>
					</Col>

					<Col md={5} className="text-center">
						<img src="/img7.svg" alt="Contact" style={{ maxWidth: 420, maxHeight: 460 }} />
					</Col>
				</Row>
			</Card>
		</Container>
	);
}