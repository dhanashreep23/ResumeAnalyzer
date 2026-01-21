import { loginUser } from "../Service/UserService";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import {
  Button,
  Col,
  Container,
  Form as BootstrapForm,
  Row,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Bounce, toast } from "react-toastify";
import { loginSchema } from '../schemas/LoginSchemas';
import { storeId } from "../Service/IdService";
import { storeToken } from "../Service/TokenService";
import { storeRole } from "../Service/RoleService";
// import './Login.css';

export function Login() {
  const navigate = useNavigate();

  // Styling handled in Login.css (auth-page, auth-card, auth-illustration)


  const handleSubmit = async (values) => {
    try {
      const response = await loginUser(values);
      if (response.data !== null) {
        storeToken(response.data.jwt);
        storeRole(response.data.role);
        storeId(response.data.id);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message, {
        position: "top-right",
        autoClose: 4000,
        theme: "light",
        transition: Bounce,
      });
    }
  };

  return (
    <div className="auth-page">
      <Container className="auth-card">
        <Row className="justify-content-center align-items-center">
          
          {/* Left Image Section */}
          <Col lg={5} className="mb-4 text-center">
            <img src="img4.svg" alt="login" className="auth-illustration" />
          </Col>

          {/* Form Section */}
          <Col lg={4}>
            <div>
              <h2 className="auth-heading">Welcome Back</h2>
              <br />

              <Formik
                initialValues={{ email: "", password: "" }}
                validationSchema={loginSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, dirty, isValid, handleChange, values }) => (
                  <FormikForm as={BootstrapForm}>
                    {/* Email */}
                    <BootstrapForm.Group className="mb-3">
                      <BootstrapForm.Label>Email address</BootstrapForm.Label>
                      <BootstrapForm.Control
                        as={Field}
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        onChange={handleChange}
                        value={values.email}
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
                        name="password"
                        placeholder="Enter password"
                        onChange={handleChange}
                        value={values.password}
                        isInvalid={touched.password && errors.password}
                      />
                      <BootstrapForm.Control.Feedback type="invalid">
                        <ErrorMessage name="password" />
                      </BootstrapForm.Control.Feedback>
                    </BootstrapForm.Group>

                    {/* Submit */}
                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100"
                      disabled={!(dirty && isValid)}
                    >
                      Login
                    </Button>
                  </FormikForm>
                )}
              </Formik>

              {/* Register Link */}
              <p className="mt-3">
                New user?{' '}
                <button className="auth-register-link" onClick={() => navigate("/register")}>Register</button>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
