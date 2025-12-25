import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './content/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import DebugPanel from './components/common/DebugPanel';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import MediaPage from './pages/MediaPage';
import './App.css';

function App() {
  console.log('App: render');
  return (
    <AuthProvider>
      <Router>
        <AppRouting />
      </Router>
    </AuthProvider>
  );
}

// Extract routing into a separate component so hooks can be used
function AppRouting() {
  const location = useLocation();
  const navigate = useNavigate();

  // If the app is opened directly at /login, prefer showing the landing page first.
  // This prevents the app from starting at the login route unintentionally.
  useEffect(() => {
    if (location.pathname === '/login') {
      navigate('/', { replace: true });
    }
    // only run on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <DebugPanel />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <ProductsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/media"
          element={
            <ProtectedRoute>
              <MediaPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;