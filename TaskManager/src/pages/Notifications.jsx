import React from "react";
import NotificationCard from "../components/NotificationCard";

function Notifications() {
  return (
    <div className="notifications-page fade-in">
      <h2 className="page-title">Notifications</h2>

      <div className="notifications-list">

        <NotificationCard 
          message="You have 3 urgent tasks today"
          time="2 hours ago"
          type="warning"
        />

        <NotificationCard 
          message="Task 'Design Landing Page' completed"
          time="5 hours ago"
          type="success"
        />

        <NotificationCard 
          message="New team member added to Frontend Team"
          time="1 day ago"
          type="info"
        />

      </div>
    </div>
  );
}

export default Notifications;
