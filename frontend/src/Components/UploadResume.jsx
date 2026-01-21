import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { uploadResume } from '../Service/ResumeService'
import { getId } from '../Service/IdService'
// import "../Score.css"

export default function UploadResume() {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(null);
  const [progress, setProgress] = useState(0);
  const [color, setColor] = useState("#ddd");
  const [feedback, setFeedback] = useState(null);
  const navigate = useNavigate();

  const fileInputRef = useRef(null);

  const updateColor = (value) => {
    if (value <= 40) setColor("#e63946"); // Red
    else if (value <= 70) setColor("#ffb703"); // Orange
    else setColor("#2a9d8f"); // Green
  };

  const animateScore = (target) => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setProgress(i);
      if (i >= target) clearInterval(interval);
    }, 15);
  };

  useEffect(() => {
    if (score !== null) {
      updateColor(score);
      animateScore(score);
    }
  }, [score]);

  async function submit() {
    if (!file) return toast.error('Select a PDF');

    setLoading(true);
    setProgress(0);

    try {
      const res = await uploadResume(file, getId());

      const serverScore = res?.data?.score ?? null;
      const serverFeedback = res?.data?.feedback || res?.data?.recommendations || null;

      setScore(serverScore);

      if (serverFeedback) {
        setFeedback(Array.isArray(serverFeedback) ? serverFeedback : [serverFeedback]);
      } else if (serverScore !== null) {
        const generated = [];
        if (serverScore <= 40) {
          generated.push('Start with a concise 2–3 sentence summary that highlights your top strengths.');
          generated.push('Add measurable achievements (numbers, percentages, timelines) to demonstrate impact.');
          generated.push('Include role-specific keywords and skills from job descriptions you want to apply to.');
          generated.push('Remove unrelated or low-impact details and keep formatting simple for ATS.');
        } else if (serverScore <= 70) {
          generated.push('Good structure — focus on quantifying more achievements and tightening your summary.');
          generated.push('Use targeted keywords for each role and list skills grouped by category.');
          generated.push('Shorten long paragraphs and use bullet points for clarity and scannability.');
        } else {
          generated.push('Strong resume — polish your summary for the target role and remove redundant items.');
          generated.push('Consider tailoring one version per role with role-specific keywords to pass ATS consistently.');
          generated.push('Highlight leadership, ownership and measurable outcomes where possible.');
        }
        setFeedback(generated);
      }

      // reset the form
      fileInputRef.current.value = null;
      setFile(null);

    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="card mx-auto p-4 my-4"
      style={{
        maxWidth: "760px",
        borderRadius: "14px",
        boxShadow: "0px 5px 18px rgba(0,0,0,0.1)",
        background: "#ffffff"
      }}
    >
      <h4
        className="card-title mb-4 text-center"
        style={{ fontWeight: "600", color: "#333" }}
      >
        Upload Resume (PDF)
      </h4>

      {/* File Input */}
      <input
        type="file"
        accept="application/pdf"
        ref={fileInputRef}
        className="form-control mb-3"
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
        onChange={(e) => {
          const chosenFile = e.target.files[0];
          setFile(chosenFile);
          setScore(null);
          setProgress(0);
          setFeedback(null);
        }}
      />

      {/* Upload Button */}
      <button
        className="btn btn-primary w-100"
        style={{
          padding: "10px",
          fontWeight: "500",
          borderRadius: "8px",
        }}
        onClick={submit}
        disabled={loading || !file}
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {/* Score Circle */}
      {score !== null && (
        <div
          className="d-flex justify-content-center"
          style={{ marginTop: "35px" }}
        >
          <div
            className="animated-circle"
            style={{
              border: `10px solid ${color}`,
              background: "#fff",
              boxShadow: "0 0 15px rgba(0,0,0,0.1)"
            }}
          >
            <span className="value">{progress}%</span>
            <div className="label">score</div>
          </div>
        </div>
      )}

      {/* Feedback / Recommendations */}
      {feedback && (
        <div style={{ marginTop: 24 }} className="card p-3 feedback-card">
          <div className="card-body">
            <h5 style={{ fontWeight: 800, marginBottom: 8 }}>Feedback & Suggestions</h5>
            <p className="muted-small">Based on the uploaded resume we detected this score — here are quick ways to improve.</p>

            <ul style={{ marginTop: 10, color: 'var(--text)' }}>
              {feedback.map((f, i) => (
                <li key={i} style={{ marginBottom: 8 }}>{f}</li>
              ))}
            </ul>

            <div className="d-flex gap-2 mt-3 justify-content-end">
              <button className="btn btn-outline-primary" onClick={() => navigate('/suggestions')}>View full suggestions</button>
              <button className="btn btn-primary" onClick={() => navigate('/payment')}>Unlock & Build</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
