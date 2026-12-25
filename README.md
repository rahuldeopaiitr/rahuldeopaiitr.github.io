# rahuldeopaiitr.github.io

Personal website of Rahul Deopa, PhD Research Scholar, WRD&M, IIT Roorkee.
Built on the same design system as the CRaWL lab website: `assets/css/style.css`
and `assets/css/patch.css` are the lab's files, unchanged. Anything specific to
this site is in `assets/css/rd.css`.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| About (bio, education, skills, awards, media) | `about.html` |
| Research & HyEco (framework, themes, highlights, videos) | `research.html` |
| Publications | `publications.html` |
| Projects & Datasets | `projects.html` |
| Conferences & Talks (map + list) | `conferences.html` |
| Training, Teaching & Tools | `training.html` |
| Co-curricular | `activities.html` |
| Gallery (+ 3 album pages) | `gallery*.html` |
| Contact | `contact.html` |

## Everyday updates

- **New publication**: open `publications.html`, find `const PUBS = [` and add
  one entry. Update the four numbers in the `metrics` block above the list.
- **New conference**: copy one `<li>` in `conferences.html`, update the
  numbers in `conf-side`, and add or bump the venue in `assets/js/conf-map.js`
  (`c` = conference presentations, `t` = training sessions).
- **Home "Recent Updates"**: add a `<div class="update">` at the top of the
  list in `index.html`. Items from the last 2 months get a "New" badge
  automatically.
- **Hero phrases**: `phrases` in `assets/js/hero-type.js`.
- **Photos**: drop files into `assets/images/gallery/` named `conf-21.jpg`,
  `field-21.jpg`, `cc-18.jpg` and so on. They appear on their own. Captions
  are optional, in `window.CRAWL.captions` in `assets/js/site-data.js`.
- **Partner logos (home)**: `assets/images/collaborators/collab-6.png`, …
- **Conference logos**: `assets/images/conferences/9.jpg`, …
- **Journal covers (Publications hero)**: `assets/images/publications/5.jpg`, …
- **Videos**: copy a `<div class="vcard" data-yt="VIDEO_ID">` in `research.html`.
- **CV**: replace `assets/cv/Rahul_Deopa_CV.pdf` (keep the name) and update
  the date in the CV button on `about.html`.
- **Footer "Last updated"**: in every page's footer.

The 404s for image numbers in the browser console are expected: the gallery
and logo scripts look for the next number to know where a series ends.

**Joint resilience explorer** (`training.html#joint-resilience`, linked from the home page): styles in `assets/css/joint-resilience.css`, logic in `assets/js/joint-resilience.js`. To change a preset, edit `data-h`, `data-m` and `data-o` on its button in `training.html`; the source and "preliminary" line is the `jr-foot` paragraph just below it.
