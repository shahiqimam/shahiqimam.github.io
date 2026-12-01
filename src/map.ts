// World map overlay: one labelled tile per zone, a dotted path between them,
// "you are here", and fast travel. Works with mouse, touch, keyboard and screen readers.
import { experience, skills, projects, credentials } from './content';
import { pixelSvg, shieldSvg, trophySvg } from './sprite';
import { esc } from './util';

type Zone = { id: string; title: string };
type WorldApi = { zones: () => Zone[]; currentZone: () => number; goToZone: (i: number) => void };

// ── tiny pixel icons, one per zone ──
const K = '#1b1b2f';
const ICONS: Record<string, () => string> = {
  boot: () => pixelSvg([
    'kkkkkkkkkkkk',
    'kddddddddddk',
    'kdgddddddddk',
    'kddgdddddddk',
    'kdgddyyyyddk',
    'kddddddddddk',
    'kkkkkkkkkkkk',
    '....kkkk....',
    '..kkkkkkkk..',
  ], { k: K, d: '#25304a', g: '#9ff3d6', y: '#ffcf3f' }),
  about: () => pixelSvg([
    '.....kk.....',
    '....krrk....',
    '...krrrrk...',
    '..krrrrrrk..',
    '.krrrrrrrrk.',
    'kkkkkkkkkkkk',
    '.kppppppppk.',
    '.kpbbppbbpk.',
    '.kpbbppbbpk.',
    '.kppwwwpppk.',
    '.kppwwwpppk.',
    '.kkkkkkkkkk.',
  ], { k: K, r: '#e63957', p: '#f3e9d2', b: '#8fd3f7', w: '#b0743e' }),
  exp: () => pixelSvg([
    'krrrrrrr....',
    'krrrrrrrr...',
    'krrwrrrrrr..',
    'krrrrrrrr...',
    'krrrrrrr....',
    'k...........',
    'k...........',
    'k...........',
    'k...........',
    'kk..........',
    'kkk.........',
  ], { k: K, r: '#1f9e8f', w: '#ffcf3f' }),
  skills: () => pixelSvg([
    'kkkkkkkkkkkk',
    'kwyyyyyyyydk',
    'kyyykkkkyydk',
    'kyykyyyykydk',
    'kyyyyyykyydk',
    'kyyyyykyyydk',
    'kyyyyykyyydk',
    'kyyyyyyyyydk',
    'kyyyyykyyydk',
    'kdddddddddk.',
    'kkkkkkkkkkkk',
  ], { k: K, y: '#ffcf3f', w: '#fff2b0', d: '#d99a1e' }),
  build: () => pixelSvg([
    '....kkkk....',
    '....kbbk....',
    'kkkkkbbk....',
    'koookbbkkkkk',
    'kowokbbkgggk',
    'koookbwkgwgk',
    'kowokbbkgggk',
    'koookbwkgwgk',
    'kowokbbkgggk',
    'kooookbbkggk',
    'kkkkkkkkkkkk',
  ], { k: K, o: '#e8774a', b: '#4c6ef5', g: '#3fae8c', w: '#ffe9a8' }),
  security: () => shieldSvg(),
  devops: () => pixelSvg([
    '..kkkk..kkkk',
    '..kmmk..kmmk',
    '.kkkkkkkkkkk',
    '.kmmmmmmmmmk',
    '.kmgmmmmmrmk',
    '.kkkkkkkkkkk',
    'kookkbbkkook',
    'kookkbbkkook',
    'kkkkkkkkkkkk',
    'kskskskskskk',
    'kkkkkkkkkkkk',
  ], { k: K, m: '#3a3d5c', g: '#2fd47a', r: '#ff6f91', o: '#d4672a', b: '#2b6cb0', s: '#4a4d72' }),
  train: () => trophySvg(),
  contact: () => pixelSvg([
    '.....kyy....',
    '.....kyyy...',
    '.....kyy....',
    '.....k......',
    '....kgk.....',
    '...kgggk....',
    '..kgggggk...',
    '..kgggggk...',
    '.kgggggggk..',
    'kgggggggggk.',
    'kkkkkkkkkkkk',
  ], { k: K, y: '#ffcf3f', g: '#3f8f3f' }),
};

function subtitle(id: string): string {
  const n = (z: string) => projects.filter((p) => p.zone === z).length;
  switch (id) {
    case 'boot': return 'Start · who I am in one screen';
    case 'about': return 'Profile & quick facts';
    case 'exp': return `${experience.length} roles, newest first`;
    case 'skills': return `${skills.length} skill groups to collect`;
    case 'build': return `${n('build') + n('client')} full-stack & client projects`;
    case 'security': return `${n('security')} security & GRC projects`;
    case 'devops': return `${n('devops')} DevOps projects + pipeline`;
    case 'train': return `${credentials.inProgress.length + credentials.earned.length} certifications & courses`;
    case 'contact': return 'Email, LinkedIn, résumé';
    default: return '';
  }
}

export function initMap(world: WorldApi) {
  const dlg = document.getElementById('world-map') as HTMLDialogElement;
  const openBtn = document.getElementById('map-open') as HTMLButtonElement;

  function render() {
    const zones = world.zones();
    const cur = world.currentZone();
    dlg.innerHTML = `
      <div class="wmap-inner">
        <header class="wmap-h">
          <h2 id="wmap-title">World map</h2>
          <p>Pick a place to travel there. <span class="wmap-keys">Arrow keys move · Enter travels · Esc closes</span></p>
          <button class="wmap-close" type="button" aria-label="Close map">✕</button>
        </header>
        <div class="wmap-board">
          <svg class="wmap-path" aria-hidden="true"><polyline /></svg>
          <ol class="wmap-tiles">
            ${zones.map((z, i) => `
              <li><button class="wmap-tile${i === cur ? ' here' : ''}" type="button" data-zone-index="${i}"${i === cur ? ' aria-current="location"' : ''}>
                <span class="wmap-num">${String(i + 1).padStart(2, '0')}</span>
                <span class="wmap-ico" aria-hidden="true">${(ICONS[z.id] ?? ICONS.boot)()}</span>
                <span class="wmap-name">${esc(z.title)}</span>
                <span class="wmap-sub">${esc(subtitle(z.id))}</span>
                ${i === cur ? '<span class="wmap-here">You are here</span>' : ''}
              </button></li>`).join('')}
          </ol>
        </div>
      </div>`;
  }

  // Dotted path through tile centres, in zone order (follows the grid's snake layout).
  function drawPath() {
    const board = dlg.querySelector<HTMLElement>('.wmap-board');
    const svg = dlg.querySelector<SVGSVGElement>('.wmap-path');
    if (!board || !svg) return;
    const b = board.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    svg.setAttribute('width', String(b.width));
    svg.setAttribute('height', String(b.height));
    const pts = [...dlg.querySelectorAll<HTMLElement>('.wmap-tile')].map((t) => {
      const r = t.getBoundingClientRect();
      return `${(r.left - b.left + r.width / 2).toFixed(0)},${(r.top - b.top + r.height / 2).toFixed(0)}`;
    });
    svg.querySelector('polyline')!.setAttribute('points', pts.join(' '));
  }

  function open() {
    render();
    dlg.showModal();
    requestAnimationFrame(drawPath);
    (dlg.querySelector<HTMLElement>('.wmap-tile.here') ?? dlg.querySelector<HTMLElement>('.wmap-tile'))?.focus();
  }

  function close() {
    if (dlg.open) dlg.close();
  }

  dlg.addEventListener('close', () => openBtn.focus());

  dlg.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t === dlg || t.closest('.wmap-close')) return close();
    const tile = t.closest<HTMLElement>('[data-zone-index]');
    if (tile) {
      const i = Number(tile.dataset.zoneIndex);
      close();
      world.goToZone(i);
    }
  });

  dlg.addEventListener('keydown', (e) => {
    const tiles = [...dlg.querySelectorAll<HTMLElement>('.wmap-tile')];
    const i = tiles.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (delta) {
      e.preventDefault();
      tiles[(i + delta + tiles.length) % tiles.length].focus();
    } else if (e.key === 'Home') {
      e.preventDefault(); tiles[0].focus();
    } else if (e.key === 'End') {
      e.preventDefault(); tiles[tiles.length - 1].focus();
    }
  });

  openBtn.addEventListener('click', open);

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'm' && e.key !== 'M') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement;
    if (target.closest('input, textarea, select, [contenteditable]')) return;
    if (dlg.open) { e.preventDefault(); close(); return; }
    if (document.querySelector('dialog[open]')) return; // a project dialog is open
    e.preventDefault();
    open();
  });

  let rt = 0;
  window.addEventListener('resize', () => {
    if (!dlg.open) return;
    clearTimeout(rt);
    rt = window.setTimeout(drawPath, 100);
  });

  return { open, close };
}
