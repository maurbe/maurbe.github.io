import { Link } from 'gatsby';
import React from 'react';

import cosmicWeb from '../../images/art/cosmic-web.jpg';
import volumeRendering from '../../images/art/volume-rendering.jpg';

// Thumbnails keyed by the post's frontmatter `thumbnail` value.
// TODO (refactor): move to gatsby-plugin-image via frontmatter images.
const THUMBS = {
  'cosmic-web': cosmicWeb,
  'volume-rendering': volumeRendering,
};

const SectionArt = ({ posts = [] }) => (
  <section aria-label="Art & Science" className="art">
    {posts.map(({ node }) => (
      <figure key={node.fields.slug} style={{ margin: 0 }}>
        <Link to={node.fields.slug}>
          {THUMBS[node.frontmatter.thumbnail] && (
            <img
              src={THUMBS[node.frontmatter.thumbnail]}
              alt={node.frontmatter.title}
            />
          )}
        </Link>
        <figcaption>
          <h3 className="item-title">
            <Link to={node.fields.slug}>{node.frontmatter.title}</Link>
          </h3>
          <p className="meta" style={{ fontSize: 15 }}>
            {node.frontmatter.description}
          </p>
        </figcaption>
      </figure>
    ))}
  </section>
);

export default SectionArt;
