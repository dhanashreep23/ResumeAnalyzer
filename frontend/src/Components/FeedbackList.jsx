import React, { useEffect, useState } from 'react'
import { getAllFeedback } from '../Service/FeedbackService';
import { Alert, Col, Container, Row, Table } from 'react-bootstrap';

export function FeedbackList() {
 const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedbacks = async () => {
    try {
      const response = await getAllFeedback();
      setFeedbacks(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchFeedbacks();
  }, []);


  return (
    <Container className="mt-4">
      <Row>
        <Col lg={12}>
          <Alert variant="success" className="text-center">
            View all the feedbacks here
          </Alert>
        </Col>
      </Row>
      {feedbacks.length === 0 ? (
        <h3>
          <Alert variant="warning" className="text-center">
            No feedback found
          </Alert>{" "}
        </h3>
      ) : (
        <Table
          bordered
          hover
          responsive
          className=" mt-3 text-center align-middle"
        >
          <thead className="">
            <tr>
                <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Feedback</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.map((feedback, index) => {
              return (
                <tr>
                  <td>{index + 1}</td>
                  <td>{feedback.name}</td>
                  <td>{feedback.email}</td>
                  <td>{feedback.message}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
