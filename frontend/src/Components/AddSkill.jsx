import React, { useState } from "react";
import { toast } from "react-toastify";
import { addSkill } from "../Service/SkillService";
import { useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";

export function AddSkill() {
  const [skill, setSkill] = useState("");
  const navigate = useNavigate();

  const handleClick = ()=>{
    navigate("/skill-list");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!skill.trim()) {
      toast.error("Skill cannot be empty!");
      return;
    }

    try {
      await addSkill(skill);
      toast.success("Skill added successfully!");
      setSkill("");
    } catch (error) {
      toast.error("Failed to add skill!");
    }
  };

  return (
    <Container style={{alignContent:"center",background:"#ddddddff",marginTop:"20px", padding:"20px", borderRadius:"10px", maxWidth:"500px"}}>
    <div className="container mt-4" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-3">Add Skill</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label>Skill Name</label>
          <input
            type="text"
            className="form-control"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="e.g. Java, React"
          />
        </div>

        <button type="submit" className="btn btn-success w-100 mt-4">
          Add Skill
        </button>
        
      </form>
      <button type="submit" className="btn btn-primary w-100 mt-4" onClick={handleClick}>
          Back
      </button>
    </div>
    </Container>
  );
}
