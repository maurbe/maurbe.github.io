import React, { useState } from 'react';

import Icon from '../icons';
import ProjectPreview from '../project-previews';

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

const SectionProjects = ({ projects = [] }) => (
  <section aria-label="Projects">
    {projects.map((p) => (
      <ProjectRow key={p.name} project={p} />
    ))}
  </section>
);

export default SectionProjects;
