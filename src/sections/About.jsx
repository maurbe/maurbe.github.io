import React from 'react';

import { about, aboutBody } from '../../content/about';

// Texts: content/about.js
const About = () => (
  <section aria-label="About">
    <p className="lede">{about}</p>
    {aboutBody && <p className="text">{aboutBody}</p>}
  </section>
);

export default About;
