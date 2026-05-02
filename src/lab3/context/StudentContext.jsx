import React, { createContext, useContext, useState, useEffect } from 'react';

export const StudentContext = createContext();

const INITIAL_STUDENTS = [
  { id: 'S-1001', name: 'Ayesha Rahman',    avatar: '', gpa: 3.9, major: 'CSE',          courses: ['React', 'Data Structures', 'AI', 'Cloud'] },
  { id: 'S-1002', name: 'Tanvir Hossain',   avatar: '', gpa: 3.5, major: 'EEE',          courses: ['Circuit Design', 'Embedded Systems', 'VLSI'] },
  { id: 'S-1003', name: 'Nadia Islam',      avatar: '', gpa: 3.7, major: 'BBA',          courses: ['Marketing', 'Finance', 'Management'] },
  { id: 'S-1004', name: 'Rakibul Alam',     avatar: '', gpa: 3.2, major: 'CSE',          courses: ['Database', 'Networking', 'OS', 'Web Dev'] },
  { id: 'S-1005', name: 'Sumaiya Akter',    avatar: '', gpa: 3.8, major: 'Architecture', courses: ['Structural Design', 'AutoCAD', 'Urban Planning'] },
  { id: 'S-1006', name: 'Imran Chowdhury',  avatar: '', gpa: 2.9, major: 'Pharmacy',     courses: ['Biochemistry', 'Pharmacology', 'Microbiology'] },
  { id: 'S-1007', name: 'Farhana Begum',    avatar: '', gpa: 3.6, major: 'CSE',          courses: ['ML', 'Python', 'Data Science'] },
  { id: 'S-1008', name: 'Sabbir Ahmed',     avatar: '', gpa: 3.1, major: 'Mechanical',   courses: ['Thermodynamics', 'Fluid Mechanics', 'CAD'] },
];

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('lab3_students');
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return INITIAL_STUDENTS;
}

/**
 * StudentProvider — holds global student list, search, sort, and favorites.
 */
export function StudentProvider({ children }) {
  const [students, setStudents]   = useState(loadFromStorage);
  const [query, setQuery]         = useState('');
  const [sortBy, setSortBy]       = useState('default');
  const [favorites, setFavorites] = useState({});

  // ── Task 5: Persist to localStorage on every change ──
  useEffect(() => {
    localStorage.setItem('lab3_students', JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    setStudents((prev) => [...prev, student]);
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setFavorites((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const toggleFavorite = (id, val) => {
    setFavorites((prev) => ({ ...prev, [id]: val }));
  };

  const favCount = Object.values(favorites).filter(Boolean).length;

  return (
    <StudentContext.Provider value={{
      students, addStudent, removeStudent,
      query, setQuery,
      sortBy, setSortBy,
      favorites, toggleFavorite, favCount,
    }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}
