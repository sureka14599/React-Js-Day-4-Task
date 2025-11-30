import React from 'react';

function UserInfoComponent({ user }) {
  return (
    <ul>
      <li>Name: **{user.name}**</li>
      <li>Email: **{user.email}**</li>
      <li>Phone: **{user.phone}**</li>
    </ul>
  );
}

export default UserInfoComponent;