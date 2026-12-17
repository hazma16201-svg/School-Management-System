import React, { useState, useEffect } from 'react';
import API from '../services/api';

function Attendance() {
  const [attendanceList, setAttendanceList] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Present');

  const fetchAttendance = async () => {
    try {
      const res = await API.get('/attendance');
      setAttendanceList(res.data);
    } catch (err) {
      console.error('Error fetching attendance:', err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleAddAttendance = async (e) => {
    e.preventDefault();
    try {
      await API.post('/attendance', { studentName, date, status });
      setStudentName('');
      setDate('');
      fetchAttendance();
    } catch (err) {
      console.error('Error adding attendance:', err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Attendance Management</h2>
      
      <form onSubmit={handleAddAttendance} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Student Name" 
          value={studentName} 
          onChange={(e) => setStudentName(e.target.value)} 
          required
          style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <input 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
          required
          style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button type="submit" style={{ padding: '8px 15px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Mark Attendance
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>Student Name</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceList.length > 0 ? (
            attendanceList.map((att) => (
              <tr key={att._id}>
                <td>{att.studentName}</td>
                <td>{att.date}</td>
                <td style={{ color: att.status === 'Present' ? 'green' : 'red', fontWeight: 'bold' }}>{att.status}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3" style={{ textAlign: 'center' }}>No Attendance here</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;