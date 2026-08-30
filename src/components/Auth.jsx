import React, { useState } from "react";
import '../App.css';

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container">

      {/* Floating hearts */}
      <div className="hearts">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="heart">♥</span>
        ))}
      </div>

      <div className="card">

        {/* Logo */}
        <h1 className="logo">VibeMax</h1>
        <p className="tagline">"dim the lights, put on your headphones🎧 ..."</p>

        {/* Toggle */}
        <div className="toggle">
          <button
            className={`toggleBtn ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`toggleBtn ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        {/* Login form */}
        {isLogin ? (
          <div className="form">
            <input type="email" placeholder="Enter your email" className="input" />
            <input type="password" placeholder="Password" className="input" />
            <a href="#" className="forgot">Forgot Password?</a>
            <button className="submitBtn">Sign In to VibeMax</button>
            <p className="switch">
              Not a member?{" "}
              <span onClick={() => setIsLogin(false)}>Sign up now</span>
            </p>
          </div>
        ) : (
          <div className="form">
            <input type="email" placeholder="Enter your email" className="input" />
            <input type="password" placeholder="Password" className="input" />
            <input type="password" placeholder="Confirm password" className="input" />
            <button className="submitBtn">Create Account</button>
            <p className="switch">
              Already a member?{" "}
              <span onClick={() => setIsLogin(true)}>Login here</span>
            </p>
          </div>
        )}

      </div>
    </div>
  );
}