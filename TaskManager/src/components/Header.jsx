import React from "react";
import { Moon, Sun, Menu, X, LogOut } from "lucide-react";

function Header({ theme, toggleTheme, mobileMenuOpen, setMobileMenuOpen, setAuth }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    setAuth(false); // Update App state to redirect to login
  };

  return (
    <header className="header">
      <button
        className="mobile-menu-btn"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className="header-right">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <div className="user-profile">
          <div className="avatar">U</div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
