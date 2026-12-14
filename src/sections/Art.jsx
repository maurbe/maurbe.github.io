import { Link } from 'gatsby';
import React from 'react';

// Art & Science cards. Posts: content/art/<folder>/index.md
// (title, description, thumbnail in the frontmatter).
const Art = ({ posts = [] }) => (
  <section aria-label="Art & Science" className="art">
    {posts.map(({ node }) => (
      <figure key={node.fields.slug} style={{ margin: 0 }}>
        <Link to={node.fields.slug}>
          {node.frontmatter.thumbnail && (
            <img
              src={node.frontmatter.thumbnail.publicURL}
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

export default Art;
