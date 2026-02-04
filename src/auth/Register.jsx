import React from "react";

import "../styles/auth.css";

function Register({setPage}) {

  function SignUp() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;

    const userData = {
      userName: name,
      userEmail: email,
      userPass: pass
    };

    localStorage.setItem("user", JSON.stringify(userData));
    alert("Signup successful");
    setPage("login"); 
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Sign Up</h1>

        <input id="name" type="text" placeholder="Name" />
        <input id="email" type="email" placeholder="Email" />
        <input id="pass" type="password" placeholder="Password" />

        <button onClick={SignUp}>Create Account</button>
      </div>
    </div>
  );
}

export default Register;
