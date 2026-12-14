module.exports = {
  siteMetadata: {
    // Site URL for when it goes live
    siteUrl: `https://maurbe.github.io/`,
    // Your Name
    name: 'Mauro Bernardini',
    // Main Site Title
    title: `Portfolio`,
    // Line under the name in the header
    tagline: `Astrophysicist & data scientist · Humboldt Fellow at AIP Potsdam`,
    // Which CV the CV link opens: 'academic' or 'industry' (both PDFs stay in src/documents)
    cvVersion: `academic`,
    // TODO: real address
    email: `[EMAIL]`,
    // ORCID iD used by scripts/fetch-publications.mjs
    orcidId: `0000-0002-2930-9509`,
    // Description that goes under your name in main bio
    description: `Humboldt Fellow with research experience in numerical galaxy formation, high-performance computing and data science, based at AIP in Potsdam, Germany. My interests focus on numerical and visualization methods, machine learning applications and AI integration for scientific analysis pipelines.`,
    // Optional: Twitter account handle
    // author: `@rfitzio`,
    // Optional: Github account URL
    github: `https://github.com/maurbe`,
    ads: `https://ui.adsabs.harvard.edu/search/q=orcid%3A%220000-0002-2930-9509%22&sort=date%20desc%2C%20bibcode%20desc&p_=0`,
    researchgate: `https://www.researchgate.net/scientific-contributions/Mauro-Bernardini-2182139395`,
    orcid: `https://orcid.org/0000-0002-2930-9509`,
    // Optional: LinkedIn account URL
    // linkedin: `https://github.com/RyanFitzgerald/devfolio`,
    // Content of the About Me section
    about: `Hi there, I am an astrophysicist and data scientist by training, with a passion for coding and everything AI-related.`,
    aboutBody: `I love to explore new ways to visualize complex data sets and research results, 
    with a focus on design and simplicity.
    Find out more through my CV or the projects section.
    In my free time you will probably find me outdoors, training handstands or reading a good book.
    Feel free to reach out, whether it's serious business or just for a friendly hi!`,
    // Optional: List your projects, they must have `name` and `description`. `link` is optional.
    projects: [
      {
        name: 'ember-1',
        preview: 'ember1',
        description:
          'A research project where I deployed neural networks to emulate the most expensive part of hydrodynamical simulations of galaxy formation: baryons! \
          While ember-1 achieves similar accuracy, it is over 30,000 times faster compared to the full simulation. \
          Built with TensorFlow and Keras.',
        link: 'https://github.com/maurbe/ember-1',
      },
      {
        name: 'ember-2',
        preview: 'ember2',
        description:
          'The successor of ember-1, extending the framework to large simulation times and more emulated baryon channels. \
           Bigger, better, faster, and a little bit smarter too! \
           Built with PyTorch.',
        link: 'https://maurbe.github.io/ember-2/',
      },
      {
        name: 'smudgy',
        preview: 'smudgy',
        description:
          'A python package to visualize simulation data. The package provides particle-to-grid operations using Smoothed Particle Hydrodynamics.\
          Runs on laptops and HPC environments, with CPU and GPU support.\
          Try it out, it\'s free and blazingly fast!\
          Built with Taichi and Python.',
        link: 'https://smudgy.readthedocs.io/en/latest/start/quickstart.html',
      },
    ],
    // Optional: List your experience, they must have `name` and `description`. `link` is optional.
    // Experience timeline. start/end are YYYY-MM (end: null = ongoing).
    // TODO: fill group + summary for each stage.
    experience: [
      {
        label: 'MSc',
        name: 'Master of Natural Sciences in Physics',
        institution: 'University of Zurich',
        start: '2013-09',
        end: '2019-09',
        group: '',
        summary: '',
      },
      {
        label: 'PhD',
        name: 'PhD in Data Science and Astrophysics',
        institution: 'University of Zurich',
        start: '2019-10',
        end: '2023-10',
        group: '',
        summary: '',
      },
      {
        label: 'Postdoc',
        name: 'Postdoctoral Researcher in Galaxy Formation',
        institution: 'University of Zurich',
        start: '2023-12',
        end: '2025-12',
        group: '',
        summary: '',
      },
      {
        label: 'Research Fellow',
        name: 'Humboldt Research Fellow in Galaxy Formation',
        institution: 'Leibniz-Institut für Astrophysik Potsdam',
        start: '2026-07',
        end: null,
        group: '',
        summary: '',
      },
    ],
    // Optional: List your skills, they must have `name` and `description`.
    skills: [
      {
        name: 'Programming',
        description:
          'Python, C, C++, Cython, SQL, Bash, HTML, CSS',
      },
      {
        name: 'Frameworks & libraries',
        description: 'Git, Conda, VS-Code, TensorFlow, Keras, PyTorch, LibTorch, Lightning, Plotly',
      },
      {
        name: 'Soft',
        description:
          'Critical thinking, scientific writing, public speaking, teaching, team/project management',
      },
      {
        name: 'Languages',
        description:
          'German (native), English (proficient), Italian (fluent), French (basic)',
      },
    ],
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 590,
              wrapperStyle: `margin: 0 0 30px;`,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          `gatsby-remark-prismjs`,
          `gatsby-remark-copy-linked-files`,
          `gatsby-remark-smartypants`,
        ],
      },
    },
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        defaults: {
          formats: [`auto`, `webp`],
          placeholder: `dominantColor`,
          quality: 80,
        },
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-postcss`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              return allMarkdownRemark.edges.map((edge) => {
                return Object.assign({}, edge.node.frontmatter, {
                  description: edge.node.excerpt,
                  date: edge.node.frontmatter.date,
                  url: site.siteMetadata.siteUrl + edge.node.fields.slug,
                  guid: site.siteMetadata.siteUrl + edge.node.fields.slug,
                  custom_elements: [{ 'content:encoded': edge.node.html }],
                });
              });
            },
            query: `
              {
                allMarkdownRemark(
                  sort: { frontmatter: { date: DESC } }
                ) {
                  edges {
                    node {
                      excerpt
                      html
                      fields { slug }
                      frontmatter {
                        title
                        date
                      }
                    }
                  }
                }
              }
            `,
            output: '/rss.xml',
            title: "Your Site's RSS Feed",
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-google-analytics`,
      options: {
        trackingId: `ADD YOUR TRACKING ID HERE`, // Optional Google Analytics
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `devfolio`,
        short_name: `devfolio`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#663399`, // This color appears on mobile
        display: `minimal-ui`,
        icon: `src/images/portrait.png`, // This path is relative to the root of the site.
      },
    },
  ],
};
