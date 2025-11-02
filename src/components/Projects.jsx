import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="container card">
      <h2>Projects</h2>
      <div className="card">
        <h3>My Portfolio</h3>
        <p>This portfolio website built with React and Vite.</p>
        <a href="#" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
      </div>
      <div className="card">
        <h3>Mobile Store Management</h3>
        <p>Made with vue and django framework as like of real mobile managing website.</p>
        <a href="https://github.com/harish2001gs/mobile-store-management" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
      </div>
      <div className="card">
        <h3>Personalized Discussion Posting System</h3>
        <p>Made with django framework integration with Gen-AI</p>
        <a href="https://github.com/harish2001gs/mobile-store-management" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
      </div>     
      <div className="card">
        <h3>Music Recommender System(Content Based, Collaborative Based, Popularity Based)</h3>
        <p>Made with Pytorch and tensorflow</p>
        <a href="https://github.com/harish2001gs/Music_Recommender_System" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
      </div>        
    
    </section>
  );
};

export default Projects;
