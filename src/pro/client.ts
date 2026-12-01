// Small progressive enhancements for the professional pages.
// Every page works without this script.
import './pro.css';

// Project archive filters
const form = document.getElementById('filters') as HTMLFormElement | null;
const grid = document.getElementById('project-grid');
if (form && grid) {
  form.hidden = false;
  const cards = [...grid.querySelectorAll<HTMLElement>('.pcard')];
  const count = document.getElementById('count')!;
  const empty = document.getElementById('empty')!;

  const apply = () => {
    const data = new FormData(form);
    const domain = String(data.get('domain') ?? '');
    const status = String(data.get('status') ?? '');
    const tech = String(data.get('tech') ?? '');
    let shown = 0;
    for (const c of cards) {
      const ok =
        (!domain || c.dataset.domain === domain) &&
        (!status || c.dataset.status === status) &&
        (!tech || (c.dataset.tech ?? '').split('|').includes(tech));
      c.hidden = !ok;
      if (ok) shown++;
    }
    count.textContent = `Showing ${shown} of ${cards.length} projects`;
    empty.hidden = shown > 0;
    const params = new URLSearchParams();
    if (domain) params.set('area', domain);
    if (status) params.set('code', status);
    if (tech) params.set('tech', tech);
    const q = params.toString();
    history.replaceState(null, '', q ? `?${q}` : location.pathname);
  };

  // restore from URL so filtered views can be shared
  const q = new URLSearchParams(location.search);
  const set = (name: string, v: string | null) => {
    if (!v) return;
    const el = form.elements.namedItem(name);
    if (el instanceof RadioNodeList) el.value = v;
    else if (el instanceof HTMLSelectElement) el.value = v;
  };
  set('domain', q.get('area'));
  set('status', q.get('code'));
  set('tech', q.get('tech'));

  form.addEventListener('change', apply);
  form.addEventListener('submit', (e) => e.preventDefault());
  apply();
}

// Print button on the résumé page
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
