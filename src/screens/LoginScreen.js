import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginScreen.css';

function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleLogin = () => {
    if (isFormValid) {
      navigate('/profile');
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <h1 className="login-title">
          Signin to your
          <br />
          PopX account
        </h1>
        <p className="login-subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>
      </div>

      <div className="login-form">
        <div className="input-group">
          <label className="input-label">Email Address</label>
          <input
            type="email"
            className="input-field"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <input
            type="password"
            className="input-field"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className={`btn-login ${isFormValid ? 'active' : 'disabled'}`}
          onClick={handleLogin}
          disabled={!isFormValid}
        >
          Login
        </button>

        <p className="login-footer">
          Don't have an account?{' '}
          <span className="link" onClick={() => navigate('/signup')}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default LoginScreen;
