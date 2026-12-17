import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header style={{ width: '100%', fontFamily: 'Arial, sans-serif' }}>
      
      {/* Top Bar (Contact & Info) */}
      <div style={{ 
        background: '#0f172a', 
        color: '#94a3b8', 
        padding: '8px 40px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        fontSize: '14px',
        borderBottom: '1px solid #1e293b'
      }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>📞 Call Us: <strong>+92 3479832928</strong></span>
          <span>✉️ Email: info@schoolportal.com</span>
        </div>
        <div>
          <span>Welcome to School Management System</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav style={{ 
        background: '#1e293b', 
        color: '#fff', 
        padding: '15px 40px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ margin: 0, fontSize: '22px', color: '#38bdf8', letterSpacing: '0.5px' }}>
          🏫 School Portal
        </h2>
        
        <div style={{ display: 'flex', gap: '22px', fontSize: '15px', fontWeight: '500' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</Link>
          <Link to="/students" style={{ color: '#fff', textDecoration: 'none' }}>Students</Link>
          <Link to="/classes" style={{ color: '#fff', textDecoration: 'none' }}>Classes</Link>
          <Link to="/fees" style={{ color: '#fff', textDecoration: 'none' }}>Fees</Link>
          <Link to="/results" style={{ color: '#fff', textDecoration: 'none' }}>Results</Link>
          <Link to="/attendance" style={{ color: '#fff', textDecoration: 'none' }}>Attendance</Link>
          <Link to="/timetable" style={{ color: '#fff', textDecoration: 'none' }}>Timetable</Link>
        </div>
      </nav>

    </header>
  );
}

export default Navbar;