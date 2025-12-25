import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../content/AuthContext';
import './Layout.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    // After logout, show the landing page first
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            <span className="brand-icon">📊</span>
            <span className="brand-text">Marwadtech</span>
          </Link>
        </div>

        {user && (
          <>
            <div className="navbar-links">
              <Link to="/" className="nav-link">
                Home
              </Link>
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
              <Link to="/products" className="nav-link">
                Products
              </Link>
              <Link to="/media" className="nav-link">
                Media
              </Link>
            </div>

            <div className="navbar-user">
              <span className="user-name">Welcome, {user.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;