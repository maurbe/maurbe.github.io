import React from 'react';

// Stand-in field renders (synthetic cosmic-web fields with toned-down colormaps).
// TODO: replace with real ember-1 / ember-2 outputs of one region, same crop:
//   dm.jpg (dark matter), gas.jpg; ember-2 channels: gas, vr (radial velocity), temp, hi.
import dm from '../../images/previews/dm.jpg';
import gas from '../../images/previews/gas.jpg';
import vr from '../../images/previews/vr.jpg';
import temp from '../../images/previews/temp.jpg';
import hi from '../../images/previews/hi.jpg';
import smudgyData from '../../data/smudgy-preview.json';

// ember-1: the gas field blends in over the dark-matter field on hover (CSS).
const Ember1 = () => (
  <div className="pv pv--ember1" aria-hidden="true">
    <img src={dm} alt="" />
    <img className="pv__top" src={gas} alt="" />
  </div>
);

// ember-2: every new hover starts from dark matter and fades into the next
// channel (gas -> radial velocity -> temperature -> HI -> gas ...).
// `channel` is owned by the project row, which bumps it on mouseenter/focus.
const EMBER2_CHANNELS = [gas, vr, temp, hi];
const Ember2 = ({ channel }) => (
  <div className="pv pv--ember2" aria-hidden="true">
    <img src={dm} alt="" />
    {EMBER2_CHANNELS.map((src, i) => (
      <img
        key={src}
        className="pv__channel"
        data-pick={channel === i ? 'true' : 'false'}
        src={src}
        alt=""
      />
    ))}
  </div>
);

// smudgy: particles grow into anisotropic SPH kernels, a grid fades in, and the
// cells fill with the deposited density. Geometry precomputed in
// src/data/smudgy-preview.json (kernels + per-cell normalized density).
const Smudgy = () => {
  const { width, height, cell, kernels, cells } = smudgyData;
  const cols = width / cell;
  const rows = height / cell;
  return (
    <div className="pv pv--smudgy" aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`}>
        {cells.map((c) => (
          <rect
            key={`${c.x}-${c.y}`}
            className="c"
            x={c.x}
            y={c.y}
            width={cell - 2}
            height={cell - 2}
            rx="2"
            style={{ '--o': c.o }}
          />
        ))}
        {Array.from({ length: cols - 1 }, (_, i) => (
          <line
            key={`v${i}`}
            className="gl"
            x1={(i + 1) * cell}
            y1="0"
            x2={(i + 1) * cell}
            y2={height}
          />
        ))}
        {Array.from({ length: rows - 1 }, (_, j) => (
          <line
            key={`h${j}`}
            className="gl"
            x1="0"
            y1={(j + 1) * cell}
            x2={width}
            y2={(j + 1) * cell}
          />
        ))}
        {kernels.map((k, i) => (
          <g key={`k${i}`} transform={`rotate(${k.angle} ${k.x} ${k.y})`}>
            <ellipse className="k" cx={k.x} cy={k.y} rx={k.rx} ry={k.ry} />
          </g>
        ))}
        {kernels.map((k, i) => (
          <circle key={`p${i}`} className="p" cx={k.x} cy={k.y} r="2.6" />
        ))}
      </svg>
    </div>
  );
};

const ProjectPreview = ({ type, channel }) => {
  if (type === 'ember1') return <Ember1 />;
  if (type === 'ember2') return <Ember2 channel={channel} />;
  if (type === 'smudgy') return <Smudgy />;
  return <div className="pv" aria-hidden="true" />;
};

export default ProjectPreview;
