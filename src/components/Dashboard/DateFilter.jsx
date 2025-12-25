import React from 'react';
import './Dashboard.css';

const DateFilter = ({ activeFilter, onFilterChange }) => {
  const filters = [
    { id: 'today', label: 'Today' },
    { id: 'yesterday', label: 'Yesterday' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'custom', label: 'Custom Range' }
  ];

  return (
    <div className="date-filter">
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      
      {activeFilter === 'custom' && (
        <div className="custom-range">
          <input type="date" className="date-input" />
          <span className="range-separator">to</span>
          <input type="date" className="date-input" />
          <button className="apply-btn">Apply</button>
        </div>
      )}
    </div>
  );
};

export default DateFilter;