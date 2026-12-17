import React, { useState, useEffect } from 'react';
import API from '../services/api';

function Results() {
  const [resultsList, setResultsList] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [subject, setSubject] = useState('');
  const [marks, setMarks] = useState('');

  const fetchResults = async () => {
    try {
      const res = await API.get('/results');
      setResultsList(res.data);
    } catch (err) {
      console.error('Error fetching results:', err);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const handleAddResult = async (e) => {
    e.preventDefault();
    try {
      await API.post('/results', { studentName, subject, marks });
      setStudentName('');
      setSubject('');
      setMarks('');
      fetchResults();
    } catch (err) {
      console.error('Error adding result:', err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Student Results</h2>
      
      <form onSubmit={handleAddResult} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Student Name" 
          value={studentName} 
          onChange={(e) => setStudentName(e.target.value)} 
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
        <input 
          type="text" 
          placeholder="Marks (e.g. 88/100)" 
          value={marks} 
          onChange={(e) => setMarks(e.target.value)} 
          required
          style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add Result
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>Student Name</th>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {resultsList.length > 0 ? (
            resultsList.map((res) => (
              <tr key={res._id}>
                <td>{res.studentName}</td>
                <td>{res.subject}</td>
                <td>{res.marks}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3" style={{ textAlign: 'center' }}>No Result here</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Results;