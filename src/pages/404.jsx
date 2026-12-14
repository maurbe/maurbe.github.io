import React from 'react';
import { Link } from 'gatsby';

import Layout from '../components/layout';
import SEO from '../components/seo';

const NotFoundPage = () => (
  <Layout>
    <SEO title="Not found" />
    <h1 className="post-title" style={{ marginTop: 0 }}>
      404: Not Found
    </h1>
    <p className="text">
      You just hit a route that doesn&apos;t exist.{' '}
      <Link to="/" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
        Return to safety
      </Link>
      .
    </p>
  </Layout>
);

export default NotFoundPage;
