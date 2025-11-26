import React from "react";
import { Users } from "lucide-react";

function TeamCard({ name, members, tasks }) {
  return (
    <div className="team-card">
      <div className="team-icon">
        <Users size={32} />
      </div>

      <h3>{name}</h3>

      <div className="team-stats">
        <span>{members} Members</span>
        <span>{tasks} Tasks</span>
      </div>

      <button className="btn-secondary">View Team</button>
    </div>
  );
}

export default TeamCard;
