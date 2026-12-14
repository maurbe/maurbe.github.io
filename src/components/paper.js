// Helpers shared by the Publications and Experience sections.
import site from '../../content/site';

const LAST_NAME = site.name.split(' ').pop().toLowerCase();
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

// First author: flag from the fetch script, else the short author string
// ("Bernardini et al.") starts with my last name.
export const isFirstAuthor = (p) =>
  typeof p.firstAuthor === 'boolean'
    ? p.firstAuthor
    : (p.authors || '').toLowerCase().startsWith(LAST_NAME);

// "2026-09-00" -> "Sep 2026" (falls back to the year)
export const monthYear = (p) => {
  const m = Number((p.date || '').split('-')[1]);
  return m >= 1 && m <= 12 ? `${MONTHS[m - 1]} ${p.year}` : `${p.year}`;
};

// Journal short name from the ADS bibcode: "2026MNRAS.551g1492C" -> "MNRAS",
// "2024arXiv240112345B" -> "arXiv", "2025A&A...690A..12B" -> "A&A".
export const journalAbbrev = (p) =>
  p.bibcode ? p.bibcode.slice(4, 9).replace(/\.+$/, '') : p.journal || '';

export const paperLinkClass = (p) =>
  `paper-link${isFirstAuthor(p) ? ' paper-link--first' : ''}`;
