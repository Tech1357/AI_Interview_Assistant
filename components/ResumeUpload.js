import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createCandidate } from "../redux/slices/CandidateSlice";
import { parseResume } from "../utils/parseResume";

export default function ResumeUpload() {
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const candidate = await parseResume(file);

      // Dispatch to Redux
      dispatch(createCandidate(candidate));

      setLoading(false);
      alert(`Resume uploaded successfully for ${candidate.name}`);
    } catch (err) {
      console.error(err);
      setError("Failed to parse resume. Make sure it's a valid PDF.");
      setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Upload Your Resume (PDF only)</h3>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => handleFile(e.target.files[0])}
      />
      {loading && <p>Parsing resume...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
