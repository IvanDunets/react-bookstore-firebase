import React from 'react';

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ 
        color: i <= rating ? '#ffcc00' : '#e4e4e4', 
        fontSize: '1.4rem',
        marginRight: '2px'
      }}>
        ★
      </span>
    );
  }
  return <div className="mb-3 d-flex align-items-center">{stars}</div>;
};

export default StarRating;