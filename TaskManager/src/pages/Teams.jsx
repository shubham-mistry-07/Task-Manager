import React from "react";
import TeamCard from "../components/TeamsCard";
import { Plus } from "lucide-react";

function Teams() {
  return (
    <div className="teams-page fade-in">
      <div className="page-header">
        <h2 className="page-title">Teams</h2>
        <button className="btn-primary">
          <Plus size={18} />
          Create Team
        </button>
      </div>

      <div className="teams-grid">
        <TeamCard name="Frontend Team" members={5} tasks={12} />
        <TeamCard name="Backend Team" members={4} tasks={8} />
        <TeamCard name="Design Team" members={3} tasks={6} />
      </div>
    </div>
  );
}

export default Teams;
