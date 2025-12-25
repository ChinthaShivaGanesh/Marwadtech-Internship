import React, { useState } from 'react';
import Login from '../components/Auth/Login';
import Register from '../components/Auth/Register';
import '../components/Auth/Auth.css';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-page">
      <div className="auth-container">
        {isLogin ? (
          <Login onToggleForm={() => setIsLogin(false)} />
        ) : (
          <Register onToggleForm={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
};

export default LoginPage;