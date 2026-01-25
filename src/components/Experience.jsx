import React from "react";

const experiences = [
  {
    role: "Associate Software Developer",
    company: "Virtusa",
    duration: "Jun 2025 – Present",
    description: [
      "Developed and maintained dynamic, responsive web applications using Angular and TypeScript.",
      "Integrated RESTful APIs and implemented reusable UI components for scalable front-end architecture.",
      "Worked on deployment and application management using Red Hat OpenShift for containerized microservices.",
      "Collaborated with backend teams to ensure seamless communication between front-end and cloud-based services.",
      "Optimized application performance, improving load times and enhancing user experience across devices.",
      "Participated in Agile development cycles, contributing to sprint planning, code reviews, and testing phases."
    ],
  },

  {
    role: "Associate Cloud Engineer",
    company: "Virtusa",
    duration: "Jan 2024 – Sep 2024",
    description: [
      "Deployed and managed scalable cloud solutions using Google Cloud Platform (GCP), including Compute Engine, Cloud Functions, and Cloud Storage.",
      "Assisted in automating infrastructure provisioning using Terraform and CI/CD pipelines, improving deployment efficiency by 35%.",
      "Monitored cloud performance and optimized resource utilization to reduce operational costs.",
      "Collaborated with software developers to containerize applications using Docker and orchestrate them via Kubernetes.",
      "Implemented security best practices such as IAM role-based access control and data encryption for cloud services.",
    ],
  },
  {
    role: "Web Developer Trainee",
    company: "TCS",
    duration: "Sep 2022 – Feb 2023",
    description: [
      "Built dynamic and responsive web pages using HTML, CSS, and JavaScript.",
      "Collaborated in a team of 5 to develop a student attendance dashboard for a client.",
      "Optimized website performance, reducing page load time by 20%.",
      "Participated in code reviews and implemented UI/UX feedback to improve design consistency.",
      "Gained hands-on experience with version control using Git and GitHub for collaborative development."
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Innomatics Research Labs",
    duration: "June 2021 – May 2022",
    description: [
      "Worked on end-to-end data analysis processes — from data extraction and preprocessing to visualization and reporting.",
      "Utilized Python, SQL, and Power BI to derive insights from structured and unstructured data.",
      "Automated repetitive data workflows using Pandas and NumPy, improving analysis efficiency by 30%.",
      "Presented findings to stakeholders through clear, interactive dashboards."
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="container card" style={styles.section}>
      <h2 style={styles.heading}>Experience</h2>
      <div style={styles.timeline}>
        {experiences.map((exp, index) => (
          <div key={index} style={styles.card}>
            <h3 style={styles.role}>{exp.role}</h3>
            <h4 style={styles.company}>{exp.company}</h4>
            <p style={styles.duration}>{exp.duration}</p>
            <ul style={styles.descriptionList}>
              {exp.description.map((line, i) => (
                <li key={i} style={styles.descriptionItem}>{line}</li>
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
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    position: "relative",
    paddingLeft: "1rem",
  },
  card: {
    background: "rgba(255, 255, 255, 0.08)",
    borderRadius: "12px",
    padding: "20px",
    textAlign: "left",
    position: "relative",
    backdropFilter: "blur(10px)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  role: {
    color: "#00BFFF",
    fontSize: "1.3rem",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  company: {
    fontSize: "1.1rem",
    color: "#FFD700",
    marginBottom: "5px",
  },
  duration: {
    fontSize: "0.9rem",
    fontStyle: "italic",
    color: "#ccc",
    marginBottom: "10px",
  },
  descriptionList: {
    color: "#eee",
    lineHeight: "1.6",
    fontSize: "1rem",
    margin: 0,
    paddingLeft: "20px",
  },
  descriptionItem: {
    marginBottom: "8px",
  },
};

export default Experience;
