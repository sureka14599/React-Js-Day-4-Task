import React from 'react';

function DestructuringComponent({ name, city }) {

    return (
    <p>**{name}** lives in **{city}** (Accessed via destructuring).</p>
  );
}

export default DestructuringComponent;