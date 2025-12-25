import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../content/AuthContext';
import LoginModal from '../components/Auth/LoginModal';
import './HomePage.css';

const HomePage = () => {
  const { user } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Marwadtech</h1>
          <p className="hero-subtitle">Management Dashboard & Analytics Platform</p>
          
          {user ? (
            <div className="authenticated-section">
              <p className="welcome-text">Welcome back, <strong>{user.name}</strong>!</p>
              <Link to="/dashboard" className="btn btn-primary">
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="auth-buttons">
              <p className="intro-text">Get started by logging in to your account or creating a new one.</p>
              <div className="button-group">
                <button className="btn btn-primary" onClick={() => setShowLogin(true)}>
                  Login
                </button>
                <button className="btn btn-secondary" onClick={() => setShowLogin(true)}>
                  Sign Up
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="features-section">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics Dashboard</h3>
            <p>View real-time analytics and performance metrics</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📦</div>
            <h3>Product Catalog</h3>
            <p>Manage and browse product inventory</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Media Management</h3>
            <p>Upload and organize media files</p>
          </div>
        </div>
      </div>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default HomePage;





