import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../content/AuthContext';
import './DebugPanel.css';

const DebugPanel = () => {
  const location = useLocation();
  const { user, loading } = useAuth();

  return (
    <div className="debug-panel" title="Debug Panel (visible in dev)">
      <div className="debug-row"><strong>Path:</strong> {location.pathname}</div>
      <div className="debug-row"><strong>Loading:</strong> {String(loading)}</div>
      <div className="debug-row"><strong>User:</strong> {user ? user.name : 'null'}</div>
    </div>
  );
};

export default DebugPanel;
