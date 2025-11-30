import React from 'react';

function ChildA({ data }) {
  return (
    <div style={{ border: '1px dashed blue', padding: '10px', margin: '5px', backgroundColor: '#eef' }}>
      <p>Child A received: **{data}**</p>
    </div>
  );
}

export default ChildA;