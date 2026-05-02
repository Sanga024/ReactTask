import React, { useState } from 'react';
import './lab1.css';
import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import StatBadge from './components/StatBadge.jsx';

const STUDENTS = [
  {
    id: 'S-1001',
    name: 'Ayesha Rahman',
    avatar: '',
    gpa: 3.9,
    major: 'CSE',
    courses: ['React', 'Data Structures', 'AI', 'Cloud'],
  },
  {
    id: 'S-1002',
    name: 'Tanvir Hossain',
    avatar: '',
    gpa: 3.5,
    major: 'EEE',
    courses: ['Circuit Design', 'Embedded Systems', 'VLSI'],
  },
  {
    id: 'S-1003',
    name: 'Nadia Islam',
    avatar: '',
    gpa: 3.7,
    major: 'BBA',
    courses: ['Marketing', 'Finance', 'Management'],
  },
  {
    id: 'S-1004',
    name: 'Rakibul Alam',
    avatar: '',
    gpa: 3.2,
    major: 'CSE',
    courses: ['Database', 'Networking', 'OS', 'Web Dev'],
  },
  {
    id: 'S-1005',
    name: 'Sumaiya Akter',
    avatar: '',
    gpa: 3.8,
    major: 'Architecture',
    courses: ['Structural Design', 'AutoCAD', 'Urban Planning'],
  },
  {
    id: 'S-1006',
    name: 'Imran Chowdhury',
    avatar: '',
    gpa: 2.9,
    major: 'Pharmacy',
    courses: ['Biochemistry', 'Pharmacology', 'Microbiology'],
  },
];

const avgGpa = (STUDENTS.reduce((s, st) => s + st.gpa, 0) / STUDENTS.length).toFixed(2);

function Lab1App() {
  const [activeNav, setActiveNav] = useState('Home');

  return (
    <div className="lab1-app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track performance, courses & student stats"
        activeNav={activeNav}
        onNavChange={setActiveNav}
      />

      <main className="dashboard-main">
        {/* Stats row — StatBadge reused in two different places */}
        <div className="stats-row">
          <StatBadge label="Total Students" value={STUDENTS.length} variant="default" />
          <StatBadge label="Avg GPA" value={avgGpa} variant="success" />
          <StatBadge label="Departments" value={4} variant="accent" />
          <StatBadge label="Active Courses" value={18} variant="warning" />
        </div>

        <h2 className="section-title">All Students</h2>

        <div className="students-grid">
          {STUDENTS.map((student) => (
            <StudentCard key={student.id} {...student} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default Lab1App;
