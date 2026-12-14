import { Link } from 'gatsby';
import React from 'react';
import { StaticImage } from 'gatsby-plugin-image';

import Icon from '../icons';
import cvAcademic from '../../documents/CV_academic.pdf';
import cvIndustry from '../../documents/CV_industry.pdf';

const CVS = { academic: cvAcademic, industry: cvIndustry };

const Header = ({ metadata = {} }) => {
  const cv = CVS[metadata.cvVersion] || cvAcademic;
  const links = [
    metadata.github && { icon: 'github', label: 'GitHub', href: metadata.github },
    { icon: 'cv', label: 'CV', href: cv, newTab: true },
    metadata.ads && { icon: 'ads', label: 'ADS', href: metadata.ads },
    metadata.researchgate && {
      icon: 'researchgate',
      label: 'ResearchGate',
      href: metadata.researchgate,
    },
    metadata.orcid && { icon: 'orcid', label: 'ORCID', href: metadata.orcid },
    metadata.email && {
      icon: 'mail',
      label: 'Mail',
      href: `mailto:${metadata.email}`,
    },
  ].filter(Boolean);

  return (
    <header className="header">
      <Link to="/" className="header__portrait">
        <StaticImage
          src="../../images/portrait.png"
          alt={metadata.name}
          placeholder="dominantColor"
          width={150}
          height={150}
        />
      </Link>
      <div className="header__text">
        <h1 className="header__name">
          <Link to="/">{metadata.name}</Link>
        </h1>
        {metadata.tagline && (
          <p className="header__tagline">{metadata.tagline}</p>
        )}
        <p className="header__intro">{metadata.description}</p>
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
