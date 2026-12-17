import React, { useState, useEffect } from 'react';
import API from '../services/api';

function Students() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [className, setClassName] = useState('');

    // Backend se students fetch karna
    const fetchStudents = async () => {
        try {
            const response = await API.get('/students');
            setStudents(response.data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Naya student add karne ka function
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/students', { name, email, studentClass: className, rollNo: "101" });
            setName('');
            setEmail('');
            setClassName('');
            fetchStudents(); // List refresh karne ke liye
        } catch (error) {
            console.error('Error adding student:', error);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Students Management</h2>

            {/* Student Add Form */}
            <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input 
                    type="text" 
                    placeholder="Student Name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                    style={{ padding: '8px' }}
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    style={{ padding: '8px' }}
                />
                <input 
                    type="text" 
                    placeholder="Class" 
                    value={className} 
                    onChange={(e) => setClassName(e.target.value)} 
                    required 
                    style={{ padding: '8px' }}
                />
                <button type="submit" style={{ padding: '8px 15px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    Add Student
                </button>
            </form>

            {/* Students Table */}
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', color: '#333' }}>
                <thead>
                    <tr style={{ background: '#f4f4f4' }}>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Class</th>
                    </tr>
                </thead>
                <tbody>
                    {students.length > 0 ? (
                        students.map((student) => (
                            <tr key={student._id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.studentClass}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" style={{ textAlign: 'center' }}>Koi student mojood nahi hai.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Students;