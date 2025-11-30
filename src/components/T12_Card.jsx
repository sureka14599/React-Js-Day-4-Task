import React from 'react';

function Card({ title, description }) {
  const cardStyle = {
    border: '1px solid #ccc',
    padding: '15px',
    borderRadius: '8px',
    maxWidth: '300px'
  };

  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;