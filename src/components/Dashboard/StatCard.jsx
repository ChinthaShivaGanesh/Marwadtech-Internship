import React from 'react';
import './Dashboard.css';

const StatCard = ({ title, value, icon, change, changeType }) => {
  const getIcon = () => {
    switch (icon) {
      case 'users':
        return '👥';
      case 'products':
        return '📦';
      case 'orders':
        return '📊';
      case 'revenue':
        return '💰';
      default:
        return '📈';
    }
  };

  const formatValue = (val) => {
    if (title.includes('Revenue')) {
      return `$${val.toLocaleString()}`;
    }
    return val.toLocaleString();
  };

  return (
    <div className="stat-card">
      <div className="stat-icon">{getIcon()}</div>
      <div className="stat-content">
        <h3 className="stat-title">{title}</h3>
        <p className="stat-value">{formatValue(value)}</p>
        {change !== undefined && (
          <div className={`stat-change ${changeType}`}>
            {changeType === 'positive' ? '↑' : '↓'} {Math.abs(change)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;