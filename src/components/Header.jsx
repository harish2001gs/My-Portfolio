import React from "react";

const Header = ({ onLinkClick }) => {
  return (
    <header style={styles.header}>
      <div style={styles.titleContainer}>
        <h1 style={styles.title}>Harish S</h1>
        <p style={styles.tagline}>Cloud Engineer | Software Developer | Innovator</p>
      </div>
      <nav style={styles.nav}>
        <a href="#about" style={styles.link} onClick={() => onLinkClick("about")}>About</a>
        <a href="#experience" style={styles.link} onClick={() => onLinkClick("experience")}>Experience</a>
        <a href="#skills" style={styles.link} onClick={() => onLinkClick("skills")}>Skills</a>
        <a href="#projects" style={styles.link} onClick={() => onLinkClick("projects")}>Projects</a>
        <a href="#certifications" style={styles.link} onClick={() => onLinkClick("certifications")}>Certifications</a>
        <a href="#contact" style={styles.link} onClick={() => onLinkClick("contact")}>Contact</a>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    padding: "20px",
    backgroundColor: "#1e1e2f",
    color: "white",
    display: "flex",
    flexDirection: "column", // stack name, tagline, and nav
    alignItems: "center",
    textAlign: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
  },
  titleContainer: {
    marginBottom: "10px",
  },
  title: {
    margin: 0,
    fontSize: "2rem",
    fontWeight: "700",
  },
  tagline: {
    marginTop: "5px",
    fontSize: "1.1rem",
    color: "#a0aec0",
    fontStyle: "italic",
  },
  nav: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "10px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "1rem",
    transition: "color 0.3s",
  },
};

export default Header;
