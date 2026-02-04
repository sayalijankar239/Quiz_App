import React from "react";
import "../styles/result.css";

export default function Result({ setPage }) {
  const score = localStorage.getItem("quizScore");

  return (
    <div className="result-page">
      <h2>Quiz Result</h2>
      <p>Your Score: <strong>{score}</strong> / 10</p>
      <button onClick={() => setPage("dashboard")}>Back to Dashboard</button>
    </div>
  );
}
