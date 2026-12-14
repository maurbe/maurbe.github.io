// Experience timeline. start/end are YYYY-MM (end: null = ongoing).
// `label` is shown above the bar; name/institution/group/summary below when selected.
// group/summary drafted from the CVs (static/cv-*.pdf) — DRAFT: check wording.
module.exports = [
  {
    label: 'MSc',
    name: 'Master of Natural Sciences in Physics',
    institution: 'University of Zurich',
    start: '2013-09',
    end: '2019-09',
    group: 'Thesis supervisors: Lucio Mayer (MSc), Prasenjit Saha (BSc)',
    summary:
      'Bachelor thesis on the local stellar velocity field from GAIA TGAS-RAVE data, searching for new stellar streams. Master thesis "Thinking inside the box": deep learning to identify dark matter haloes in cosmological simulations.',
  },
  {
    label: 'PhD',
    name: 'PhD in Data Science and Astrophysics',
    institution: 'University of Zurich',
    start: '2019-10',
    end: '2023-10',
    group:
      'Supervisors: Robert Feldmann, Lucio Mayer, Jan Dirk Wegner · Department of Astrophysics',
    summary:
      'Thesis "Emulating Cosmic Gas with generative Deep Learning". Trained neural networks to find the Lagrangian patches in the initial conditions that later collapse into haloes, then built EMBER, a field-level emulator that paints cosmic gas and HI onto dark matter simulations.',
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
    institution: 'Leibniz-Institut für Astrophysik Potsdam',
    start: '2026-07',
    end: null,
    // TODO: host group at AIP (not found in the CVs or online)
    group: '',
    summary: '',
  },
];
