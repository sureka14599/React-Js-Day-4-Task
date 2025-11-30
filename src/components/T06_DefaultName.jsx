import React from 'react';

function DefaultPropsComponent({ name }) {
  return (
    <p>Greeting: Welcome, **{name}**!</p>
  );
}

DefaultPropsComponent.defaultProps = {
  name: 'Guest' 
};

export default DefaultPropsComponent;