// src/components/Dashboard.js
import React, { useState } from "react";
import { useSelector } from "react-redux";
import CandidateDetail from "./CandidateDetail";

export default function Dashboard() {
  const candidates = useSelector((state) => state.candidate.candidates);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  if (candidates.length === 0) return <p>No candidates yet.</p>;

  return (
    <div>
      <h2>Candidate List</h2>
      <table border="1" cellPadding="8" style={{ marginBottom: 20 }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>
                <button onClick={() => setSelectedCandidate(c)}>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedCandidate && (
        <CandidateDetail
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
}
