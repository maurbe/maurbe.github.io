import { graphql } from 'gatsby';
import React from 'react';

import Header from '../components/header';
import Layout from '../components/layout';
import SectionArt from '../components/section-art';
import SEO from '../components/seo';
import NotFound from './404';

// All Art & Science posts on one page (the home page shows them in a section).
const Blog = ({ data }) => {
  const posts = data.allMarkdownRemark.edges;
  if (!posts.length) return <NotFound />;

  return (
    <Layout>
      <SEO title="Art & Science" />
      <Header metadata={data.site.siteMetadata} />
      <div style={{ paddingTop: 32 }}>
        <SectionArt posts={posts} />
      </div>
    </Layout>
  );
};

export default Blog;

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        name
        tagline
        description
        cvVersion
        email
        github
        ads
        researchgate
        orcid
      }
    }
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            title
            description
            thumbnail
          }
        }
      }
    }
  }
`;
