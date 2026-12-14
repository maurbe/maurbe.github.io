import React from 'react';

export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'art', label: 'Art & Science' },
];

const SectionNav = ({ active, onSelect, sections = SECTIONS }) => (
  <nav className="nav" aria-label="Sections">
    {sections.map((s) => (
      <button
        key={s.id}
        type="button"
        aria-current={active === s.id ? 'page' : undefined}
        onClick={() => onSelect(s.id)}
      >
        {s.label}
      </button>
    ))}
  </nav>
);

export default SectionNav;
