import React from 'react';

import Icon from '../icons';

// Entries come from src/data/publications.json, written by
// scripts/fetch-publications.mjs (NASA ADS, by ORCID) — see HANDOFF.md.
const SectionPublications = ({ publications = [], adsUrl }) => (
  <section aria-label="Publications">
    {publications.map((p) => (
      <article key={p.bibcode || p.title} className="pub">
        <span className="meta">{p.year}</span>
        <div>
          <h3 className="item-title">
            <a href={p.url}>{p.title}</a>
          </h3>
          <p className="meta">
            {p.authors} · <i>{p.journal}</i>
            {p.doi ? ` · ${p.doi}` : ''}
          </p>
        </div>
      </article>
    ))}
    {adsUrl && (
      <a className="more-link" href={adsUrl}>
        <Icon name="ads" /> Full list on ADS
      </a>
    )}
  </section>
);

export default SectionPublications;
