import React from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { removeId } from "../Service/IdService";
import { getToken, removeToken } from "../Service/TokenService";
import { getRole, removeRole } from "../Service/RoleService";
import { ROLES } from "../constants/RoleConstant";
export function NavBar() {
  const navigate = useNavigate();

  const handleClick = ()=>{
    removeId();
    removeToken();
    removeRole();
    navigate("/");
  }

  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg" className="custom-navbar shadow-lg">
      <Container>
        <Navbar.Brand 
        onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}>
            <h2 className="navbar-brand-text">ResumeAnalyzer</h2>    
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto custom-nav-links">

              {getToken()
              ?
                <>
                
                  {ROLES.ADMIN === getRole()
                  
                  ?
                    <>
                      <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                        Home
                      </NavLink>
                      <NavLink to="/about" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                        About
                      </NavLink>
                      <NavLink to="/contact" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                        Contact
                      </NavLink>
                      <NavLink to="/feedback-list" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                         FeedbackList
                      </NavLink>
                      <NavLink to="/skill-list" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                         Skills
                      </NavLink>
                      <NavLink to="/user-list" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                         Users
                      </NavLink>
                    </>
                  :
                    <>
                      <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                        Home
                      </NavLink>
                      <NavLink to="/about" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                        About
                      </NavLink>
                      <NavLink to="/contact" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                        Contact
                      </NavLink>
                      <NavLink to="/feedback" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                        Feedback
                      </NavLink>
                      <NavLink to="/suggestions" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                        Suggestions
                      </NavLink>
                    </>

                  }

                </>
              :
              <>
              <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                Home
              </NavLink>
              <NavLink to="/about" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                About
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                Contact
              </NavLink>
              <NavLink to="/login" className={({ isActive }) =>isActive ? "nav-link active" : "nav-link"}>
                Login
              </NavLink>
              </>
              }
          
          </Nav>
          {getToken()?
          <Button onClick={handleClick}>Logout</Button>
          :null
        }
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
