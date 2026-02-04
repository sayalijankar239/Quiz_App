import React from 'react';

import "../styles/auth.css";

function Login({ setPage }) {

  function loginSubmit() {
    const email = document.getElementById("logemail").value;
    const pass = document.getElementById("logpass").value;

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("No user found, please sign up first");
      return;
    }

    if (email === savedUser.userEmail && pass === savedUser.userPass) {
      alert("login successful");
      setPage("dashboard");
    } else {
      alert("please enter the correct details");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>

        <input id="logemail" type="email" placeholder="Email" />
        <input id="logpass" type="password" placeholder="Password" />

        <button onClick={loginSubmit}>Login</button>

        <p
          className="auth-link"
          onClick={() => setPage("signup")}
        >
          New user? Sign Up
        </p>
      </div>
    </div>
  );
}

export default Login;
