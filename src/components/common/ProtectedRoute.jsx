import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../content/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  console.log('ProtectedRoute: loading=', loading, 'user=', user);

  if (loading) {
    return <LoadingSpinner size="large" text="Checking authentication..." />;
  }

  if (!user) {
    // Send unauthenticated users to the landing page so they see
    // the HomePage first (landing -> auth -> dashboard).
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;