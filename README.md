# Abraham Nosa Aigbokhan — Portfolio

Multi-page static portfolio: infrastructure, cloud & security leadership with a
DevOps-track build log. No framework, no tracker, no backend.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| What I do well | `practice.html` |
| Experience | `experience.html` |
| Stack + certifications | `stack.html` |
| Builds & DevOps projects | `builds.html` |
| SOC 2 overview | `soc2.html` |
| SOC 2 case study (flagship) | `case-soc2.html` |
| Build log (newest-first) | `build-log.html` |
| Printable CV (Print → Save as PDF) | `cv.html` |
| Contact (form + availability) | `contact.html` |
| 404 | `404.html` |

Plus `robots.txt`, `sitemap.xml`, `css/styles.css`, `js/main.js`,
`js/projects.js`, `js/testimonials.js`.

## Updating content (no code changes needed)

- **Projects** — edit `js/projects.js`. Set `link` to a real URL when a
  write-up/repo exists, or `null` and the site renders "write-up on request →".
- **Testimonials** — append `{ quote, name, role }` to `js/testimonials.js`.
  Real quotes only. Empty array renders a LinkedIn-recommendations fallback.
- **Build log** — copy an `<article class="job">` block in `build-log.html`,
  newest first.
- **Photo** — replace the `.avatar-mono` div in `contact.html` with
  `<img class="avatar-img" src="assets/portrait.jpg" alt="Portrait of Abraham Nosa Aigbokhan" />`
  (square, min 600×600). CSS class already exists.
- **Scheduler** — replace the `mailto:` booking link in `contact.html`
  (marked `BOOKING SLOT`) with a Calendly/Cal.com URL.
- **Credential verification** — add Credly/AWS verification URLs in
  `stack.html` where the "available on request" note sits.
- **GitHub** — profile wired (`https://github.com/abrahamaigbokhan`). Set
  per-project `link` fields in `js/projects.js` to repo URLs as they go public.

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel, S3+CloudFront, Nginx).
Example — GitHub Pages: push this folder, enable Pages on the branch, done.
When a custom domain is set, replace the relative `/sitemap.xml` and
`/...html` loc entries with absolute URLs and add the domain to OG tags.

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000/index.html
```
