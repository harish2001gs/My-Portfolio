import React, { useState } from "react";
import "./index.css";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certifications from "./components/Certifications";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Welcome from "./components/Welcome"; // 👈 import it

function App() {
  const [activeSection, setActiveSection] = useState(null);
  const [entered, setEntered] = useState(false); // 👈 new state

  const handleLinkClick = (section) => {
    setActiveSection((prev) => (prev === section ? null : section));
  };

  if (!entered) {
    // 👈 Show Welcome page first
    return <Welcome onEnter={() => setEntered(true)} />;
  }

  return (
    <div>
      <Header onLinkClick={handleLinkClick} />
      <div className="content">
        <div className={`section-wrapper ${activeSection === "about" ? "" : "blur"}`}>
          <About />
        </div>
        <div className={`section-wrapper ${activeSection === "experience" ? "" : "blur"}`}>
          <Experience />
        </div>
        <div className={`section-wrapper ${activeSection === "skills" ? "" : "blur"}`}>
          <Skills />
        </div>
        <div className={`section-wrapper ${activeSection === "projects" ? "" : "blur"}`}>
          <Projects />
        </div>
        <div className={`section-wrapper ${activeSection === "certifications" ? "" : "blur"}`}>
          <Certifications />
        </div>
        <div className={`section-wrapper ${activeSection === "contact" ? "" : "blur"}`}>
          <Contact />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;

 