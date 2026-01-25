import React from "react";

const Header = ({ onLinkClick }) => {
  return (
    <header>
      <div className="title-container">
        <h1>Harish S</h1>
        <p className="tagline">Cloud Engineer | Software Developer | Innovator</p>
      </div>
      <nav>
        <a href="#about" onClick={() => onLinkClick("about")}>About</a>
        <a href="#experience" onClick={() => onLinkClick("experience")}>Experience</a>
        <a href="#skills" onClick={() => onLinkClick("skills")}>Skills</a>
        <a href="#projects" onClick={() => onLinkClick("projects")}>Projects</a>
        <a href="#certifications" onClick={() => onLinkClick("certifications")}>Certifications</a>
        <a href="#contact" onClick={() => onLinkClick("contact")}>Contact</a>
      </nav>
    </header>
  );
};

export default Header;
