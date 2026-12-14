# portfolio/draft — redesign handoff

This branch ports the approved design ("Round 2 · Rework", slate palette, light
theme) into the Gatsby source. Layout and interactions are done; content and
some refactors are left for the next pass. Only source changed: the built files
at the repo root (from `npm run deploy`) were not rebuilt.

## What the page is

- **Header (always shown):** round portrait left; name, tagline (`siteMetadata.tagline`),
  intro (`description`) and uppercase icon links (GitHub, CV, ADS, ResearchGate, ORCID, Mail).
- **Left nav + one section at a time:** About, Projects, Publications, Experience,
  Skills, Art & Science. The open section is mirrored in the URL hash (`/#projects`).
  Default is About (`DEFAULT_SECTION` in `src/pages/index.jsx`).
- **Projects:** 160×120 preview card per project that animates on hover/focus
  (`src/components/project-previews`):
  - ember-1: gas field blends in over dark matter.
  - ember-2: each new hover starts at dark matter and fades into the next
    channel (gas → radial velocity → temperature → HI).
  - smudgy: particles → anisotropic kernels → grid → deposited density
    (geometry in `src/data/smudgy-preview.json`).
- **Experience:** clickable timeline. Bar width = sqrt(duration), ongoing
  stage counted as ≥1 year, 0.5% gaps (`layoutStages` in
  `src/components/section-experience`). Clicking shows title + dates in line,
  institution, group, summary, and papers whose year falls inside the stage.
- **Colours/type:** tokens at the top of `src/css/index.css` (IBM Plex Sans,
  slate palette). Dark tokens exist but are not switched on: the site is
  light-only until dark mode is designed.

## TODO — content

- [ ] `siteMetadata.email` (currently `[EMAIL]`).
- [ ] `siteMetadata.experience[*].group` and `.summary` for each stage.
- [ ] Real preview images in `src/images/previews/` (same names; current ones
      are synthetic stand-ins): ember-1 `dm.jpg` + `gas.jpg` of one region;
      ember-2 `gas.jpg`, `vr.jpg`, `temp.jpg`, `hi.jpg` of the same region.
      ~400×300, toned-down colormaps.
- [ ] Art & Science descriptions (post frontmatter `description`).
- [ ] Publications filter policy in `scripts/fetch-publications.mjs`
      (all / refereed / first-author highlighted).

## TODO — setup / refactor

- [ ] Add repo secret `ADS_TOKEN` (ADS API token). The workflow
      `.github/workflows/publications.yml` refreshes `src/data/publications.json`
      daily; run `ADS_TOKEN=… node scripts/fetch-publications.mjs` once locally to seed it.
      Until then the Publications section shows only the "Full list on ADS" link.
- [ ] Rebuild/deploy after publication refreshes (deploy is manual today).
- [ ] CV: `siteMetadata.cvVersion` picks `academic` or `industry`; both PDFs stay in `src/documents/`.
- [ ] Art thumbnails: move from the `THUMBS` map in `section-art` to frontmatter images.
- [ ] Tailwind is now only used for its base reset (`@tailwind base`); consider dropping it.
- [ ] `gatsby-node.js` still uses the old `sort: { fields: …, order: … }` syntax.
- [ ] Old devfolio leftovers: `src/images/icon1.png`, `social1.jpg`, `profile1.jpg`;
      manifest name/colours in `gatsby-config.js` (`devfolio`, `#663399`).
- [ ] `npm run build` was not run on this branch: verify the build before merging.
