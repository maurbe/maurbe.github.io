import React from 'react';

const SectionSkills = ({ skills = [] }) => (
  <section aria-label="Skills" className="grid-2">
    {skills.map((s) => (
      <div key={s.name}>
        <h3 className="item-title" style={{ marginBottom: 6 }}>
          {s.name}
        </h3>
        <p className="text">{s.description}</p>
      </div>
    ))}
  </section>
);

export default SectionSkills;
