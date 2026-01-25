import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <div className="icons">
        <a href="mailto:harish2001gs@gmail.com" target="_blank" rel="noopener noreferrer">
          <FaEnvelope size={40} color="#EA4335" />
        </a>
        <a href="https://github.com/harish2001gs" target="_blank" rel="noopener noreferrer">
          <FaGithub size={40} color="#fff" />
        </a>
        <a href="https://www.linkedin.com/in/harish-s-7289431aa" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={40} color="#0A66C2" />
        </a>
      </div>
    </section>
  );
};

export default Contact;
