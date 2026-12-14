// Projects section. `preview` picks the animated card in
// src/components/ProjectPreview.jsx ('ember1', 'ember2', 'smudgy'; anything else = blank card).
module.exports = [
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
      "A python package to visualize simulation data. The package provides particle-to-grid operations using Smoothed Particle Hydrodynamics.\
          Runs on laptops and HPC environments, with CPU and GPU support.\
          Try it out, it's free and blazingly fast!\
          Built with Taichi and Python.",
    link: 'https://smudgy.readthedocs.io/en/latest/start/quickstart.html',
  },
];
