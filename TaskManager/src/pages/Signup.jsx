import React, { useState } from "react";
import { signupUser } from "../auth/authService";
import "../styles/auth.css";

function Signup({ setAuthPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    try {
      await signupUser(name, email, password);
      window.location.reload();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-sub">Start managing your workflow</p>

        {error && <p className="auth-error">{error}</p>}

        <input 
          type="text" 
          placeholder="Full Name"
          className="auth-input"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input 
          type="email" 
          placeholder="Email"
          className="auth-input"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input 
          type="password" 
          placeholder="Password"
          className="auth-input"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleSignup}>Signup</button>

        <p className="auth-switch">
          Already have an account?{" "}
          <span onClick={() => setAuthPage("login")}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
