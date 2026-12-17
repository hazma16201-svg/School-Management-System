import React, { useState } from 'react';

function Classes() {
  const [classesList, setClassesList] = useState([
    { id: 1, className: 'Class 9', teacher: 'Sir Ahmed' },
    { id: 2, className: 'Class 10', teacher: 'Maam Aisha' }
  ]);
  const [className, setClassName] = useState('');
  const [teacher, setTeacher] = useState('');

  const handleAddClass = (e) => {
    e.preventDefault();
    if (!className || !teacher) return;
    setClassesList([...classesList, { id: Date.now(), className, teacher }]);
    setClassName('');
    setTeacher('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Classes Management</h2>
      <form onSubmit={handleAddClass} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Class Name (e.g. Class 8)" 
          value={className} 
          onChange={(e) => setClassName(e.target.value)} 
          style={{ padding: '8px' }}
        />
        <input 
          type="text" 
          placeholder="Class Teacher" 
          value={teacher} 
          onChange={(e) => setTeacher(e.target.value)} 
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', background: '#333', color: '#fff' }}>Add Class</button>
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>Class Name</th>
            <th>Class Teacher</th>
          </tr>
        </thead>
        <tbody>
          {classesList.map((cls) => (
            <tr key={cls.id}>
              <td>{cls.className}</td>
              <td>{cls.teacher}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Classes