import React, { useState, useEffect } from 'react';
import '../lab1/lab1.css';
import '../lab2/lab2.css';
import './lab3.css';

import { ThemeProvider, useTheme } from './context/ThemeContext.jsx';
import { StudentProvider, useStudents } from './context/StudentContext.jsx';
import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import AddStudentForm from './components/AddStudentForm.jsx';
import { SearchBar, SortControls } from './components/SearchSortControls.jsx';
import StatBadge from '../lab1/components/StatBadge.jsx';

/* ── Inner shell — consumes context ── */
function DashboardShell() {
  const { theme } = useTheme();
  const { students, query, sortBy, favCount } = useStudents();
  const [activeNav, setActiveNav] = useState('Home');
  const [showForm, setShowForm]   = useState(false);

  // Derive filtered + sorted list
  const filtered = students.filter((s) => {
    const q = query.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q);
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'gpa')  return b.gpa - a.gpa;
    return 0;
  });

  // Update document title
  useEffect(() => {
    document.title = `Dashboard — ${sorted.length} Student${sorted.length !== 1 ? 's' : ''}`;
  }, [sorted.length]);

  const avgGpa = students.length
    ? (students.reduce((s, st) => s + st.gpa, 0) / students.length).toFixed(2)
    : '—';

  return (
    <div className={`lab1-app theme-${theme}`}>
      <DashboardHeader activeNav={activeNav} onNavChange={setActiveNav} />

      <main className="dashboard-main">
        {/* Stats row */}
        <div className="stats-row">
          <StatBadge label="Total Students" value={students.length} variant="default" />
          <StatBadge label="Avg GPA"        value={avgGpa}          variant="success" />
          <StatBadge label="Favourites"     value={favCount}        variant="warning" />
          <StatBadge label="Showing"        value={sorted.length}   variant="accent" />
        </div>

        {/* Add Student toggle */}
        <div className="add-student-toggle">
          <button
            className="btn-primary"
            onClick={() => setShowForm((v) => !v)}
          >
            {showForm ? '✕ Close Form' : '➕ Add New Student'}
          </button>
        </div>

        {showForm && <AddStudentForm onClose={() => setShowForm(false)} />}

        {/* Toolbar */}
        <div className="dashboard-toolbar">
          <SearchBar />
          <SortControls />
        </div>

        {sorted.length === 0 ? (
          <p className="no-results">😕 No students found.</p>
        ) : (
          <>
            <h2 className="section-title">
              Students ({sorted.length})
            </h2>
            <div className="students-grid">
              {sorted.map((student) => (
                <StudentCard key={student.id} {...student} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

/* ── Root: wrap with providers ── */
function Lab3App() {
  return (
    <ThemeProvider>
      <StudentProvider>
        <DashboardShell />
      </StudentProvider>
    </ThemeProvider>
  );
}

export default Lab3App;
