import React from 'react';

function UserCard({ name, age, city }) {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      padding: '15px', 
      margin: '10px',
      backgroundColor: '#fff',
      minWidth: '200px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <h5 style={{ margin: '0 0 10px 0', color: '#333' }}>{name}</h5>
      <p style={{ margin: '5px 0', fontSize: '14px' }}><b>Вік:</b> {age}</p>
      <p style={{ margin: '5px 0', fontSize: '14px' }}><b>Місто:</b> {city}</p>
    </div>
  );
}

export default UserCard;