import { graphql } from 'gatsby';
import React, { useEffect, useState } from 'react';

import Header from '../components/header';
import Layout from '../components/layout';
import SectionAbout from '../components/section-about';
import SectionArt from '../components/section-art';
import SectionExperience from '../components/section-experience';
import SectionNav, { SECTIONS } from '../components/section-nav';
import SectionProjects from '../components/section-projects';
import SectionPublications from '../components/section-publications';
import SectionSkills from '../components/section-skills';
import SEO from '../components/seo';
import publications from '../data/publications.json';

const DEFAULT_SECTION = 'about';
const isSection = (id) => SECTIONS.some((s) => s.id === id);

const Index = ({ data }) => {
  const meta = data.site.siteMetadata;
  const posts = data.allMarkdownRemark.edges;
  const [active, setActive] = useState(DEFAULT_SECTION);

  // keep the open section in the URL hash (#projects) so it can be linked
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (isSection(id)) setActive(id);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const select = (id) => {
    setActive(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  const sections = SECTIONS.filter((s) => s.id !== 'art' || posts.length);

  return (
    <Layout>
      <SEO />
      <Header metadata={meta} />
      <div className="body">
        <SectionNav active={active} onSelect={select} sections={sections} />
        <main className="main">
          {active === 'about' && (
            <SectionAbout about={meta.about} aboutBody={meta.aboutBody} />
          )}
          {active === 'projects' && <SectionProjects projects={meta.projects} />}
          {active === 'publications' && (
            <SectionPublications publications={publications} adsUrl={meta.ads} />
          )}
          {active === 'experience' && (
            <SectionExperience
              experience={meta.experience}
              publications={publications}
            />
          )}
          {active === 'skills' && <SectionSkills skills={meta.skills} />}
          {active === 'art' && <SectionArt posts={posts} />}
        </main>
      </div>
    </Layout>
  );
};

export default Index;

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        name
        tagline
        description
        about
        aboutBody
        cvVersion
        email
        github
        ads
        researchgate
        orcid
        projects {
          name
          description
          link
          preview
        }
        experience {
          label
          name
          institution
          start
          end
          group
          summary
        }
        skills {
          name
          description
        }
      }
    }
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            title
            description
            thumbnail
          }
        }
      }
    }
  }
`;
