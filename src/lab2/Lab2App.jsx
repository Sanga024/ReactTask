import React, { useState, useEffect } from 'react';
import '../lab1/lab1.css';
import './lab2.css';
import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import StatBadge from '../lab1/components/StatBadge.jsx';

/* ── Raw student data (simulates API response) ── */
const RAW_STUDENTS = [
  { id: 'S-1001', name: 'Ayesha Rahman',    avatar: '', gpa: 3.9, major: 'CSE',          courses: ['React', 'Data Structures', 'AI', 'Cloud'] },
  { id: 'S-1002', name: 'Tanvir Hossain',   avatar: '', gpa: 3.5, major: 'EEE',          courses: ['Circuit Design', 'Embedded Systems', 'VLSI'] },
  { id: 'S-1003', name: 'Nadia Islam',      avatar: '', gpa: 3.7, major: 'BBA',          courses: ['Marketing', 'Finance', 'Management'] },
  { id: 'S-1004', name: 'Rakibul Alam',     avatar: '', gpa: 3.2, major: 'CSE',          courses: ['Database', 'Networking', 'OS', 'Web Dev'] },
  { id: 'S-1005', name: 'Sumaiya Akter',    avatar: '', gpa: 3.8, major: 'Architecture', courses: ['Structural Design', 'AutoCAD', 'Urban Planning'] },
  { id: 'S-1006', name: 'Imran Chowdhury',  avatar: '', gpa: 2.9, major: 'Pharmacy',     courses: ['Biochemistry', 'Pharmacology', 'Microbiology'] },
  { id: 'S-1007', name: 'Farhana Begum',    avatar: '', gpa: 3.6, major: 'CSE',          courses: ['ML', 'Python', 'Data Science'] },
  { id: 'S-1008', name: 'Sabbir Ahmed',     avatar: '', gpa: 3.1, major: 'Mechanical',   courses: ['Thermodynamics', 'Fluid Mechanics', 'CAD'] },
];

function Lab2App() {
  // ── State ──
  const [students, setStudents]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [query, setQuery]             = useState('');
  const [sortBy, setSortBy]           = useState('default');
  const [favorites, setFavorites]     = useState({});   // { id: bool }
  const [activeNav, setActiveNav]     = useState('Home');

  // ── Task 1: Simulated API fetch with 1.5s delay ──
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(RAW_STUDENTS);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // ── Task 3: Lift favourite state ──
  const handleFavoriteChange = (id, isFav) => {
    setFavorites((prev) => ({ ...prev, [id]: isFav }));
  };

  const favCount = Object.values(favorites).filter(Boolean).length;

  // ── Task 2: Derived filtered list ──
  const filtered = students.filter((s) => {
    const q = query.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q);
  });

  // ── Task 5: Sorted list ──
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'gpa')  return b.gpa - a.gpa;
    return 0; // default order
  });

  // ── Task 4: Dynamic document title ──
  useEffect(() => {
    document.title = `Dashboard — ${sorted.length} Student${sorted.length !== 1 ? 's' : ''}`;
  }, [sorted.length]);

  const avgGpa = students.length
    ? (students.reduce((s, st) => s + st.gpa, 0) / students.length).toFixed(2)
    : '—';

  return (
    <div className="lab1-app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Interactive dashboard with search, sort & favourites"
        activeNav={activeNav}
        onNavChange={setActiveNav}
        favCount={favCount}
      />

      <main className="dashboard-main">
        {/* Stats row */}
        <div className="stats-row">
          <StatBadge label="Total Students" value={students.length} variant="default" />
          <StatBadge label="Avg GPA"        value={avgGpa}          variant="success" />
          <StatBadge label="Favourites"     value={favCount}        variant="warning" />
          <StatBadge label="Showing"        value={sorted.length}   variant="accent" />
        </div>

        {/* Toolbar: Search + Sort */}
        <div className="dashboard-toolbar">
          <SearchBar query={query} onChange={setQuery} />
          <SortControls sortBy={sortBy} onSortChange={setSortBy} />
        </div>

        {/* Loading / results */}
        {loading ? (
          <div className="loading-overlay">
            <div className="spinner" />
            <p className="loading-text">Loading students…</p>
          </div>
        ) : sorted.length === 0 ? (
          <p className="no-results">😕 No students match your search.</p>
        ) : (
          <>
            <h2 className="section-title">
              Students{query ? ` matching "${query}"` : ''} ({sorted.length})
            </h2>
            <div className="students-grid">
              {sorted.map((student) => (
                <StudentCard
                  key={student.id}
                  {...student}
                  onFavoriteChange={handleFavoriteChange}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Lab2App;
