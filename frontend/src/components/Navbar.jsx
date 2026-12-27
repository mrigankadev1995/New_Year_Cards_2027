import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        NewYear<span>Wishes By Mriganka</span>
      </a>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#gallery">Templates</a>
        <a href="#editor">Create Card</a>
      </div>
      <a href="#editor" className="nav-button">Create Yours</a>
    </nav>
  );
}
