import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "My Portfolio",
      description: "This portfolio website built with React and Vite.",
      link: "https://github.com/harish2001gs/my-portfolio",
    },
    {
      title: "Mobile Store Management",
      description: "Made with vue and django framework as like of real mobile managing website.",
      link: "https://github.com/harish2001gs/mobile-store-management",
    },
    {
      title: "Personalized Discussion Posting System",
      description: "Made with django framework integration with Gen-AI",
      link: "https://github.com/harish2001gs/personalized-discussion-posting",
    },
    {
      title: "Music Recommender System",
      description: "Content Based, Collaborative Based, Popularity Based. Made with Pytorch and tensorflow.",
      link: "https://github.com/harish2001gs/Music_Recommender_System",
    },
  ];

  return (
    <section id="projects" className="container">
      <h2>Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div key={index} className="card project-card">
            <h4>{project.title}</h4>
            <p>{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              GitHub Repo
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
