import React, { useState, useEffect } from 'react';
import API from '../services/api';

function Timetable() {
  const [timetableList, setTimetableList] = useState([]);
  const [className, setClassName] = useState('');
  const [time, setTime] = useState('');
  const [subject, setSubject] = useState('');

  const fetchTimetable = async () => {
    try {
      const res = await API.get('/timetable');
      setTimetableList(res.data);
    } catch (err) {
      console.error('Error fetching timetable:', err);
    }
  };

  useEffect(() => {
    fetchTimetable();
  }, []);

  const handleAddTimetable = async (e) => {
    e.preventDefault();
    try {
      await API.post('/timetable', { className, time, subject });
      setClassName('');
      setTime('');
      setSubject('');
      fetchTimetable();
    } catch (err) {
      console.error('Error adding timetable:', err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Class Timetable</h2>
      
      <form onSubmit={handleAddTimetable} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Class Name (e.g. Class 10)" 
          value={className} 
          onChange={(e) => setClassName(e.target.value)} 
          required
          style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <input 
          type="text" 
          placeholder="Time (e.g. 08:00 AM - 09:00 AM)" 
          value={time} 
          onChange={(e) => setTime(e.target.value)} 
          required
          style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <input 
          type="text" 
          placeholder="Subject" 
          value={subject} 
          onChange={(e) => setSubject(e.target.value)} 
          required
          style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add Schedule
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>Class</th>
            <th>Time</th>
            <th>Subject</th>
          </tr>
        </thead>
        <tbody>
          {timetableList.length > 0 ? (
            timetableList.map((t) => (
              <tr key={t._id}>
                <td>{t.className}</td>
                <td>{t.time}</td>
                <td>{t.subject}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3" style={{ textAlign: 'center' }}>No Timetable here</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Timetable;