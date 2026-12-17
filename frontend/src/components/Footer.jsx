import React from 'react';

function Footer() {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '50px 40px 20px 40px', fontFamily: 'Arial, sans-serif', marginTop: '50px', borderTop: '1px solid #1e293b' }}>
      
      {/* Footer Columns Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginBottom: '40px' }}>
        
        {/* Col 1: Brand / Info */}
        <div>
          <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '15px' }}>🏫 School Portal</h3>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
            A complete and robust School Management System designed to handle students, classes, fees, attendance, and results seamlessly.
          </p>
          <p style={{ fontSize: '14px', color: '#38bdf8', marginTop: '10px' }}>
            📞 <strong>+92 3479832928</strong>
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '16px', marginBottom: '15px' }}>Modules</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><a href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Dashboard</a></li>
            <li><a href="/students" style={{ color: '#94a3b8', textDecoration: 'none' }}>Students Management</a></li>
            <li><a href="/classes" style={{ color: '#94a3b8', textDecoration: 'none' }}>Classes & Teachers</a></li>
            <li><a href="/fees" style={{ color: '#94a3b8', textDecoration: 'none' }}>Fee Records</a></li>
          </ul>
        </div>

        {/* Col 3: Academic Tools */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '16px', marginBottom: '15px' }}>Academics</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><a href="/results" style={{ color: '#94a3b8', textDecoration: 'none' }}>Student Results</a></li>
            <li><a href="/attendance" style={{ color: '#94a3b8', textDecoration: 'none' }}>Daily Attendance</a></li>
            <li><a href="/timetable" style={{ color: '#94a3b8', textDecoration: 'none' }}>Class Timetable</a></li>
          </ul>
        </div>

        {/* Col 4: Support & Contact */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '16px', marginBottom: '15px' }}>Support</h4>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
            For technical queries or system assistance, reach out directly via phone or email support.
          </p>
          <p style={{ fontSize: '14px', color: '#fff' }}>✉️ support@schoolportal.com</p>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div style={{ borderTop: '1px solid #1e293b', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', fontSize: '13px' }}>
        <p style={{ margin: 0 }}>© 2016-2026 School Management System. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span style={{ cursor: 'pointer' }}>About</span>
          <span style={{ cursor: 'pointer' }}>License</span>
          <span style={{ cursor: 'pointer' }}>Contact</span>
        </div>
      </div>

    </footer>
  );
}

export default Footer;