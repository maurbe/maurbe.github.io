import React from 'react';

const SectionAbout = ({ about, aboutBody }) => (
  <section aria-label="About">
    <p className="lede">{about}</p>
    {aboutBody && <p className="text">{aboutBody}</p>}
  </section>
);

export default SectionAbout;
