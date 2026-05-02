import React from 'react';
import PropTypes from 'prop-types';

/**
 * StatBadge — displays a label/value pair.
 * variant: 'default' | 'accent' | 'success' | 'warning'
 */
function StatBadge({ label, value, variant }) {
  return (
    <div className={`stat-badge${variant !== 'default' ? ` stat-badge--${variant}` : ''}`}>
      <span className="stat-badge__label">{label}</span>
      <span className="stat-badge__value">{value}</span>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  variant: PropTypes.oneOf(['default', 'accent', 'success', 'warning']),
};

StatBadge.defaultProps = {
  variant: 'default',
};

export default StatBadge;
