import React from 'react';

function ConditionalGreeting({ name }) {
  const greetingName = name && name.trim() !== '' ? name : 'Guest';
  
  return (
    <p>**Welcome, {greetingName}**</p>
  );
}

export default ConditionalGreeting;