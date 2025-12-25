import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import './LoginModal.css';

const LoginModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="lm-backdrop" onMouseDown={onClose}>
      <div className="lm-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="lm-close" onClick={onClose}>×</button>
        {isLogin ? (
          <>
            <Login onToggleForm={() => setIsLogin(false)} />
            <div className="lm-footer">
              <p>Don't have an account? <button className="toggle-btn" onClick={() => setIsLogin(false)}>Register</button></p>
            </div>
          </>
        ) : (
          <>
            <Register onToggleForm={() => setIsLogin(true)} />
            <div className="lm-footer">
              <p>Already have an account? <button className="toggle-btn" onClick={() => setIsLogin(true)}>Login</button></p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
