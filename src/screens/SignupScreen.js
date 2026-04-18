import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupScreen.css';

function SignupScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    navigate('/profile', { state: { user: formData } });
  };

  return (
    <div className="signup-container">
      <h1 className="signup-title">
        Create your
        <br />
        PopX account
      </h1>

      <div className="signup-form">
        {/* Full Name */}
        <div className="input-group required">
          <label className="input-label required-label">Full Name*</label>
          <input
            type="text"
            className="input-field"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
          />
        </div>

        {/* Phone */}
        <div className="input-group required">
          <label className="input-label required-label">Phone number*</label>
          <input
            type="tel"
            className="input-field"
            placeholder="Marry Doe"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="input-group required">
          <label className="input-label required-label">Email address*</label>
          <input
            type="email"
            className="input-field"
            placeholder="Marry Doe"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="input-group required">
          <label className="input-label required-label">Password*</label>
          <input
            type="password"
            className="input-field"
            placeholder="Marry Doe"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
          />
        </div>

        {/* Company */}
        <div className="input-group">
          <label className="input-label optional-label">Company name</label>
          <input
            type="text"
            className="input-field"
            placeholder="Marry Doe"
            value={formData.company}
            onChange={(e) => handleChange('company', e.target.value)}
          />
        </div>

        {/* Agency Radio */}
        <div className="radio-group">
          <p className="radio-label">Are you an Agency?*</p>
          <div className="radio-options">
            <label className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === 'yes'}
                onChange={() => handleChange('isAgency', 'yes')}
              />
              <span>Yes</span>
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === 'no'}
                onChange={() => handleChange('isAgency', 'no')}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        <button className="btn-create" onClick={handleSubmit}>
          Create Account
        </button>

        <p className="signup-footer">
          Already registered?{' '}
          <span className="link" onClick={() => navigate('/login')}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default SignupScreen;
