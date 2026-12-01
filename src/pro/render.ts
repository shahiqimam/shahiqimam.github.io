// Renders the professional (non-game) pages to static HTML at build time.
// Pure string functions: no DOM, so it runs in Node during `vite build`.
import {
  profile, experience, skills, projects, certifications, education, featuredIds,
  domainLabel, classificationOf, statusLabel, type Project,
} from '../content';
import { esc } from '../util';
import { FRAMES, pixelSvg } from '../sprite';

export type Assets = { css: string[]; js: string[] };
export type Page = {
  path: string; // URL path, ending in '/' (or '/404.html')
  title: string;
  description: string;
  body: string;
  nav?: string; // which nav item is current
  jsonld?: object;
  noindex?: boolean;
};

const SITE = profile.site;
const ext = (href: string, label: string, cls = '') =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (opens in a new tab)</span></a>`;

// ───────────── shared bits ─────────────

const badge = (text: string, kind = '') => `<span class="tag ${kind}">${esc(text)}</span>`;

function projectBadges(p: Project) {
  return [
    badge(domainLabel[p.zone], 'tag-domain'),
    badge(statusLabel[p.status], p.status === 'public' ? 'tag-ok' : p.status === 'wip' ? 'tag-wip' : 'tag-dark'),
    badge(classificationOf(p)),
  ].join('');
}

function shot(p: Project, eager = false) {
  if (!p.shot) return '';
  const webp = p.shot.replace(/\.jpg$/, '.webp');
  const kind = p.mockup ? 'Design mockup' : 'Screenshot';
  return `<figure class="shot">
    <picture><source type="image/webp" srcset="${webp}" />
    <img src="${p.shot}" width="1440" height="900" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${kind} of ${esc(p.name)}" /></picture>
    ${p.mockup ? '<figcaption>Design mockup: illustrates the interface, not a capture of the running app</figcaption>' : '<figcaption>Screenshot of the live site</figcaption>'}
  </figure>`;
}

function projectCard(p: Project, headingLevel = 3) {
  const h = `h${headingLevel}`;
  return `<article class="pcard" style="--c:${p.color}" data-domain="${p.zone}" data-status="${p.status}" data-tech="${esc(p.stack.join('|').toLowerCase())}">
    <a class="pcard-img" href="/projects/${p.id}/" tabindex="-1" aria-hidden="true">${p.shot ? `<img src="${p.shot.replace(/\.jpg$/, '.webp')}" width="1440" height="900" loading="lazy" decoding="async" alt="" />` : ''}</a>
    <div class="pcard-body">
      <${h} class="pcard-h"><a href="/projects/${p.id}/">${esc(p.name)}</a></${h}>
      <p>${esc(p.tagline)}</p>
      <p class="tags">${projectBadges(p)}</p>
      <p class="mono small">${p.stack.map(esc).join(' · ')}</p>
    </div>
  </article>`;
}

function jobItem(j: (typeof experience)[number]) {
  return `<li class="job">
    <div class="job-when">${esc(j.when)}</div>
    <div class="job-main">
      <h3>${esc(j.role)}</h3>
      <p class="job-org">${j.orgUrl ? ext(j.orgUrl, esc(j.org)) : esc(j.org)}</p>
      <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>
  </li>`;
}

// ───────────── skills → evidence ─────────────

const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
function evidenceFor(skill: string) {
  const s = skill.toLowerCase();
  const inProjects = projects.filter((p) =>
    p.stack.some((t) => {
      const tt = t.toLowerCase();
      return tt === s || tt.startsWith(s + ' ') || tt.startsWith(s + '/');
    }),
  );
  const re = new RegExp(`(^|[^\\w])${escRe(skill)}([^\\w]|$)`, 'i');
  const atWork = experience.filter((j) => j.points.some((pt) => re.test(pt)));
  return { inProjects, atWork };
}

// ───────────── pages ─────────────

function homePage(): Page {
  const featured = featuredIds.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
  const sprite = pixelSvg(FRAMES.idle, undefined, 'hero-sprite');
  const name = profile.name.toUpperCase().split(' ');
  const now = [
    { k: 'Work', v: `${experience[0].role} at ${experience[0].org} (${experience[0].when})` },
    { k: 'Degree', v: `${education[0].detail}, ${education[0].school} · ${education[0].when}` },
    { k: 'Certification', v: `${certifications.inProgress[0].name}: ${certifications.inProgress[0].detail}` },
  ];
  return {
    path: '/',
    title: `${profile.name} · ${profile.headline}`,
    description: `${profile.name}: ${profile.headline}. ${profile.valueProp}`,
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: SITE + '/',
      mainEntity: {
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.title,
        url: SITE + '/',
        email: 'mailto:' + profile.email,
        sameAs: [profile.github, profile.linkedin],
        worksFor: { '@type': 'Organization', name: experience[0].org },
        address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
        knowsAbout: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'Docker', 'Cybersecurity', 'GRC', 'ISO 27001'],
      },
    },
    body: `
    <section class="hero" aria-labelledby="hero-h">
      <div class="hero-scene" aria-hidden="true"><div class="hero-sun"></div><div class="hero-hills"></div><div class="hero-ground"></div>${sprite}</div>
      <div class="hero-text">
        <p class="prompt"><span>$</span> whoami</p>
        <h1 id="hero-h" class="pixel-title" aria-label="${esc(profile.name)}"><span class="t1">${name[0]}</span> <span class="t2">${name[1]}</span></h1>
        <p class="headline">${esc(profile.headline)}</p>
        <p class="lede">${esc(profile.valueProp)}</p>
        <p class="meta">${esc(profile.location)} · <a href="mailto:${profile.email}">${esc(profile.email)}</a></p>
      </div>
    </section>

    <section class="entries" aria-label="Choose how to explore">
      <a class="entry entry-world" href="/world/">
        <span class="entry-kicker">Interactive</span>
        <span class="entry-h">▶ Explore my world</span>
        <span class="entry-p">A pixel-art side-scroller through 8 zones: experience, skills, projects, security and DevOps.</span>
        <span class="entry-hint">Scroll, swipe, or use ← → keys. Jump between zones from the map at the top.</span>
      </a>
      <div class="entry entry-pro">
        <span class="entry-kicker">Professional view</span>
        <span class="entry-h">Read it as a portfolio</span>
        <span class="entry-p">Everything in the world, as plain pages that are quick to scan and easy to share.</span>
        <nav class="entry-links" aria-label="Professional sections">
          <a href="/experience/">Experience</a><a href="/projects/">Projects</a><a href="/skills/">Skills</a><a href="/credentials/">Credentials</a><a href="/resume/">Résumé</a><a href="#contact">Contact</a>
        </nav>
      </div>
    </section>

    <section class="block" aria-labelledby="now-h">
      <h2 id="now-h" class="sec-h">Right now</h2>
      <dl class="now">${now.map((n) => `<div><dt>${esc(n.k)}</dt><dd>${esc(n.v)}</dd></div>`).join('')}</dl>
    </section>

    <section class="block" aria-labelledby="feat-h">
      <div class="sec-row"><h2 id="feat-h" class="sec-h">Featured work</h2><a class="more" href="/projects/">All ${projects.length} projects →</a></div>
      <div class="grid">${featured.map((p) => projectCard(p)).join('')}</div>
    </section>

    <section class="block" aria-labelledby="exp-h">
      <div class="sec-row"><h2 id="exp-h" class="sec-h">Experience</h2><a class="more" href="/experience/">Full timeline →</a></div>
      <ol class="timeline">${experience.slice(0, 3).map(jobItem).join('')}</ol>
    </section>

    <section class="block" aria-labelledby="sk-h">
      <div class="sec-row"><h2 id="sk-h" class="sec-h">Skills</h2><a class="more" href="/skills/">Skills with evidence →</a></div>
      <dl class="skill-groups">${skills.map((g) => `<div><dt>${esc(g.name)}</dt><dd>${g.items.map(esc).join(', ')}</dd></div>`).join('')}</dl>
    </section>

    ${contactBlock()}`,
  };
}

function contactBlock() {
  return `<section class="block contact" id="contact" aria-labelledby="contact-h">
    <h2 id="contact-h" class="sec-h">Contact</h2>
    <p>I'm open to full-stack, security-focused and DevOps roles. Email is the fastest way to reach me.</p>
    <p class="btns">
      <a class="btn btn-primary" href="mailto:${profile.email}">${esc(profile.email)}</a>
      ${ext(profile.linkedin, 'LinkedIn', 'btn')}
      ${ext(profile.github, 'GitHub', 'btn')}
      <a class="btn" href="/resume/">Résumé</a>
    </p>
  </section>`;
}

function experiencePage(): Page {
  return {
    path: '/experience/', nav: 'experience',
    title: `Experience · ${profile.name}`,
    description: `Work history of ${profile.name}: ${experience.map((j) => `${j.role} at ${j.org}`).slice(0, 3).join('; ')}.`,
    body: `<header class="page-h"><p class="crumbs"><a href="/">Home</a> / Experience</p><h1>Experience</h1>
      <p class="lede">From hardware and customer service to design, software, enterprise engineering and security, newest first.</p></header>
      <ol class="timeline">${experience.map(jobItem).join('')}</ol>
      <p class="aside">Want the one-page version? <a href="/resume/">Read the résumé</a> or <a href="${profile.resume}" download>download the PDF</a>.</p>`,
  };
}

function projectsPage(): Page {
  const domains = [...new Set(projects.map((p) => p.zone))];
  const techs = [...new Set(projects.flatMap((p) => p.stack))].sort((a, b) => a.localeCompare(b));
  const ordered = [...featuredIds.map((id) => projects.find((p) => p.id === id)!), ...projects.filter((p) => !featuredIds.includes(p.id))];
  return {
    path: '/projects/', nav: 'projects',
    title: `Projects · ${profile.name}`,
    description: `${projects.length} projects by ${profile.name} across full-stack, security & GRC, and DevOps.`,
    body: `<header class="page-h"><p class="crumbs"><a href="/">Home</a> / Projects</p><h1>Projects</h1>
      <p class="lede">${projects.length} projects. Featured ones come first. Images marked “Design mockup” illustrate the interface; they are not captures of the running app.</p></header>
      <form class="filters" id="filters" aria-label="Filter projects" hidden>
        <fieldset><legend>Area</legend>
          <label><input type="radio" name="domain" value="" checked /> All</label>
          ${domains.map((d) => `<label><input type="radio" name="domain" value="${d}" /> ${esc(domainLabel[d])}</label>`).join('')}
        </fieldset>
        <fieldset><legend>Code</legend>
          <label><input type="radio" name="status" value="" checked /> Any</label>
          <label><input type="radio" name="status" value="public" /> Public</label>
          <label><input type="radio" name="status" value="private" /> Private</label>
          <label><input type="radio" name="status" value="wip" /> In progress</label>
        </fieldset>
        <label class="tech">Technology
          <select name="tech"><option value="">Any</option>${techs.map((t) => `<option value="${esc(t.toLowerCase())}">${esc(t)}</option>`).join('')}</select>
        </label>
        <p class="count" id="count" role="status" aria-live="polite"></p>
      </form>
      <div class="grid" id="project-grid">${ordered.map((p) => projectCard(p, 2)).join('')}</div>
      <p class="empty" id="empty" hidden>No projects match those filters.</p>`,
  };
}

function projectPage(p: Project, i: number, list: Project[]): Page {
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  const links = [
    p.live ? ext(p.live, p.zone === 'security' ? 'Product site ↗' : 'Live site ↗', 'btn btn-primary') : '',
    p.repo ? ext(p.repo, 'Source code ↗', 'btn') : '',
  ].join('');
  const cs = p.caseStudy?.length
    ? p.caseStudy.map((s) => `<section class="cs"><h2>${esc(s.heading)}</h2>${s.html}</section>`).join('')
    : '';
  return {
    path: `/projects/${p.id}/`, nav: 'projects',
    title: `${p.name} · ${profile.name}`,
    description: `${p.name}: ${p.tagline} Built with ${p.stack.slice(0, 4).join(', ')}.`,
    body: `<article class="project" style="--c:${p.color}">
      <header class="page-h"><p class="crumbs"><a href="/">Home</a> / <a href="/projects/">Projects</a> / ${esc(p.name)}</p>
        <h1>${esc(p.name)}</h1>
        <p class="lede">${esc(p.tagline)}</p>
        <p class="tags">${projectBadges(p)}</p>
        ${links ? `<p class="btns">${links}</p>` : ''}
      </header>
      ${shot(p, true)}
      <div class="project-cols">
        <section><h2>Highlights</h2><ul class="ticks">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></section>
        <aside>
          <h2>Stack</h2><ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          ${p.status === 'private' ? `<p class="note">${p.note ? esc(p.note) + ' ' : 'The source code is private. '}Happy to walk through the architecture in an interview.</p>` : ''}
          <p><a href="/world/#project=${p.id}">See it in the pixel world →</a></p>
        </aside>
      </div>
      ${cs}
      <nav class="pager" aria-label="More projects">
        <a href="/projects/${prev.id}/" rel="prev">← ${esc(prev.name)}</a>
        <a href="/projects/${next.id}/" rel="next">${esc(next.name)} →</a>
      </nav>
    </article>`,
  };
}

function skillsPage(): Page {
  const rows = skills.map((g) => {
    const items = g.items.map((s) => {
      const { inProjects, atWork } = evidenceFor(s);
      const ev = [
        atWork.length ? `<span class="tag tag-ok">Used at work</span>` : '',
        inProjects.length ? `<span class="ev">Projects: ${inProjects.map((p) => `<a href="/projects/${p.id}/">${esc(p.name)}</a>`).join(', ')}</span>` : '',
      ].join(' ');
      return `<li><span class="skill">${esc(s)}</span>${ev ? ` <span class="evidence">${ev}</span>` : ''}</li>`;
    });
    return `<section class="skill-sec"><h2>${esc(g.name)}</h2><ul class="skill-list">${items.join('')}</ul></section>`;
  });
  return {
    path: '/skills/', nav: 'skills',
    title: `Skills · ${profile.name}`,
    description: `Technical skills of ${profile.name}, each linked to the projects and roles where it was used.`,
    body: `<header class="page-h"><p class="crumbs"><a href="/">Home</a> / Skills</p><h1>Skills</h1>
      <p class="lede">Each skill links to where I've used it. “Used at work” means it appears in my role descriptions; project links point to the repository write-ups. No made-up proficiency percentages.</p></header>
      ${rows.join('')}`,
  };
}

function credentialsPage(): Page {
  return {
    path: '/credentials/', nav: 'credentials',
    title: `Education & credentials · ${profile.name}`,
    description: `Education, certifications in progress and completed courses of ${profile.name}.`,
    body: `<header class="page-h"><p class="crumbs"><a href="/">Home</a> / Credentials</p><h1>Education & credentials</h1>
      <p class="lede">Grouped by type, so nothing in progress reads as earned.</p></header>
      <section class="block"><h2 class="sec-h">Education</h2>
        <ul class="cred-list">${education.map((e) => `<li><div><b>${esc(e.school)}</b><span>${esc(e.detail)}${e.when ? ` · ${esc(e.when)}` : ''}</span></div>${badge(e.status, e.status === 'In progress' ? 'tag-wip' : e.status === 'Completed' ? 'tag-ok' : '')}</li>`).join('')}</ul>
      </section>
      <section class="block"><h2 class="sec-h">Certifications in progress</h2>
        <ul class="cred-list">${certifications.inProgress.map((c) => `<li><div><b>${esc(c.name)}</b><span>${esc(c.detail)}</span></div>${badge('In progress', 'tag-wip')}</li>`).join('')}</ul>
      </section>
      <section class="block"><h2 class="sec-h">Course certificates & specializations</h2>
        <ul class="cred-list">${certifications.courseCertificates.map((c) => `<li><div><b>${esc(c)}</b></div>${badge('Completed', 'tag-ok')}</li>`).join('')}</ul>
      </section>
      <section class="block"><h2 class="sec-h">Self-paced training</h2>
        <ul class="chips">${certifications.selfStudy.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </section>`,
  };
}

function resumePage(): Page {
  const featured = featuredIds.map((id) => projects.find((p) => p.id === id)!);
  return {
    path: '/resume/', nav: 'resume',
    title: `Résumé · ${profile.name}`,
    description: `One-page résumé of ${profile.name}, ${profile.headline}.`,
    body: `<div class="resume-bar no-print"><a class="btn btn-primary" href="${profile.resume}" download>Download PDF</a><button class="btn" type="button" data-print>Print this page</button></div>
    <article class="resume">
      <header><h1>${esc(profile.name)}</h1><p class="r-title">${esc(profile.headline)}</p>
        <p class="r-meta">${esc(profile.location)} · <a href="mailto:${profile.email}">${esc(profile.email)}</a> · <a href="${profile.linkedin}">linkedin.com/in/shahiqimam</a> · <a href="${profile.github}">github.com/shahiqimam</a> · <a href="${SITE}/">shahiqimam.github.io</a></p></header>
      <section><h2>Profile</h2><p>${esc(profile.summary)}</p></section>
      <section><h2>Experience</h2>${experience.map((j) => `<div class="r-job"><div class="r-job-h"><b>${esc(j.role)} · ${esc(j.org)}</b><span>${esc(j.when)}</span></div><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('')}</section>
      <section><h2>Selected projects</h2>${featured.map((p) => `<p class="r-proj"><b>${esc(p.name)}</b>: ${esc(p.tagline)} <i>[${p.stack.slice(0, 5).map(esc).join(', ')}]</i></p>`).join('')}
        <p class="r-proj">More at <a href="${SITE}/projects/">shahiqimam.github.io/projects</a>.</p></section>
      <section><h2>Skills</h2>${skills.map((g) => `<p class="r-skill"><b>${esc(g.name)}:</b> ${g.items.map(esc).join(', ')}</p>`).join('')}</section>
      <section><h2>Certifications & training</h2>
        <p><b>In progress:</b> ${certifications.inProgress.map((c) => `${esc(c.name)} (${esc(c.detail)})`).join('; ')}</p>
        <p><b>Completed courses:</b> ${certifications.courseCertificates.map(esc).join('; ')}</p>
        <p><b>Training:</b> ${certifications.selfStudy.map(esc).join(', ')}</p></section>
      <section><h2>Education</h2>${education.map((e) => `<p><b>${esc(e.school)}</b>: ${esc(e.detail)}${e.when ? ` (${esc(e.when)})` : ''} · ${esc(e.status)}</p>`).join('')}</section>
    </article>`,
  };
}

function notFoundPage(): Page {
  return {
    path: '/404.html', noindex: true,
    title: `Page not found · ${profile.name}`,
    description: 'This page does not exist.',
    body: `<header class="page-h"><h1>404: off the map</h1><p class="lede">That page doesn't exist. Try one of these instead.</p></header>
      <p class="btns"><a class="btn btn-primary" href="/">Home</a><a class="btn" href="/projects/">Projects</a><a class="btn" href="/world/">▶ Explore my world</a></p>`,
  };
}

export function allPages(): Page[] {
  const list = [...featuredIds.map((id) => projects.find((p) => p.id === id)!), ...projects.filter((p) => !featuredIds.includes(p.id))];
  return [
    homePage(), experiencePage(), projectsPage(), skillsPage(), credentialsPage(), resumePage(), notFoundPage(),
    ...list.map((p, i) => projectPage(p, i, list)),
  ];
}

export function findPage(urlPath: string): Page | undefined {
  const pth = urlPath.endsWith('/') ? urlPath : urlPath + '/';
  return allPages().find((p) => p.path === pth);
}

export const outFile = (p: Page) => (p.path === '/404.html' ? '404.html' : p.path.slice(1) + 'index.html');

// ───────────── layout ─────────────

const NAV: [string, string, string][] = [
  ['experience', '/experience/', 'Experience'],
  ['projects', '/projects/', 'Projects'],
  ['skills', '/skills/', 'Skills'],
  ['credentials', '/credentials/', 'Credentials'],
  ['resume', '/resume/', 'Résumé'],
];

export function renderPage(page: Page, assets: Assets): string {
  const url = SITE + (page.path === '/404.html' ? '/' : page.path);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}" />
${page.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`}
<meta property="og:type" content="${page.path === '/' ? 'profile' : 'website'}" />
<meta property="og:site_name" content="${esc(profile.name)}" />
<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}/og.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(profile.name)}: ${esc(profile.headline)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#1b1b2f" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
${assets.css.map((c) => `<link rel="stylesheet" href="${c}" />`).join('\n')}
${page.jsonld ? `<script type="application/ld+json">${JSON.stringify(page.jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body class="pro">
<a class="skip" href="#main">Skip to content</a>
<header class="site-h">
  <a class="logo" href="/">SI<span aria-hidden="true">_</span><span class="sr-only"> · ${esc(profile.name)}, home</span></a>
  <nav class="site-nav" aria-label="Main">
    ${NAV.map(([k, href, label]) => `<a href="${href}"${page.nav === k ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
  </nav>
  <a class="btn btn-world" href="/world/">▶ Explore</a>
</header>
<main id="main">
${page.body}
</main>
<footer class="site-f">
  <p><b>${esc(profile.name)}</b> · ${esc(profile.headline)}</p>
  <p><a href="mailto:${profile.email}">${esc(profile.email)}</a> · ${ext(profile.linkedin, 'LinkedIn')} · ${ext(profile.github, 'GitHub')} · <a href="/world/">Explore my world</a></p>
  <p class="small">Hand-built with Vite + TypeScript. ${ext('https://github.com/shahiqimam/shahiqimam.github.io', 'Source')}</p>
</footer>
${assets.js.map((j) => `<script type="module" src="${j}"></script>`).join('\n')}
</body>
</html>`;
}
