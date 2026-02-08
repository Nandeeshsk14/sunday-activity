// Header.js
import React from 'react';

function Header(props) {
  return (
    <header className="header">
      {/* Using props to display a dynamic title (Requirement: Pass basic props) */}
      <h1>{props.title}</h1>
    </header>
  );
}

export default Header;