// src/components/Chat.js
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAnswer } from "../redux/slices/CandidateSlice";

// Sample questions (2 easy, 2 medium, 2 hard)
const QUESTIONS = [
  { id: 1, text: "Explain what is React?", difficulty: "easy", time: 20 },
  { id: 2, text: "What is Node.js?", difficulty: "easy", time: 20 },
  { id: 3, text: "Explain Redux workflow.", difficulty: "medium", time: 60 },
  { id: 4, text: "How do you handle async in JS?", difficulty: "medium", time: 60 },
  { id: 5, text: "Explain event loop in Node.js.", difficulty: "hard", time: 120 },
  { id: 6, text: "How would you optimize a React app?", difficulty: "hard", time: 120 },
];

export default function Chat({ candidateId }) {
  const dispatch = useDispatch();
  const candidate = useSelector((state) =>
    state.candidate.candidates.find((c) => c.id === candidateId)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [timer, setTimer] = useState(QUESTIONS[0].time);

  // Timer countdown
  useEffect(() => {
    if (currentIndex >= QUESTIONS.length) return;

    setTimer(QUESTIONS[currentIndex].time);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleSubmit = () => {
    // Save answer
    dispatch(
      addAnswer({
        questionId: QUESTIONS[currentIndex].id,
        question: QUESTIONS[currentIndex].text,
        answer: answer || "(No answer)",
      })
    );

    setAnswer("");
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  if (!candidate) return <p>Candidate not found.</p>;
  if (currentIndex >= QUESTIONS.length) return <p>Interview completed!</p>;

  const currentQuestion = QUESTIONS[currentIndex];

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Question {currentIndex + 1} ({currentQuestion.difficulty})</h3>
      <p>{currentQuestion.text}</p>
      <p>Time remaining: {timer}s</p>
      <textarea
        rows={4}
        cols={50}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
      />
      <br />
      <button onClick={handleSubmit} style={{ marginTop: 8 }}>
        Submit Answer
      </button>
    </div>
  );
}
