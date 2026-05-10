import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <h3>{project.titre}</h3>
      <p>{project.description}</p>
      <div className="tech-stack">
        {project.technologies.map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
      </div>
      <a href={project.lien} target="_blank" rel="noreferrer" className="project-link">
        Voir sur GitHub
      </a>
    </div>
  );
};

export default ProjectCard;