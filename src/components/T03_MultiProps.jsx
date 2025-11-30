import React from 'react';

function MultiplePropsComponent(props) {
  return (
    <p>Hello, **{props.name}**. You are **{props.age}** years old.</p>
  );
}

export default MultiplePropsComponent;