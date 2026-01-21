import { useState, useEffect } from "react";
import {
  Alert,
  Button,
  Col,
  Container,
  Row,
  Modal,
  Table,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Bounce, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { deleteSkill, getSkills } from "../Service/SkillService";
// import "../Components/Skills.css";
export function Skills() {
  const [skills, setSkills] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const navigate = useNavigate();

  const fetchSkills = async () => {
    try {
      const response = await getSkills();
      setSkills(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchSkills();
  }, []);

  const hideConfirmation = () => {
    setShowConfirmation(false);
  };

  const showSuccessToast = () => {
    toast.success("Skill deleted", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  const showErrorToast = () => {
    toast.error("Skill deletion failed", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      transition: Bounce,
    });
  };

  const handleSkillDelete = async () => {
    try {
      if (selectedSkill) {
        const response = await deleteSkill(selectedSkill.id);
        if (response.status === 200) {
          showSuccessToast();
          const remainingSkill = skills.filter((s) => {
            return s.id !== selectedSkill.id;
          });
          setSkills(remainingSkill);
        }
      }
    } catch (error) {
      console.log(error);
      if (error.response.status === 500) {
        showErrorToast();
      }
    } finally {
      setShowConfirmation(false);
    }
  };

  return (
    <Container className="userlist-container mt-4">
      <Row className="mt-3 justify-content-center">
        <Col lg={8} className="">
          <Alert variant="success" className="text-center">
            View all the skills here
          </Alert>
        </Col>
      </Row>
      {skills.length === 0 ? (
        <h3>
          <Alert variant="warning" className="text-center">
            No skills found
          </Alert>{" "}
        </h3>
      ) : (
        <Row className="mt-3 justify-content-center">

        <Col lg={8} className="">
        <Table
          bordered
          hover
          responsive
          className=" mt-3 text-center align-middle"
        >
          <thead className="">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill, index) => {
                return (
                <tr>
                  <td>{index + 1}</td>
                  <td>{skill.name}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      className="action-button delete-btn px-5"
                      onClick={() => {
                        setShowConfirmation(true);
                        setSelectedSkill(skill);
                      }}
                    >
                      Delete
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      className="action-button edit-btn ms-5 px-5"
                      onClick={() => {
                        navigate(`/edit-skill/${skill.id}`);
                      }}
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        </Col>
        </Row>
      )}
      <Row className="mt-3 justify-content-center">
  <Col lg={8} className="d-flex justify-content-center">
      <Button
        variant="success"
        className="action-button edit-btn w-100"
        onClick={() => {
            navigate(`/add-skill`);
        }}
        >
        Add New Skills
      </Button>
    </Col>
    </Row>
      <Modal show={showConfirmation} onHide={hideConfirmation}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure, you want to delete the{" "}
          <strong>{selectedSkill ? selectedSkill.name : ""}</strong> ?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={hideConfirmation}>
            No
          </Button>
          <Button variant="danger" onClick={handleSkillDelete}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
