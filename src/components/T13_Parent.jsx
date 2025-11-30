import React from 'react';
import ChildDisplayA from './T13_ChildA.jsx'; 
import ChildDisplayB from './T13_ChildB.jsx';

function ParentCommunication() {
  const sharedData = "Data from Parent to both Children.";

  return (
    <div style={{ border: '2px solid orange', padding: '15px' }}>
      <p style={{ fontWeight: 'bold' }}>Parent Component</p>
      
      <ChildDisplayA data={sharedData} /> 
      <ChildDisplayB data={sharedData} />
    </div>
  );
}

export default ParentCommunication;