import React from 'react';

import publications from '../../content/publications.json';
import site from '../../content/site';
import Icon from '../components/Icon';

// Entries come from content/publications.json, written by
// scripts/fetch-publications.mjs (NASA ADS, by ORCID) — see README.
const Publications = () => (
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
    {site.ads && (
      <a className="more-link" href={site.ads}>
        <Icon name="ads" /> {site.ui.adsMoreLink}
      </a>
    )}
  </section>
);

export default Publications;
