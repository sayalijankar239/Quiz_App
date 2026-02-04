import "../styles/quiz.css";
import React from "react";

import { useState } from "react";

export default function HtmlQuiz({ setPage }) {
  console.log("setPage prop:", setPage);
  const questions = [
    {
      q: "HTML stands for?",
      options: [
        { text: "High Text ML", correct: false },
        { text: "Hyper Text Markup Language", correct: true },
        { text: "Hyperlinks ML", correct: false },
        { text: "None", correct: false }
      ]
    },
    {
      q: "Which tag is for line break?",
      options: [
        { text: "<p>", correct: false },
        { text: "<br>", correct: true },
        { text: "<hr>", correct: false },
        { text: "<pre>", correct: false }
      ]
    },
    {
      q: "The <title> tag is inside which section?",
      options: [
        { text: "<body>", correct: false },
        { text: "<head>", correct: true },
        { text: "<footer>", correct: false },
        { text: "<section>", correct: false }
      ]
    },
    {
      q: "Which tag is used for the largest heading?",
      options: [
        { text: "<h1>", correct: true },
        { text: "<h6>", correct: false },
        { text: "<head>", correct: false },
        { text: "<heading>", correct: false }
      ]
    },
    {
      q: "Which attribute is used for links?",
      options: [
        { text: "src", correct: false },
        { text: "href", correct: true },
        { text: "link", correct: false },
        { text: "ref", correct: false }
      ]
    },
    {
      q: "Which tag is used for an unordered list?",
      options: [
        { text: "<ul>", correct: true },
        { text: "<ol>", correct: false },
        { text: "<li>", correct: false },
        { text: "<list>", correct: false }
      ]
    },
    {
      q: "HTML comments are written as?",
      options: [
        { text: "// comment", correct: false },
        { text: "<!-- comment -->", correct: true },
        { text: "/* comment */", correct: false },
        { text: "# comment", correct: false }
      ]
    },
    {
      q: "Which tag is used to add an image?",
      options: [
        { text: "<image>", correct: false },
        { text: "<img>", correct: true },
        { text: "<src>", correct: false },
        { text: "<pic>", correct: false }
      ]
    },
    {
      q: "Which tag defines a table row?",
      options: [
        { text: "<td>", correct: false },
        { text: "<tr>", correct: true },
        { text: "<table>", correct: false },
        { text: "<row>", correct: false }
      ]
    },
    {
      q: "Which tag is for bold text?",
      options: [
        { text: "<strong>", correct: true },
        { text: "<b>", correct: true },
        { text: "<bold>", correct: false },
        { text: "<em>", correct: false }
      ]
    }
  ];

  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState([]);

  function check(index, correct, e) {
    if (answered.includes(index)) return; 
    setAnswered([...answered, index]);

    if (correct) {
      e.target.className = "correct";
      setScore(score + 1);
    } else {
      e.target.className = "wrong";
    }
  }

  function handleSubmit() {
    // Score save to localStorage
    localStorage.setItem("quizScore", score);
    // Navigate to result page
    setPage("result");
  }

  return (
    <div className="quiz">
      <h2>HTML MCQ Test</h2>

      {questions.map((item, index) => (
        <div key={index} className="quiz-card">
          <h3>{index + 1}. {item.q}</h3>
          <div className="options">
            {item.options.map((opt, i) => (
              <button
                key={i}
                onClick={(e) => check(index, opt.correct, e)}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button className="submit-btn" onClick={handleSubmit}>
        Submit Quiz
      </button>
    </div>
  );
}
