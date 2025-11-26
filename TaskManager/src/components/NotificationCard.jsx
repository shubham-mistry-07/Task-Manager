import React from "react";
import { Bell } from "lucide-react";

function NotificationCard({ message, time, type }) {
  return (
    <div className={`notification-card ${type}`}>
      <Bell size={20} />
      <div className="notification-content">
        <p>{message}</p>
        <span className="notification-time">{time}</span>
      </div>
    </div>
  );
}

export default NotificationCard;
