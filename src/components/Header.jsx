import { Link } from 'gatsby';
import React from 'react';
import { StaticImage } from 'gatsby-plugin-image';

import site from '../../content/site';
import cvAcademic from '../../content/cv/CV_academic.pdf';
import cvIndustry from '../../content/cv/CV_industry.pdf';
import Icon from './Icon';

const CVS = { academic: cvAcademic, industry: cvIndustry };

// Portrait, name, tagline, intro and profile links (texts: content/site.js).
const Header = () => {
  const cv = CVS[site.cvVersion] || cvAcademic;
  const links = [
    site.github && { icon: 'github', label: 'GitHub', href: site.github },
    { icon: 'cv', label: 'CV', href: cv, newTab: true },
    site.ads && { icon: 'ads', label: 'ADS', href: site.ads },
    site.researchgate && {
      icon: 'researchgate',
      label: 'ResearchGate',
      href: site.researchgate,
    },
    site.orcid && { icon: 'orcid', label: 'ORCID', href: site.orcid },
    site.email && {
      icon: 'mail',
      label: 'Mail',
      href: `mailto:${site.email}`,
    },
  ].filter(Boolean);

  return (
    <header className="header">
      <Link to="/" className="header__portrait">
        <StaticImage
          src="../assets/portrait.png"
          alt={site.name}
          placeholder="dominantColor"
          width={150}
          height={150}
        />
      </Link>
      <div className="header__text">
        <h1 className="header__name">
          <Link to="/">{site.name}</Link>
        </h1>
        {site.tagline && <p className="header__tagline">{site.tagline}</p>}
        <p className="header__intro">{site.description}</p>
        <nav className="links" aria-label="Profiles">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.newTab
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <Icon name={l.icon} />
              <span>{l.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
