import React, { useState } from 'react';

import projects from '../../content/projects';
import Icon from '../components/Icon';
import ProjectPreview from '../components/ProjectPreview';

const ProjectRow = ({ project }) => {
  const [channel, setChannel] = useState(-1);
  const next = () => setChannel((c) => (c + 1) % 4);
  const cycles = project.preview === 'ember2';

  return (
    <a
      className="project"
      href={project.link}
      onMouseEnter={cycles ? next : undefined}
      onFocus={cycles ? next : undefined}
    >
      <ProjectPreview type={project.preview} channel={channel} />
      <div>
        <h3 className="project__title">
          {project.name}
          <Icon name="arrow" size={16} />
        </h3>
        <p className="text">{project.description}</p>
      </div>
    </a>
  );
};

// Texts: content/projects.js
const Projects = () => (
  <section aria-label="Projects">
    {projects.map((p) => (
      <ProjectRow key={p.name} project={p} />
    ))}
  </section>
);

export default Projects;
