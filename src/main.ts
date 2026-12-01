import './styles.css';
import { projects } from './content';
import { esc, statusBadge } from './util';
import { initWorld } from './world';
import { initMap } from './map';

const dialog = document.getElementById('project-dialog') as HTMLDialogElement;

function openProject(id: string) {
  const p = projects.find((q) => q.id === id);
  if (!p) return;
  const links = [
    p.live ? `<a class="btn btn-primary" href="${p.live}" target="_blank" rel="noopener noreferrer">${p.zone === 'security' ? 'Product site' : 'Live site'} ↗</a>` : '',
    p.repo ? `<a class="btn" href="${p.repo}" target="_blank" rel="noopener noreferrer">View code ↗</a>` : '',
    `<a class="btn" href="/projects/${p.id}/">Full project page →</a>`,
  ].join('');
  dialog.style.setProperty('--c', p.color);
  dialog.innerHTML = `
    <div class="pd-inner">
      <button class="pd-close" type="button" aria-label="Close">✕</button>
      <p class="pd-kicker">${p.zone === 'security' ? 'Firewall Fortress' : p.zone === 'devops' ? 'Pipeline Works' : p.zone === 'client' ? 'ASVEX Studio' : 'Build District'}</p>
      <h2 id="pd-title">${esc(p.name)}${statusBadge(p.status)}</h2>
      <p class="pd-tag">${esc(p.tagline)}</p>
      ${p.shot ? `<figure class="pd-shot"><img src="${p.shot}" alt="${p.mockup ? 'Design mockup' : 'Screenshot'} of ${esc(p.name)}" loading="lazy" width="1440" height="900" />${p.mockup ? '<figcaption>Design mockup of the app’s interface</figcaption>' : ''}</figure>` : ''}
      <h3>Highlights</h3>
      <ul class="ticks">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <h3>Stack</h3>
      <ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      ${p.status === 'private' ? `<p class="pd-note">${p.note ? esc(p.note) + ' ' : 'The source code is private. '}Happy to walk through the architecture in an interview.</p>` : ''}
      <div class="pd-links">${links}</div>
    </div>`;
  dialog.showModal();
  dialog.querySelector<HTMLElement>('.pd-close')?.focus();
}

dialog.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t === dialog || t.closest('.pd-close')) dialog.close();
});

const world = initWorld(openProject);
initMap(world);

// Deep link: /world/#project=<id> scrolls to that project and opens it
function openFromHash() {
  const m = location.hash.match(/^#project=([\w-]+)$/);
  if (m && world.goToProject(m[1])) openProject(m[1]);
}
window.addEventListener('hashchange', openFromHash);
if (location.hash.startsWith('#project=')) {
  // The browser would otherwise jump to the top looking for an element with this id
  // after we have scrolled, so take over scroll restoration and wait for full load.
  history.scrollRestoration = 'manual';
  const go = () =>
    (document.fonts?.ready ?? Promise.resolve()).then(() =>
      setTimeout(() => {
        world.measure();
        openFromHash();
      }, 60),
    );
  if (document.readyState === 'complete') go();
  else window.addEventListener('load', go, { once: true });
}
