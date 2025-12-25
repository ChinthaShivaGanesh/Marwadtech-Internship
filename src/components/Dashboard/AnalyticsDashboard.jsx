import React, { useState } from 'react';
import StatCard from './StatCard';
import DateFilter from './DateFilter';
import { getDashboardData } from '../../utils/mockData';
import './Dashboard.css';

const AnalyticsDashboard = () => {
  const [activeFilter, setActiveFilter] = useState('today');
  const dashboardData = getDashboardData(activeFilter);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const stats = [
    {
      title: 'Total Users',
      value: dashboardData.totalUsers,
      icon: 'users',
      change: activeFilter === 'yesterday' ? -2.5 : 5.2,
      changeType: activeFilter === 'yesterday' ? 'negative' : 'positive'
    },
    {
      title: 'Total Products',
      value: dashboardData.totalProducts,
      icon: 'products',
      change: 1.8,
      changeType: 'positive'
    },
    {
      title: 'Total Orders',
      value: dashboardData.totalOrders,
      icon: 'orders',
      change: activeFilter === 'yesterday' ? -3.1 : 8.5,
      changeType: activeFilter === 'yesterday' ? 'negative' : 'positive'
    },
    {
      title: 'Total Revenue',
      value: dashboardData.totalRevenue,
      icon: 'revenue',
      change: activeFilter === 'yesterday' ? -4.2 : 12.3,
      changeType: activeFilter === 'yesterday' ? 'negative' : 'positive'
    }
  ];

  return (
    <div className="analytics-dashboard">
      <div className="dashboard-header">
        <h2>Analytics Dashboard</h2>
        <DateFilter 
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
        />
      </div>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
      
      <div className="dashboard-summary">
        <h3>Summary</h3>
        <p>
          Showing data for <strong>{activeFilter}</strong>. 
          {activeFilter === 'yesterday' 
            ? ' Performance was slightly lower compared to the day before.' 
            : ' Performance is showing positive growth trends.'}
        </p>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;