import React from "react";
import "./Menubar.css";

const Menubar = () => {
  return (
    <menubar className="menubar">
      <div className="logo">
        <h1>My Website</h1>
      </div>
      <nav>
        <ul className="nav-links">
          <li>
            <a href="#profile">Profile</a>
          </li>
          <li>
            <a href="#about">Theme</a>
          </li>
          <li>
            <a href="#services">setting</a>
          </li>
          <li>
            <a href="#contact">logout</a>
          </li>
        </ul>
      </nav>
    </menubar>
  );
};

export default Menubar;