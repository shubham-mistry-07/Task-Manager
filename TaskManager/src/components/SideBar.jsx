import React from "react";
import { Home, CheckSquare, Users, Calendar, Bell } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar({ mobileMenuOpen, setMobileMenuOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: '/dashboard', icon: Home, label: 'Dashboard' },
    { id: '/tasks', icon: CheckSquare, label: 'Tasks' },
    { id: '/teams', icon: Users, label: 'Teams' },
    { id: '/calendar', icon: Calendar, label: 'Calendar' },
    { id: '/notifications', icon: Bell, label: 'Notifications' }
  ];

  return (
    <>
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <h1 className="logo">TaskFlow</h1>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${location.pathname === item.id ? 'active' : ''}`}
              onClick={() => {
                navigate(item.id);
                setMobileMenuOpen(false);
              }}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)} />
      )}
    </>
  );
}

export default Sidebar;
