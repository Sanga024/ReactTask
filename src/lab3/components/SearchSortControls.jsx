import React from 'react';
import { useStudents } from '../context/StudentContext.jsx';

/**
 * SearchBar (Lab3) — reads/writes query from StudentContext directly.
 */
export function SearchBar() {
  const { query, setQuery } = useStudents();
  return (
    <div className="search-bar">
      <span className="search-bar__icon">🔍</span>
      <input
        type="text"
        className="search-bar__input"
        placeholder="Search by name or major…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}

const SORT_OPTIONS = [
  { key: 'default', label: '⚡ Default' },
  { key: 'name',    label: 'A → Z Name' },
  { key: 'gpa',     label: '🏆 GPA' },
];

/**
 * SortControls (Lab3) — reads/writes sortBy from StudentContext directly.
 */
export function SortControls() {
  const { sortBy, setSortBy } = useStudents();
  return (
    <div className="sort-controls">
      {SORT_OPTIONS.map(({ key, label }) => (
        <button
          key={key}
          className={`sort-btn${sortBy === key ? ' sort-btn--active' : ''}`}
          onClick={() => setSortBy(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
