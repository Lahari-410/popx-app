import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfileScreen.css';

function ProfileScreen() {
  const navigate = useNavigate();

  return (
    <div className="profile-container">
      <h2 className="profile-heading">Account Settings</h2>

      <div className="profile-card">
        {/* Avatar + Name Row */}
        <div className="profile-user-row">
          <div className="avatar-wrapper">
            <div className="avatar">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#aaa"
                width="36"
                height="36"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
            <button className="edit-avatar-btn" aria-label="Edit profile picture">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                width="12"
                height="12"
              >
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
            </button>
          </div>

          <div className="user-info">
            <p className="user-name">Marry Doe</p>
            <p className="user-email">Marry@Gmail.Com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="profile-divider" />

        {/* Bio */}
        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>

      {/* Back button */}
      <button
        className="btn-back"
        onClick={() => navigate('/')}
      >
        ← Back to Home
      </button>
    </div>
  );
}

export default ProfileScreen;
