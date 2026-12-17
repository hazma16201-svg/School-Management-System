import React, { useState, useEffect } from 'react';
import API from '../services/api';

function Fees() {
  const [feesList, setFeesList] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('Paid');

  const fetchFees = async () => {
    try {
      const res = await API.get('/fees');
      setFeesList(res.data);
    } catch (err) {
      console.error('Error fetching fees:', err);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const handleAddFee = async (e) => {
    e.preventDefault();
    try {
      await API.post('/fees', { studentName, amount, status });
      setStudentName('');
      setAmount('');
      fetchFees();
    } catch (err) {
      console.error('Error adding fee:', err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Fee Management</h2>
      
      <form onSubmit={handleAddFee} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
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
          placeholder="Amount (Rs)" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          required
          style={{ padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }}>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>
        <button type="submit" style={{ padding: '8px 15px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add Fee Record
        </button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>Student Name</th>
            <th>Amount (Rs)</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {feesList.length > 0 ? (
            feesList.map((fee) => (
              <tr key={fee._id}>
                <td>{fee.studentName}</td>
                <td>{fee.amount}</td>
                <td style={{ color: fee.status === 'Paid' ? 'green' : 'red', fontWeight: 'bold' }}>{fee.status}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3" style={{ textAlign: 'center' }}>No Record here</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Fees;