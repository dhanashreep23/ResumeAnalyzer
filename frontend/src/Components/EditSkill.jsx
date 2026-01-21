import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { getSkillById, updateSkill } from '../Service/SkillService';
import { toast } from 'react-toastify';

export function EditSkill() {
    const [skill, setSkill] = useState("");
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
    fetchSkill();
  }, []);

  const fetchSkill = async()=>{
    try {
        const response = await getSkillById(id);
        if (response.data.status === "Success") {
        setSkill(response.data.message);
        }
    } catch (error) {
        console.log(error);
    }
  }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!skill.trim()) {
          toast.error("Skill cannot be empty!");
          return;
        }
    
        try{
          await updateSkill(id,skill);
          toast.success("Skill added successfully!");
          setSkill("");
          navigate("/skill-list")
        } catch (error) {
          toast.error("Failed to add skill!");
        }
      };

  return (
    <div className="container mt-4" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-3">Update Skill</h3>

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

        <button type="submit" className="btn btn-primary w-100">
          Update Skill
        </button>
        
      </form>
    </div>
  )
}
