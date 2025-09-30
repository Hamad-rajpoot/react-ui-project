import React from "react";
import { Link } from "react-router-dom";
import "./HeaderFooter.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">MyWebsite</div>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
};

export default Header;
