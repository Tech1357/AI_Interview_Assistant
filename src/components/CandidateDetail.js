// src/components/CandidateDetail.js
import React from "react";

export default function CandidateDetail({ candidate, onClose }) {
  return (
    <div style={{ border: "1px solid gray", padding: 16 }}>
      <h3>Candidate Details: {candidate.name}</h3>
      <p><strong>Email:</strong> {candidate.email}</p>
      <p><strong>Phone:</strong> {candidate.phone}</p>

      <h4>Answers:</h4>
      {candidate.answers.length === 0 ? (
        <p>No answers submitted yet.</p>
      ) : (
        <ol>
          {candidate.answers.map((ans) => (
            <li key={ans.questionId}>
              <p><strong>Q:</strong> {ans.question}</p>
              <p><strong>A:</strong> {ans.answer}</p>
            </li>
          ))}
        </ol>
      )}

      <button onClick={onClose} style={{ marginTop: 10 }}>Close</button>
    </div>
  );
}
