import React from 'react';
import { Helmet } from 'react-helmet';

// Theme (data-theme on <html>): set by gatsby-ssr.js + ThemeToggle.
const Layout = ({ children }) => (
  <>
    <Helmet>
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
