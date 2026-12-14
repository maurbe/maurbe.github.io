import { graphql } from 'gatsby';
import React from 'react';

import site from '../../content/site';
import Header from '../components/Header';
import Layout from '../components/Layout';
import Seo from '../components/Seo';

// One Art & Science post (content/art/<folder>/index.md).
const BlogPost = ({ data }) => {
  const post = data.markdownRemark;

  return (
    <Layout>
      <Seo title={post.frontmatter.title} />
      <Header />
      <h1 className="post-title">{post.frontmatter.title}</h1>
      <p className="meta">
        {`${site.ui.postedOn} `}
        {post.frontmatter.date}
      </p>
      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </Layout>
  );
};

export default BlogPost;

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      excerpt(pruneLength: 160)
      html
      frontmatter {
        title
        date(formatString: "MMMM D, YYYY")
        description
      }
    }
  }
`;
