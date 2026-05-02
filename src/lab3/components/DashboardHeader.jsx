import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useStudents } from '../context/StudentContext.jsx';

const NAV_ITEMS = ['Home', 'Students', 'Courses', 'Reports', 'Settings'];

/**
 * DashboardHeader (Lab3) — consumes ThemeContext and StudentContext via useContext.
 */
function DashboardHeader({ activeNav, onNavChange }) {
  const { theme, toggleTheme } = useTheme();
  const { favCount } = useStudents();

  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="header-brand">
          <h1>
            🎓 Student Dashboard
            {favCount > 0 && (
              <span className="header-fav-count">❤️ {favCount}</span>
            )}
          </h1>
          <p>Context API · Form Validation · localStorage</p>
        </div>
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>
      <nav className="header-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            className={`nav-link${activeNav === item ? ' active' : ''}`}
            onClick={() => onNavChange && onNavChange(item)}
          >
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default DashboardHeader;
