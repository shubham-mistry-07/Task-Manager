import React from "react";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const stats = [
    { label: 'Total Tasks', value: '24', color: '#6366f1' },
    { label: 'Completed', value: '12', color: '#10b981' },
    { label: 'Pending', value: '8', color: '#f59e0b' },
    { label: 'Overdue', value: '4', color: '#ef4444' }
  ];

  return (
    <div className="dashboard fade-in">
      <h2 className="page-title">Dashboard</h2>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card" style={{ '--accent-color': stat.color }}>
            <h3>{stat.label}</h3>
            <p className="stat-value">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="recent-tasks">
        <h3>Recent Tasks</h3>

        <div className="task-list">
          <TaskCard title="Design Landing Page" category="Work" priority="High" deadline="2025-11-28" />
          <TaskCard title="Team Meeting" category="Work" priority="Medium" deadline="2025-11-26" />
          <TaskCard title="Review Code" category="Development" priority="Low" deadline="2025-11-30" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
