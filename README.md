# shahiqimam.github.io

Portfolio of Shahiq Imam: Full-Stack Engineer · Cybersecurity & GRC.

Two ways in, one content source:

| Route | What it is |
| --- | --- |
| `/` | The pixel-art world (home page) |
| `/resume/`, `/experience/`, `/projects/`, `/skills/`, `/credentials/` | Professional pages (pre-rendered HTML, work without JavaScript); “Professional view” in the world links to `/resume/` |
| `/projects/<id>/` | One page per project (shareable deep link) |
| `/#project=<id>` | Opens the world at a project |
| `/world/` | Old address of the world; redirects to `/` |

In the world, the **World map** button in the top bar (or the `M` key) opens a map of all zones with fast travel. It is built in `src/map.ts`, with one pixel icon per zone id in `ICONS`; a new zone just needs an icon and a subtitle there.

## Stack

Vite + TypeScript, no runtime framework. A small Vite plugin in `vite.config.ts` renders the professional pages to static HTML at build time from `src/pro/render.ts`, and also writes `sitemap.xml` and `robots.txt`. The game lives in `index.html` + `src/world.ts`.

```bash
npm install
npm run dev       # http://localhost:5173 (pages render on request)
npm run build     # type-check + static build into dist/
npm test          # build, serve, run Playwright tests in local Chrome
npm run deploy    # build and publish dist/ to the gh-pages branch
```

## Updating content

Everything lives in **`src/content.ts`**. Both the pages and the game read from it.

- **Add a project:** add an object to `projects` with `id` (becomes `/projects/<id>/`), `zone` (`build` | `client` | `security` | `devops`, which also decides where it appears in the world), `status`, `stack`, `highlights`, optional `repo` / `live`. To feature it on the home page, add its id to `featuredIds`.
- **Images:** put a 1440×900 JPG in `public/shots/<id>.jpg`, plus a WebP copy with the same name, and set `shot: '/shots/<id>.jpg'`. Set `mockup: true` if it is a design mockup rather than a real screenshot; the site then labels it as one.
- **Case study:** add `caseStudy: [{ heading, html }]` to a project. Sections render on its page in order. Only write what the code or docs actually show.
- **Skill:** add it to a group in `skills`. The skills page links it to evidence automatically: projects whose `stack` lists it, and roles whose bullet points mention it.
- **Job:** add to `experience` (newest first).
- **Education / certifications:** `education` and `certifications`. Keep in-progress items marked as in progress.
- **World zone:** zones are built in `src/world.ts` (`bootZone()`, `aboutZone()`, …) and listed in `initWorld()`. Add a function returning a `<section class="zone" data-zone=".." data-title="..">` and include it there; it appears in the zone map automatically.

## Tests

`tests/site.spec.ts` covers the no-JS home page, every sitemap URL (status, `<h1>`, canonical), project deep links, archive filters, the 404 page, mobile overflow, and the world (zone map, arrow keys, project dialog, deep link). `tests/a11y.spec.ts` runs axe WCAG 2.2 A/AA checks on the main pages. Automated checks catch common issues only; they don't replace manual screen-reader testing.
