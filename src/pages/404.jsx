import React from 'react';
import { Link } from 'gatsby';

import site from '../../content/site';
import Layout from '../components/Layout';
import Seo from '../components/Seo';

const NotFoundPage = () => (
  <Layout>
    <Seo title={site.ui.notFoundTitle} />
    <h1 className="post-title post-title--flush">{site.ui.notFoundHeading}</h1>
    <p className="text">
      {site.ui.notFoundText}{' '}
      <Link to="/" className="text-link">
        {site.ui.notFoundLink}
      </Link>
      .
    </p>
  </Layout>
);

export default NotFoundPage;
