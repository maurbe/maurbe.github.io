import { graphql } from 'gatsby';
import React from 'react';

import site from '../../content/site';
import Header from '../components/Header';
import Layout from '../components/Layout';
import Seo from '../components/Seo';
import Art from '../sections/Art';
import NotFound from './404';

// All Art & Science posts on one page (the home page shows them in a section).
const Blog = ({ data }) => {
  const posts = data.allMarkdownRemark.edges;
  if (!posts.length) return <NotFound />;

  return (
    <Layout>
      <Seo title={site.ui.artPageTitle} />
      <Header />
      <div style={{ paddingTop: 32 }}>
        <Art posts={posts} />
      </div>
    </Layout>
  );
};

export default Blog;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            title
            description
            thumbnail {
              publicURL
            }
          }
        }
      }
    }
  }
`;
