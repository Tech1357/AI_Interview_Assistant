// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import candidateReducer from "./slices/CandidateSlice";

export const store = configureStore({
  reducer: {
    candidate: candidateReducer,
  },
});
