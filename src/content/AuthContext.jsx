// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

// Create context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on initial load
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    console.log('AuthProvider: initialized, user:', token ? JSON.parse(userData) : null);
    setLoading(false);
  }, []);

  // Login function
  const login = async (email, password) => {
    // Validate email and password
    if (!email || !password) {
      return { success: false, message: 'Email and password are required' };
    }
    
    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' };
    }
    
    // Create user object from provided credentials
    const mockUser = {
      id: Math.floor(Math.random() * 10000),
      name: email.split('@')[0], // Extract name from email
      email: email,
      role: 'user'
    };
    
    localStorage.setItem('token', `mock-jwt-token-${Date.now()}`);
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
    console.log('AuthProvider: login ->', mockUser);
    
    return { success: true, user: mockUser };
  };

  // Register function
  const register = async (userData) => {
    // Mock registration - replace with actual API call
    const mockUser = {
      id: 2,
      name: userData.name,
      email: userData.email,
      role: 'user'
    };
    
    localStorage.setItem('token', 'mock-jwt-token');
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
    
    return { success: true, user: mockUser };
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    console.log('AuthProvider: logout');
  };

  // Password reset function
  const resetPassword = async (email, action, data = {}) => {
    // Validate email
    if (!email) {
      return { success: false, message: 'Email is required' };
    }

    if (action === 'sendCode') {
      // Simulate sending reset code
      // In real app, this would send an email with a 6-digit code
      const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem(`reset_code_${email}`, resetCode);
      console.log(`Reset code for ${email}: ${resetCode}`);
      return { success: true, message: 'Reset code sent' };
    }

    if (action === 'resetPassword') {
      const { code, newPassword } = data;

      if (!code) {
        return { success: false, message: 'Reset code is required' };
      }

      if (!newPassword) {
        return { success: false, message: 'New password is required' };
      }

      // Verify the reset code
      const storedCode = localStorage.getItem(`reset_code_${email}`);
      if (storedCode !== code) {
        return { success: false, message: 'Invalid reset code' };
      }

      // Update password (in real app, would call API)
      const mockUser = {
        id: Math.floor(Math.random() * 10000),
        name: email.split('@')[0],
        email: email,
        role: 'user'
      };

      localStorage.setItem('token', `mock-jwt-token-${Date.now()}`);
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.removeItem(`reset_code_${email}`);
      setUser(mockUser);

      console.log('AuthProvider: password reset ->', mockUser);
      return { success: true, message: 'Password reset successfully' };
    }

    return { success: false, message: 'Invalid action' };
  };

  // Value provided to context consumers
  const value = {
    user,
    loading,
    login,
    register,
    logout,
    resetPassword,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;