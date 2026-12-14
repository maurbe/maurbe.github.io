// Left navigation: order and labels of the home-page sections.
// `id` is also the URL hash (/#projects). Each id maps to a component in
// src/pages/index.jsx. 'art' is hidden automatically when there are no posts.
module.exports = {
  defaultSection: 'about',
  sections: [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'publications', label: 'Publications' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'art', label: 'Art & Science' },
  ],
};
