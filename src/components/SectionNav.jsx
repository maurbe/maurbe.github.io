import React from 'react';

// Left navigation (order + labels: content/sections.js).
const SectionNav = ({ active, onSelect, sections }) => (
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
