import React from "react";

function TaskCard({ title, category, priority, deadline }) {
  const priorityColors = { High: "#ef4444", Medium: "#f59e0b", Low: "#10b981" };

  return (
    <div className="task-card">
      <div className="task-header">
        <h4>{title}</h4>
        <span className="category-badge">{category}</span>
      </div>
      <div className="task-footer">
        <span
          className="priority-badge"
          style={{ backgroundColor: priorityColors[priority] }}
        >
          {priority}
        </span>
        <span className="deadline">Due: {deadline}</span>
      </div>
    </div>
  );
}

export default TaskCard;
