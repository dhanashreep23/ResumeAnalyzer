import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  Button,
  Col,
  Form as BootstrapForm,
  Row,
} from "react-bootstrap";
import { Bounce, toast } from "react-toastify";
import { registerUser } from "../Service/UserService";
import { registerSchema } from "../schemas/RegisterSchema";
import { useNavigate } from "react-router-dom";
// import './Register.css';

export function Register() {
  const navigate = useNavigate();

  // Styling handled by Register.css (auth-page, auth-card, register-illustration)

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await registerUser(values);
      if (response.data.status === "Success") {
        toast.success("User Added", { transition: Bounce,theme:"light" });
        resetForm();
        navigate("/login");
      }
    } catch (error) {
      toast.error("Something went wrong", { transition: Bounce ,theme:"light"});
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Row className="align-items-center">

          {/* LEFT COLUMN → IMAGE */}
          <Col lg={6} className="text-center">
            <img src="img2.svg" alt="register" className="register-illustration" />
          </Col>

          {/* RIGHT COLUMN → FORM */}
          <Col lg={6}>
            <h2 className="register-heading">Create an Account</h2>
            <br />

            <Formik
              initialValues={{
                name: "",
                email: "",
                password: "",
              }}
              validationSchema={registerSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, dirty, isValid }) => (
                <BootstrapForm as={Form}>
                  
                  {/* Name */}
                  <BootstrapForm.Group className="mb-3">
                    <BootstrapForm.Label>Name</BootstrapForm.Label>
                    <BootstrapForm.Control
                      as={Field}
                      type="text"
                      placeholder="Enter name"
                      name="name"
                      isInvalid={touched.name && errors.name}
                    />
                    <BootstrapForm.Control.Feedback type="invalid">
                      <ErrorMessage name="name" />
                    </BootstrapForm.Control.Feedback>
                  </BootstrapForm.Group>

                  {/* Email */}
                  <BootstrapForm.Group className="mb-3">
                    <BootstrapForm.Label>Email</BootstrapForm.Label>
                    <BootstrapForm.Control
                      as={Field}
                      type="email"
                      placeholder="Enter email"
                      name="email"
                      isInvalid={touched.email && errors.email}
                    />
                    <BootstrapForm.Control.Feedback type="invalid">
                      <ErrorMessage name="email" />
                    </BootstrapForm.Control.Feedback>
                  </BootstrapForm.Group>

                  {/* Password */}
                  <BootstrapForm.Group className="mb-3">
                    <BootstrapForm.Label>Password</BootstrapForm.Label>
                    <BootstrapForm.Control
                      as={Field}
                      type="password"
                      placeholder="Enter password"
                      name="password"
                      isInvalid={touched.password && errors.password}
                    />
                    <BootstrapForm.Control.Feedback type="invalid">
                      <ErrorMessage name="password" />
                    </BootstrapForm.Control.Feedback>
                  </BootstrapForm.Group>

                  {/* Register Button */}
                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100"
                    disabled={!(dirty && isValid)}
                  >
                    Register
                  </Button>
                </BootstrapForm>
              )}
            </Formik>

            {/* Login Redirect */}
            <p className="mt-3 text-center">
              Already have an account?{' '}
              <button className="auth-register-link" onClick={() => navigate("/login")}> Login</button>
            </p>
          </Col>
        </Row>
      </div>
    </div>
  );
}
