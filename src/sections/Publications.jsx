import React from 'react';

import publications from '../../content/publications.json';
import site from '../../content/site';
import Icon from '../components/Icon';
import { isFirstAuthor, paperLinkClass } from '../components/paper';

// Entries come from content/publications.json, written by
// scripts/fetch-publications.mjs (NASA ADS, by ORCID) — see README.
const Publications = () => (
  <section aria-label="Publications">
    {publications.map((p) => (
      <article key={p.bibcode || p.title} className="pub">
        <span className="meta">{p.year}</span>
        <div>
          <h3 className="item-title">
            <a
              className={paperLinkClass(p)}
              href={p.url}
              title={isFirstAuthor(p) ? 'First author' : undefined}
            >
              {p.title}
            </a>
          </h3>
          <p className="meta">
            {p.authors} · <i>{p.journal}</i>
            {p.doi && <span className="pub__doi"> · {p.doi}</span>}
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
