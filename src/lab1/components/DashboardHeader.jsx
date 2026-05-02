import React from 'react';
import PropTypes from 'prop-types';

const NAV_ITEMS = ['Home', 'Students', 'Courses', 'Reports', 'Settings'];

/**
 * DashboardHeader — top bar with title, tagline, and navigation.
 */
function DashboardHeader({ title, tagline, activeNav, onNavChange }) {
  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="header-brand">
          <h1>🎓 {title}</h1>
          <p>{tagline}</p>
        </div>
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

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string,
  activeNav: PropTypes.string,
  onNavChange: PropTypes.func,
};

DashboardHeader.defaultProps = {
  tagline: 'Student Management Dashboard',
  activeNav: 'Home',
  onNavChange: null,
};

export default DashboardHeader;
