import React, { useMemo, useState } from 'react';

import experience from '../../content/experience';
import publications from '../../content/publications.json';
import Authors from '../components/Authors';
import { journalAbbrev, monthYear } from '../components/paper';

// Texts: content/experience.js
//
// Bar widths use square-root compression of each stage's duration:
// order and "longer is wider" are kept, but a 6-year stage is ~1.7x a 2-year
// one instead of 3x. An ongoing stage counts as at least one year.
const GAP = 0.5; // % between bars

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const parse = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return { y, m };
};
const fmt = (ym) => {
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
};
const years = (start, end) => {
  const a = parse(start);
  const now = new Date();
  const b = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
  return Math.max(1, b.y - a.y + (b.m - a.m) / 12);
};

export const layoutStages = (stages) => {
  const roots = stages.map((s) => Math.sqrt(years(s.start, s.end)));
  const total = roots.reduce((a, b) => a + b, 0);
  const avail = 100 - GAP * (stages.length - 1);
  let left = 0;
  return stages.map((s, i) => {
    const width = (roots[i] / total) * avail;
    const out = { ...s, left, width };
    left += width + GAP;
    return out;
  });
};

// optional link around a detail line (nameUrl, institutionUrl, groupUrl)
const Linked = ({ href, children }) =>
  href ? (
    <a className="detail-link" href={href}>
      {children}
    </a>
  ) : (
    children
  );

const Experience = () => {
  // chronological order, oldest first
  const stages = useMemo(
    () =>
      layoutStages(
        [...experience].sort((a, b) => (a.start < b.start ? -1 : 1))
      ),
    [experience]
  );
  const [active, setActive] = useState(stages.length - 1);
  const s = stages[active];

  // papers whose year falls inside the stage
  const papers = s
    ? publications.filter((p) => {
        const y = Number(p.year);
        const from = parse(s.start).y;
        const to = s.end ? parse(s.end).y : 9999;
        return y >= from && y <= to;
      })
    : [];

  return (
    <section aria-label="Experience">
      <div className="timeline">
        {stages.map((st, i) => (
          <button
            key={st.name}
            type="button"
            className="stage"
            aria-pressed={active === i}
            aria-label={`${st.name}, ${fmt(st.start)} – ${
              st.end ? fmt(st.end) : 'present'
            }`}
            onClick={() => setActive(i)}
            style={{ left: `${st.left}%`, width: `${st.width}%` }}
          >
            <span className="stage__label">{st.label}</span>
            <span className="stage__bar">
              <span className="stage__year">
                {parse(st.start).y}
                {st.end ? '' : ' – now'}
              </span>
            </span>
          </button>
        ))}
      </div>

      {s && (
        <div className="stage-detail">
          <div className="stage-detail__main">
            <h3 className="stage-detail__title">
              <Linked href={s.nameUrl}>{s.name}</Linked>
            </h3>
            <p className="stage-detail__institution">
              <Linked href={s.institutionUrl}>{s.institution}</Linked>
            </p>
            {s.group && (
              <p className="stage-detail__group">
                <Linked href={s.groupUrl}>{s.group}</Linked>
              </p>
            )}
            {s.supervisors && (
              <p className="stage-detail__people">
                <span className="kicker">
                  {s.supervisors.includes(',') ? 'Supervisors' : 'Supervisor'}
                </span>
                {s.supervisors}
              </p>
            )}
            {s.host && (
              <p className="stage-detail__people">
                <span className="kicker">Host</span>
                {s.host}
              </p>
            )}
            {s.thesis && (
              <div className="thesis">
                <p className="kicker kicker--accent">{s.thesis.kind}</p>
                <p className="thesis__title">{s.thesis.title}</p>
                {s.thesis.text && (
                  <p className="thesis__text">{s.thesis.text}</p>
                )}
              </div>
            )}
            {s.summary && <p className="stage-detail__summary">{s.summary}</p>}
          </div>
          <div className="stage-detail__side">
            <p className="stage-detail__dates">
              {fmt(s.start)} – {s.end ? fmt(s.end) : 'present'}
            </p>
            {papers.slice(0, 4).map((p) => (
              <p key={p.bibcode || p.title} className="stage-detail__paper">
                <span className="stage-detail__month">{monthYear(p)}</span>
                <span>
                  <a className="paper-link" href={p.url}>
                    {p.title}
                  </a>
                  <span className="stage-detail__authors">
                    <Authors paper={p} />
                    <span className="stage-detail__journal">
                      {journalAbbrev(p)}
                    </span>
                  </span>
                </span>
              </p>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
