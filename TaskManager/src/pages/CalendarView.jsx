import React from "react";

function CalendarView() {
  return (
    <div className="calendar-page fade-in">
      <h2 className="page-title">Calendar</h2>

      <div className="calendar-container">
        <div className="calendar-header">
          <button className="calendar-nav">‹</button>
          <h3>November 2025</h3>
          <button className="calendar-nav">›</button>
        </div>

        <div className="calendar-placeholder">
          <p>Calendar component will be integrated here</p>
          <p>Tasks will be displayed by deadline</p>
        </div>
      </div>
    </div>
  );
}

export default CalendarView;
