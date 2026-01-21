import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeResumeCard from './HomeResumeCard';
import SuggestionsCard from './SuggestionsCard';
import UnlockBuildCard from './UnlockBuildCard';
import "bootstrap/dist/css/bootstrap.min.css";
import { Col, Container, Image, Row } from "react-bootstrap";
import { getRole } from "../Service/RoleService";
import { ROLES } from "../constants/RoleConstant";
import { getId } from "../Service/IdService";
import { getUserById } from "../Service/UserService";

export default function Dashboard() {
  const navigate = useNavigate();
  const id = getId();
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetchUserById();
  }, []);

  const fetchUserById = async () => {
    try {
      const response = await getUserById(id);
      setUser(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // user will navigate from the cards themselves (Upload / Suggestions / Unlock)

  // Common page styles
  const pageStyle = {
    minHeight: "100vh",
    paddingTop: "50px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  };

  // Admin dashboard box
  const adminCardStyle = {
    margin: "auto",
    background: "white",
    padding: "35px",
    borderRadius: "15px",
    maxWidth: "650px",
    boxShadow: "0px 5px 20px rgba(0,0,0,0.12)",
  };

  return (
    <div style={pageStyle}>
      {getRole() === ROLES.ADMIN ? (
        // ------------------ ADMIN DASHBOARD ------------------
        <Container style={adminCardStyle}>
          <h1
            className="mt-3 text-center"
            style={{
              fontWeight: "700",
              color: "#2c3e50",
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
            }}
          >
            Hello, {user.name}
          </h1>

          {/* <Image
            src={`images/${user.name}.jpg`}
            roundedCircle
            style={{
              height: "16rem",
              width: "16rem",
              objectFit: "cover",
              border: "5px solid #fff",
              boxShadow: "0px 0px 25px rgba(0,123,255,0.5)",
              display: "block",
              margin: "0 auto",
            }}
          /> */}

          <h5
            className="text-center mt-4"
            style={{
              color: "#444",
              fontWeight: "500",
              fontSize: "1.1rem",
            }}
          >
            Email: {user.email}
          </h5>
        </Container>
      ) : (
        // ------------------ USER DASHBOARD ------------------
        <Row className="text-center justify-content-center w-100 mt-5 g-3">
          <Col md={4} xs={12} className="d-flex justify-content-center">
            <HomeResumeCard />
          </Col>

          <Col md={4} xs={12} className="d-flex justify-content-center">
            <SuggestionsCard />
          </Col>

          <Col md={4} xs={12} className="d-flex justify-content-center">
            <UnlockBuildCard />
          </Col>
        </Row>
      )}
    </div>
  );
}
