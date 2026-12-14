// Fetch publications from NASA ADS by ORCID and write content/publications.json.
//
//   ADS_TOKEN=... npm run fetch:pubs
//
// The token stays server-side (GitHub Actions secret ADS_TOKEN); the site only
// reads the generated JSON at build time. Needs Node 18+ (global fetch).
import { writeFile } from 'node:fs/promises';

import site from '../content/site.js';

const ORCID = process.env.ORCID_ID || site.orcidId;
const TOKEN = process.env.ADS_TOKEN;
const OUT = new URL('../content/publications.json', import.meta.url);

if (!TOKEN) {
  console.error('ADS_TOKEN is not set; leaving publications.json unchanged.');
  process.exit(0);
}

const params = new URLSearchParams({
  q: `orcid:${ORCID}`,
  fl: 'bibcode,title,author,year,pubdate,pub,doi,doctype,property',
  sort: 'date desc',
  rows: '200',
});

const res = await fetch(
  `https://api.adsabs.harvard.edu/v1/search/query?${params}`,
  { headers: { Authorization: `Bearer ${TOKEN}` } }
);
if (!res.ok) {
  console.error(`ADS request failed: ${res.status} ${await res.text()}`);
  process.exit(1);
}

const { response } = await res.json();

const shortAuthors = (list = []) => {
  const last = (a) => a.split(',')[0].trim();
  if (list.length <= 3) return list.map(last).join(', ');
  return `${last(list[0])} et al.`;
};

// Policy: list everything ADS has for the ORCID, newest first.
const pubs = (response.docs || []).map((d) => ({
  bibcode: d.bibcode,
  title: (d.title && d.title[0]) || '',
  authors: shortAuthors(d.author),
  year: d.year,
  date: d.pubdate || `${d.year}-00-00`, // YYYY-MM-DD, DD/MM may be 00
  journal: d.pub || '',
  doi: d.doi ? d.doi[0] : '',
  firstAuthor: /^bernardini\b/i.test((d.author && d.author[0]) || ''),
  refereed: (d.property || []).includes('REFEREED'),
  url: `https://ui.adsabs.harvard.edu/abs/${encodeURIComponent(d.bibcode)}/abstract`,
}));

// Newest first (string compare works for YYYY-MM-DD); ties by bibcode.
pubs.sort(
  (a, b) => b.date.localeCompare(a.date) || b.bibcode.localeCompare(a.bibcode)
);

await writeFile(OUT, `${JSON.stringify(pubs, null, 2)}\n`);
console.log(`Wrote ${pubs.length} publications to ${OUT.pathname}`);
