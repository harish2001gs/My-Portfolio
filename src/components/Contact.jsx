import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" style={styles.section}>
      <h2>Contact</h2>
      <div style={styles.icons}>
        <a href="mailto:harish2001gs@gmail.com" target="_blank" rel="noopener noreferrer">
          <FaEnvelope size={40} color="#EA4335" />
        </a>
        <a href="https://github.com/harish2001gs" target="_blank" rel="noopener noreferrer">
          <FaGithub size={40} color="#fff" />
        </a>
        <a href="https://linkedin.com/in/harish-s-7289431aa" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={40} color="#0A66C2" />
        </a>
      </div>
    </section>
  );
};

// ✅ Keep styles inside the same file
const styles = {
  section: {
    padding: '40px',
    textAlign: 'center',
    color: 'white',
  },
  icons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '15px',
  },
};

export default Contact;
