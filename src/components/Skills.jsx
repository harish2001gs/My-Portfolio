import React from "react";

const skills = [
  {
    category: "Languages",
    items: ["Python", "C", "C++", "Java", "Javascript"],
  },
  {
    category: "Frameworks",
    items: ["Angular", "React", "Node.js", "Django"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "VS Code", "Figma"],
  },
  {
    category: "Databases / Cloud",
    items: ["MySQL", "Firebase", "GCP"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="container card" style={styles.section}>
      <h2 style={styles.heading}>Technical Skills</h2>
      <div style={styles.skillsContainer}>
        {skills.map((group) => (
          <div key={group.category} style={styles.category}>
            <h3 style={styles.categoryTitle}>{group.category}</h3>
            <ul style={styles.skillList}>
              {group.items.map((skill) => (
                <li key={skill} style={styles.skillItem}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    textAlign: "center",
    padding: "40px 20px",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "30px",
    color: "#fff",
  },
  skillsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
    justifyContent: "center",
  },
  category: {
    background: "rgba(255, 255, 255, 0.08)",
    borderRadius: "12px",
    padding: "20px",
    backdropFilter: "blur(10px)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  categoryTitle: {
    fontSize: "1.2rem",
    color: "#00BFFF",
    marginBottom: "15px",
  },
  skillList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    color: "#eee",
    fontSize: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  skillItem: {
    background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "8px",
    padding: "8px 12px",
    transition: "background 0.3s ease",
  },
};

export default Skills;
