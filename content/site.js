// Site-wide info: header (name, tagline, intro, profile links), CV choice,
// SEO title and small UI strings. Section texts live in the other files here.
const orcidId = '0000-0002-2930-9509';

module.exports = {
  // Site URL for when it goes live
  siteUrl: `https://maurbe.github.io/`,
  // Your Name (header + browser/app name)
  name: 'Mauro Bernardini',
  // Browser tab title ("<page> | <title>")
  title: `Portfolio`,
  // Line under the name in the header
  tagline: `Astrophysicist & data scientist · Humboldt Fellow at AIP Potsdam`,
  // Intro under the tagline; also the SEO/meta description
  description: `Humboldt Fellow with research experience in numerical galaxy formation, high-performance computing and data science, based at AIP in Potsdam, Germany. My interests focus on numerical and visualization methods, machine learning applications and AI integration for scientific analysis pipelines.`,
  // Which CV the CV link opens: 'academic' → /cv-academic.pdf, 'industry' → /cv-industry.pdf
  // (files: static/cv-academic.pdf, static/cv-industry.pdf)
  cvVersion: `academic`,
  // Mail link in the header (hidden when empty)
  email: `mauro.bernardini1313@gmail.com`,
  // ORCID iD: used for the ADS + ORCID links and by scripts/fetch-publications.mjs
  orcidId,
  // Profile links in the header (remove one to hide it)
  github: `https://github.com/maurbe`,
  ads: `https://ui.adsabs.harvard.edu/search/q=orcid%3A%22${orcidId}%22&sort=date%20desc%2C%20bibcode%20desc&p_=0`,
  researchgate: `https://www.researchgate.net/scientific-contributions/Mauro-Bernardini-2182139395`,
  orcid: `https://orcid.org/${orcidId}`,
  // Small UI strings
  ui: {
    adsMoreLink: 'Full list on ADS',
    postedOn: 'Posted on',
    artPageTitle: 'Art & Science',
    notFoundTitle: 'Not found',
    notFoundHeading: '404: Not Found',
    notFoundText: "You just hit a route that doesn't exist.",
    notFoundLink: 'Return to safety',
  },
};
