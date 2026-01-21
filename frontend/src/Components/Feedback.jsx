import React from "react";
import {
  Container,
  Card,
  Form as BootstrapForm,
  Button,
  Row,
  Col,
} from "react-bootstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import { feedbackSchema } from "../schemas/FeedBackSchema";
import { Bounce, toast } from "react-toastify";
import { submitFeedback } from "../Service/FeedbackService";
import { getId } from "../Service/IdService";

export function Feedback() {
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await submitFeedback(values, getId());

      if (response.data.status === "Success") {
        resetForm();
        toast.success("Feedback Submitted Successfully", {
          position: "top-right",
          autoClose: 5000,
          theme: "light",
          transition: Bounce,
        });
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        toast.error(error.response.data.message, {
          position: "top-right",
          autoClose: 5000,
          theme: "light",
          transition: Bounce,
        });
      }
    }
  };

  return (
    <Container className="py-4">
      <Card className="mx-auto card-shadow" style={{ maxWidth: 980 }}>
        <Card.Body>
          <Row className="align-items-center">

            {/* IMAGE SECTION */}
            <Col md={5} className="text-center d-none d-md-block">
              <img
                src="/img6.png"
                alt="feedback"
                style={{ maxWidth: 400 }}
              />
            </Col>

            {/* FORM SECTION */}
            <Col md={7}>
              <h3>Feedback</h3>
              <br />

              <Formik
                initialValues={{ message: "" }}
                validationSchema={feedbackSchema}
                onSubmit={handleSubmit}
              >
                {({
                  errors,
                  touched,
                  dirty,
                  isValid,
                  handleChange,
                  values,
                }) => (
                  <FormikForm as={BootstrapForm}>
                    {/* TEXTAREA */}
                    <BootstrapForm.Group className="mb-3">
                      <BootstrapForm.Control
                        as={Field}
                        component="textarea"
                        rows={10}
                        name="message"
                        placeholder="Write your feedback..."
                        value={values.message}
                        onChange={handleChange}
                        isInvalid={touched.message && !!errors.message}
                      />

                      <BootstrapForm.Control.Feedback type="invalid">
                        <ErrorMessage name="message" />
                      </BootstrapForm.Control.Feedback>
                    </BootstrapForm.Group>

                    {/* BOTTOM ROW */}
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        We appreciate suggestions and bug reports.
                      </small>

                      <div>
                        <Button
                          variant="light"
                          className="me-2"
                          type="button"
                          onClick={() => {
                            values.message = "";
                          }}
                        >
                          Clear
                        </Button>

                        <Button
                          variant="primary"
                          type="submit"
                          disabled={!(dirty && isValid)}
                        >
                          Submit
                        </Button>
                      </div>
                    </div>
                  </FormikForm>
                )}
              </Formik>
            </Col>

          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
}
