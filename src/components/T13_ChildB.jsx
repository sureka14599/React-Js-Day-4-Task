import React from 'react';

function ChildB({ data }) {
  return (
    <div style={{ border: '1px dashed green', padding: '10px', margin: '5px', backgroundColor: '#efe' }}>
      <p>Child B received: **{data}**</p>
    </div>
  );
}

export default ChildB;