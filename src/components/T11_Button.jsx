import React from 'react';

function Clicker({ onButtonClick }) {
  return (
    <button onClick={onButtonClick}>Click Me (Alert)</button>
  );
}

export default Clicker;