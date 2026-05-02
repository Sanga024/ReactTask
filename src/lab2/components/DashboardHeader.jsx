import React from 'react';
import PropTypes from 'prop-types';

const NAV_ITEMS = ['Home', 'Students', 'Courses', 'Reports', 'Settings'];

/**
 * DashboardHeader (Lab2) — shows favourites count in header.
 */
function DashboardHeader({ title, tagline, activeNav, onNavChange, favCount }) {
  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="header-brand">
          <h1>
            🎓 {title}
            {favCount > 0 && (
              <span className="header-fav-count">❤️ {favCount} Favourite{favCount !== 1 ? 's' : ''}</span>
            )}
          </h1>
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
  favCount: PropTypes.number,
};

DashboardHeader.defaultProps = {
  tagline: 'Student Management Dashboard',
  activeNav: 'Home',
  onNavChange: null,
  favCount: 0,
};

export default DashboardHeader;
