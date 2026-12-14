import React from 'react';
import { Link } from 'gatsby';

import site from '../../content/site';
import Layout from '../components/Layout';
import Seo from '../components/Seo';

const NotFoundPage = () => (
  <Layout>
    <Seo title={site.ui.notFoundTitle} />
    <h1 className="post-title" style={{ marginTop: 0 }}>
      {site.ui.notFoundHeading}
    </h1>
    <p className="text">
      {site.ui.notFoundText}{' '}
      <Link to="/" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
        {site.ui.notFoundLink}
      </Link>
      .
    </p>
  </Layout>
);

export default NotFoundPage;
