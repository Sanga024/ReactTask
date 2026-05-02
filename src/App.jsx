import React, { useState } from 'react';
import Lab1App from './lab1/Lab1App.jsx';
import Lab2App from './lab2/Lab2App.jsx';
import Lab3App from './lab3/Lab3App.jsx';

const LABS = [
  { key: 'lab1', label: 'Lab 1 — Foundation UI',    desc: 'Components · Props · Styling' },
  { key: 'lab2', label: 'Lab 2 — State & Effects',  desc: 'useState · useEffect · Interactivity' },
  { key: 'lab3', label: 'Lab 3 — Context & Forms',  desc: 'useContext · Validation · localStorage' },
];

function App() {
  const [lab, setLab] = useState(null);

  if (!lab) {
    return (
      <div style={{ fontFamily:"'Inter','Segoe UI',sans-serif", background:'#0f172a', minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem', padding:'2rem' }}>
        <h1 style={{ color:'#f1f5f9', fontSize:'1.6rem', fontWeight:800, marginBottom:'0.5rem' }}>🎓 React Lab Series</h1>
        <p style={{ color:'#94a3b8', marginBottom:'1.5rem', fontSize:'0.9rem' }}>Select a lab to preview</p>
        {LABS.map(({ key, label, desc }) => (
          <button key={key} onClick={() => setLab(key)} style={{ background: '#1e293b', color:'#fff', border:'2px solid #334155', borderRadius:'14px', padding:'1.25rem 2rem', cursor:'pointer', width:'320px', textAlign:'left', transition:'all 0.2s' }}>
            <div style={{ fontWeight:700, fontSize:'1rem' }}>{label}</div>
            <div style={{ fontSize:'0.78rem', opacity:0.75, marginTop:4 }}>{desc}</div>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div style={{ position:'fixed', top:0, left:0, zIndex:9999, background:'#0f172a', padding:'6px 14px', borderBottomRightRadius:10 }}>
        <button onClick={() => setLab(null)} style={{ background:'none', border:'none', color:'#94a3b8', fontSize:'0.8rem', cursor:'pointer', fontWeight:600 }}>← Labs</button>
      </div>
      {lab === 'lab1' && <Lab1App />}
      {lab === 'lab2' && <Lab2App />}
      {lab === 'lab3' && <Lab3App />}
    </div>
  );
}

export default App;
