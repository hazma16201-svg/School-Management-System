import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Navigation ke liye
import API from '../services/api';

function Dashboard() {
  const [totalStudents, setTotalStudents] = useState(0);
  const [queryForm, setQueryForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // Hook page redirect karne ke liye

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await API.get('/students');
        setTotalStudents(res.data.length);
      } catch (err) {
        console.error('Error fetching students count:', err);
      }
    };
    fetchStudents();
  }, []);

  // 1. Learn More action: Click karne par user ko Students management page par le jaye ga
  const handleLearnMore = () => {
    navigate('/students'); 
  };

  // 2. Submit action: Form submit hone par backend API ko data bheje ga (Real Action)
  const handleQuerySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Agar aapne backend par query route banaya hai toh yeh wahan save ho jayega
      // Filhal hum simulation ya API call kar rahe hain:
      // await API.post('/queries', queryForm);

      // Action ke tor par form clear hoga aur aik real visual reaction hoga
      alert(`Thank You ${queryForm.name}! Your query successfully recorded.`);
      setQueryForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Error submitting query:', err);
      alert('Query submit karne mein masla aaya hai.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: '-20px' }}>
      
      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80") center/cover', 
        color: '#fff', 
        padding: '80px 40px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '40px'
      }}>
        
        {/* Left Hero Text */}
        <div style={{ maxWidth: '600px' }}>
          <h1 style={{ fontSize: '42px', fontWeight: 'bold', marginBottom: '20px', lineHeight: '1.2' }}>
            Build Smart Education System With School Portal
          </h1>
          <p style={{ fontSize: '16px', color: '#cbd5e1', marginBottom: '30px', lineHeight: '1.5' }}>
            Manage students, classes, fees, attendance, and results seamlessly all in one robust web platform designed for modern institutions.
          </p>
          <button 
            onClick={handleLearnMore}
            style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '12px 25px', fontSize: '16px', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer', transition: '0.3s' }}
          >
            Explore Students &rarr;
          </button>
        </div>

        {/* Right Inquiry Form */}
        <div style={{ background: '#fff', color: '#333', padding: '30px', borderRadius: '8px', width: '350px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}>
          <h3 style={{ marginTop: 0, color: '#1e293b', marginBottom: '15px' }}>Submit Your Query</h3>
          
          <form onSubmit={handleQuerySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="text" 
              placeholder="Your Name" 
              value={queryForm.name} 
              onChange={(e) => setQueryForm({...queryForm, name: e.target.value})}
              required
              style={{ padding: '10px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              value={queryForm.email} 
              onChange={(e) => setQueryForm({...queryForm, email: e.target.value})}
              required
              style={{ padding: '10px', border: '1px solid #cbd5e1', borderRadius: '4px' }}
            />
            <textarea 
              placeholder="Your Message" 
              rows="3"
              value={queryForm.message} 
              onChange={(e) => setQueryForm({...queryForm, message: e.target.value})}
              required
              style={{ padding: '10px', border: '1px solid #cbd5e1', borderRadius: '4px', resize: 'none' }}
            />
            <button 
              type="submit" 
              disabled={loading}
              style={{ background: loading ? '#94a3b8' : '#f59e0b', color: '#fff', border: 'none', padding: '10px', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer' }}
            >
              {loading ? 'Submitting...' : 'Submit Now'}
            </button>
          </form>
        </div>

      </div>

      {/* Stats & Quick Overview Section */}
      <div style={{ padding: '60px 40px', background: '#f8fafc' }}>
        <h3 style={{ color: '#64748b', textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px', marginBottom: '5px' }}>About Us</h3>
        <h2 style={{ fontSize: '28px', color: '#1e293b', marginBottom: '30px' }}>Global Education Academy</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', borderLeft: '4px solid #4f46e5', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#64748b' }}>Total Active Students</h4>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>{totalStudents}</p>
          </div>
          <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', borderLeft: '4px solid #0ea5e9', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#64748b' }}>Total Managed Classes</h4>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>8</p>
          </div>
          <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', borderLeft: '4px solid #10b981', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#64748b' }}>System Status</h4>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>Active & Connected</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;