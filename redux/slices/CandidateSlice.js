// src/redux/slices/CandidateSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  candidates: [], // list of all candidates
};

const candidateSlice = createSlice({
  name: "candidate",
  initialState,
  reducers: {
    // Add a new candidate after resume upload
    createCandidate: (state, action) => {
      state.candidates.push(action.payload);
    },

    // Add answer to a specific candidate
    addAnswer: (state, action) => {
      const { candidateId, questionId, question, answer } = action.payload;
      const candidate = state.candidates.find((c) => c.id === candidateId);
      if (candidate) {
        candidate.answers.push({ questionId, question, answer });
      }
    },

    // Set AI scores and final summary
    setScores: (state, action) => {
      const { candidateId, scores, finalScore, summary } = action.payload;
      const candidate = state.candidates.find((c) => c.id === candidateId);
      if (candidate) {
        candidate.scores = scores;
        candidate.finalScore = finalScore;
        candidate.summary = summary;
      }
    },

    // Optional: update candidate info
    updateCandidate: (state, action) => {
      const { id, updates } = action.payload;
      const candidate = state.candidates.find((c) => c.id === id);
      if (candidate) {
        Object.assign(candidate, updates);
      }
    },
  },
});

export const { createCandidate, addAnswer, setScores, updateCandidate } =
  candidateSlice.actions;

export default candidateSlice.reducer;
