import React from 'react';
import { Helmet } from 'react-helmet';

// Light theme only for now. Dark tokens exist in src/styles/tokens.css ([data-theme='dark']).
const Layout = ({ children }) => (
  <>
    <Helmet htmlAttributes={{ 'data-theme': 'light' }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap"
      />
    </Helmet>
    <div className="page">{children}</div>
  </>
);

export default Layout;
