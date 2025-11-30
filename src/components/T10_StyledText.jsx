import React from 'react';

function StyledText({ text, color }) {
  const style = {
    color: color, 
    fontWeight: 'bold'
  };
  
  return (
    <p>Styled Text: <span style={style}>{text}</span></p>
  );
}

export default StyledText;