// Experience timeline. start/end are YYYY-MM (end: null = ongoing).
// `label` is shown above the bar; the rest below when the stage is selected:
//   name, institution, group, supervisors or host, thesis { kind, title, text },
//   summary (all optional except name/institution). Optional links:
//   nameUrl, institutionUrl, groupUrl.
// Texts drafted from the CVs (static/cv-*.pdf) — DRAFT: check wording.
module.exports = [
  {
    label: 'BSc',
    name: 'Bachelor of Science in Physics',
    institution: 'University of Zurich',
    start: '2013-09',
    end: '2017-08', // DRAFT: CV says 2013 - 2017, months guessed
    group: 'Department of Astrophysics',
    supervisors: 'Prasenjit Saha',
    thesis: {
      kind: 'Bachelor thesis',
      title: 'Characterization of the local velocity field with TGAS-RAVE',
      text: 'Galactic dynamics from a subset of the GAIA catalogue, searching for new stellar streams.',
    },
  },
  {
    label: 'MSc',
    name: 'Master of Science in Astrophysics',
    institution: 'University of Zurich',
    start: '2017-09', // DRAFT: CV says 2017 - 2019, months guessed
    end: '2019-09',
    group: 'Department of Astrophysics',
    supervisors: 'Lucio Mayer',
    thesis: {
      kind: 'Master thesis',
      title:
        'Thinking inside the box: Machine Learning applications in cosmological structure formation',
      text: 'Deep learning on cosmological simulations to identify dark matter haloes.',
    },
  },
  {
    label: 'PhD',
    name: 'PhD in Data Science and Astrophysics',
    institution: 'University of Zurich',
    start: '2019-10',
    end: '2023-10',
    group: 'Department of Astrophysics',
    supervisors: 'Robert Feldmann, Lucio Mayer, Jan Dirk Wegner',
    thesis: {
      kind: 'PhD thesis',
      title: 'Emulating Cosmic Gas with generative Deep Learning',
      text: 'Deep learning at the interface between simulations and observations: dark matter, cosmic gas and HI.',
    },
    summary:
      'Trained neural networks to find the Lagrangian patches in the initial conditions that later collapse into haloes, then built EMBER, a field-level emulator that paints cosmic gas and HI onto dark matter simulations.',
  },
  {
    label: 'Postdoc',
    name: 'Postdoctoral Researcher in Galaxy Formation',
    institution: 'University of Zurich',
    start: '2023-12',
    end: '2025-12',
    group: "Robert Feldmann's group · Department of Astrophysics",
    summary:
      'Developed EMBER-2, which paints baryons onto dark-matter-only simulations (featured as a research highlight in Nature Astronomy), and used it to infer the underlying dark matter from HI observations. PI of supercomputing projects on CSCS and LUMI studying AGN physics with FIRE simulations and machine learning.',
  },
  {
    label: 'Research Fellow',
    name: 'Humboldt Research Fellow in Galaxy Formation',
    nameUrl:
      'https://www.humboldt-foundation.de/vernetzen/recherche-im-humboldt-netzwerk/einzelansicht/1263994/dr-mauro-bernardini',
    institution: 'Leibniz-Institut für Astrophysik Potsdam',
    institutionUrl: 'https://www.aip.de/de/members/mauro-bernardini/',
    start: '2026-07',
    end: null,
    group: 'Cosmology and High-Energy Astrophysics',
    groupUrl: 'https://www.aip.de/en/research/cosmology/members/',
    host: 'Rainer Weinberger',
    summary: '',
  },
];
