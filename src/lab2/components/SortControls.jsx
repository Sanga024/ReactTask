import React from 'react';
import PropTypes from 'prop-types';

const SORT_OPTIONS = [
  { key: 'default', label: '⚡ Default' },
  { key: 'name',    label: 'A → Z  Name' },
  { key: 'gpa',     label: '🏆 GPA' },
];

/**
 * SortControls — buttons to sort the student list.
 */
function SortControls({ sortBy, onSortChange }) {
  return (
    <div className="sort-controls">
      {SORT_OPTIONS.map(({ key, label }) => (
        <button
          key={key}
          className={`sort-btn${sortBy === key ? ' sort-btn--active' : ''}`}
          onClick={() => onSortChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
  onSortChange: PropTypes.func.isRequired,
};

export default SortControls;
