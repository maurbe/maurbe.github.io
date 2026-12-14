import { graphql } from 'gatsby';
import React, { useEffect, useState } from 'react';

import { defaultSection, sections as SECTIONS } from '../../content/sections';
import Header from '../components/Header';
import Layout from '../components/Layout';
import SectionNav from '../components/SectionNav';
import Seo from '../components/Seo';
import ThemeToggle from '../components/ThemeToggle';
import About from '../sections/About';
import Art from '../sections/Art';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Publications from '../sections/Publications';
import Skills from '../sections/Skills';

// Section id (content/sections.js) → component.
const COMPONENTS = {
  about: About,
  projects: Projects,
  publications: Publications,
  experience: Experience,
  skills: Skills,
  art: Art,
};

const isSection = (id) => SECTIONS.some((s) => s.id === id);

const Index = ({ data }) => {
  const posts = data.allMarkdownRemark.edges;
  const [active, setActive] = useState(defaultSection);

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
  const Active = COMPONENTS[active];

  return (
    <Layout>
      <Seo />
      <Header />
      <div className="body">
        <div className="side">
          <SectionNav active={active} onSelect={select} sections={sections} />
          <ThemeToggle />
        </div>
        <main className="main">{Active && <Active posts={posts} />}</main>
      </div>
    </Layout>
  );
};

export default Index;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            title
            description
            thumbnail {
              publicURL
            }
          }
        }
      }
    }
  }
`;
