# maurbe.github.io

Source of my personal website, https://maurbe.github.io (Gatsby 5, React).
Originally based on Ryan Fitzgerald's [devfolio](https://github.com/RyanFitzgerald/devfolio).

## How to publish the website (note to self)

1. **Edit** the content (see [Where to change what](#where-to-change-what)).
2. **Preview locally**
   ```sh
   npm install          # first time / after dependency changes
   npm run develop      # http://localhost:8000, hot reload
   ```
   Optional, to check the production build: `npm run build && npm run serve` (http://localhost:9000).
3. **Publish:** commit and push to `main`. That's it.
   The workflow `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages.
   Watch it under GitHub → Actions → "Deploy site"; the site is live ~2 min after it turns green.
   - Work on another branch: nothing is published until it is merged into `main`.
   - Redeploy without changes: Actions → "Deploy site" → "Run workflow".
   - The built site is **never** committed: `public/` is build output and ignored. (The old
     `npm run deploy` / `gh-pages` way, which wrote the build into `main`, is gone.)
4. **Publications** refresh themselves: `.github/workflows/publications.yml` runs daily, fetches my
   papers from NASA ADS (by ORCID) into `content/publications.json`, commits if something changed,
   and that triggers a redeploy. Manual refresh: `ADS_TOKEN=… npm run fetch:pubs`, then commit.

**One-time setup on GitHub** (only needed once, e.g. on a fresh repo):

- Settings → Pages → Build and deployment → Source = **GitHub Actions**.
- Settings → Secrets and variables → Actions → new secret **`ADS_TOKEN`** (token from
  https://ui.adsabs.harvard.edu/user/settings/token). Without it the Publications section only
  shows the "Full list on ADS" link.

**If something breaks:** read the failed step in the Actions log; run `npm run build` locally to
reproduce; `npm run clean` clears Gatsby's cache when local builds act strangely.

## Where to change what

| What                                                            | File                                                                                                                                                |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, tagline, intro (also SEO description), browser title      | `content/site.js`                                                                                                                                   |
| Header links (GitHub, ADS, ResearchGate, ORCID, Mail), ORCID iD | `content/site.js`                                                                                                                                   |
| Which CV is linked (`cvVersion`)                                | `content/site.js`                                                                                                                                   |
| CV PDFs                                                         | `content/cv/CV_academic.pdf`, `content/cv/CV_industry.pdf`                                                                                          |
| Small UI texts ("Full list on ADS", 404 page, "Posted on")      | `content/site.js` → `ui`                                                                                                                            |
| Navigation order / labels / default section                     | `content/sections.js`                                                                                                                               |
| About                                                           | `content/about.js`                                                                                                                                  |
| Projects                                                        | `content/projects.js`                                                                                                                               |
| Experience timeline                                             | `content/experience.js`                                                                                                                             |
| Skills                                                          | `content/skills.js`                                                                                                                                 |
| Publications                                                    | generated → `content/publications.json` (don't edit by hand)                                                                                        |
| Art & Science posts                                             | `content/art/<folder>/index.md` (frontmatter: title, date, description, thumbnail) + `thumbnail.jpg` and images next to it. URL = `/blog/<folder>/` |
| Videos used in posts                                            | `static/videos/` (served as `/videos/…`)                                                                                                            |
| Portrait (also favicon/app icon)                                | `src/assets/portrait.png`                                                                                                                           |
| Project preview images / smudgy animation data                  | `src/assets/previews/`, `src/assets/smudgy-preview.json`                                                                                            |
| Colours, font                                                   | `src/styles/tokens.css`                                                                                                                             |
| Other styles                                                    | `src/styles/<area>.css` (order in `src/styles/index.js`)                                                                                            |
| Layout / behaviour of a section                                 | `src/sections/<Section>.jsx`                                                                                                                        |
| Add a new section                                               | text in `content/`, component in `src/sections/`, entry in `content/sections.js`, map entry in `src/pages/index.jsx`                                |

## Project structure

```
content/            all text + documents (edit here)
  art/              Art & Science posts (markdown)
  cv/               CV PDFs
src/
  pages/            index (home), blog (all posts), 404
  templates/        blog-post (one post)
  sections/         About, Projects, Publications, Experience, Skills, Art
  components/       Header, Layout, Seo, SectionNav, Icon, ProjectPreview
  assets/           portrait, preview images, smudgy data
  styles/           CSS (tokens, reset, one file per area)
static/             copied as-is into the site root
scripts/            fetch-publications.mjs (NASA ADS → content/publications.json)
.github/workflows/  deploy.yml (build + publish), publications.yml (daily ADS refresh)
gatsby-config.js    plugins, manifest, RSS feed (reads content/site.js)
gatsby-node.js      creates one page per post
```

Design notes:

- Home page: header always shown; left nav shows one section at a time, mirrored in the URL hash
  (`/#projects`).
- Projects: 160×120 preview card per project, animated on hover/focus
  (`src/components/ProjectPreview.jsx`): ember-1 blends gas over dark matter; ember-2 fades into
  the next channel on each hover (gas → radial velocity → temperature → HI); smudgy shows
  particles → kernels → grid → deposited density.
- Experience: bar width = sqrt(duration), ongoing stage counted as ≥1 year
  (`layoutStages` in `src/sections/Experience.jsx`); papers whose year falls inside a stage are listed.
- Light theme only; dark tokens exist in `tokens.css` but are not switched on.

## TODO

Content:

- [ ] `email` in `content/site.js` (currently `[EMAIL]`).
- [ ] `group` and `summary` for each stage in `content/experience.js`.
- [ ] Real preview images in `src/assets/previews/` (same names; current ones are synthetic
      stand-ins): ember-1 `dm.jpg` + `gas.jpg` of one region; ember-2 `gas.jpg`, `vr.jpg`,
      `temp.jpg`, `hi.jpg` of the same region. ~400×300, toned-down colormaps.
- [ ] Art & Science descriptions (post frontmatter `description`).
- [ ] Publications filter policy in `scripts/fetch-publications.mjs` (all / refereed / first-author highlighted).

Ideas (would change URLs or visuals, so not done yet):

- [ ] Post folders with spaces give URLs like `/blog/Cosmic%20Web%20with%20HI/`; rename to kebab-case + redirects.
- [ ] Serve the CV at a stable URL (e.g. `/cv.pdf`) instead of a hashed one.
- [ ] `content/art/Cosmic Web with HI/poster.png` is 16 MB; compress it.
- [ ] Replace react-helmet with Gatsby's Head API.
- [ ] Move inline `style={{…}}` in JSX into CSS classes.
