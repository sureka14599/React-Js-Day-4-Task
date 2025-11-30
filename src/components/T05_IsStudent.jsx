import React from 'react';

function BooleanPropComponent({ isStudent }) {
  return (
    <p>Status: **{isStudent ? "Student" : "Not a Student"}**</p>
  );
}

export default BooleanPropComponent;