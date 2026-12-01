// Per-zone backdrops, drawn in code. Each sits behind a zone's content and
// fades into the shared landscape at its edges. Sizes are in % of the zone so
// they scale with any zone width; small details are in px to stay crisp.
import { treeSvg } from './sprite';

function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
const pick = <T,>(r: () => number, xs: T[]) => xs[Math.floor(r() * xs.length)];

// ───────────── Origin: village ─────────────
function village() {
  const houses = [
    { x: 3, w: 128, h: 92, roof: '#c0503a' },
    { x: 20, w: 104, h: 78, roof: '#7a5ac0' },
    { x: 55, w: 140, h: 100, roof: '#3f8f6f' },
    { x: 76, w: 112, h: 84, roof: '#c98a2e' },
  ];
  const r = rand(41);
  return `<div class="zbg zbg-village" aria-hidden="true">
    <div class="vg-glow"></div>
    ${houses.map((h, i) => `
      <div class="vh" style="left:${h.x}%;--w:${h.w}px;--h:${h.h}px;--roof:${h.roof}">
        <i class="vh-chim">${i % 2 === 0 ? '<s></s><s></s><s></s>' : ''}</i><i class="vh-roof"></i>
        <i class="vh-body"><b></b><b></b><u></u></i>
      </div>`).join('')}
    ${[12, 38, 47, 68, 92].map((x) => `<span class="vg-tree" style="left:${x}%;--s:${(1.1 + r() * 0.9).toFixed(2)}">${treeSvg()}</span>`).join('')}
    ${[9, 31, 63, 84].map((x) => `<span class="lantern" style="left:${x}%"><i></i></span>`).join('')}
    <div class="vg-fence"></div>
  </div>`;
}

// ───────────── Experience: city ─────────────
function city() {
  const r = rand(7);
  let blds = '';
  for (let x = -2; x < 100; ) {
    const w = 5 + Math.round(r() * 6);
    const h = 38 + Math.round(r() * 48);
    const c = pick(r, ['#3b4a6b', '#46577a', '#2f3d5c', '#52618a', '#3a4566']);
    const ant = r() < 0.3;
    blds += `<i class="cb${ant ? ' ant' : ''}" style="left:${x}%;width:${w}%;height:${h}%;--c:${c}"></i>`;
    x += w + 0.6 + r() * 1.6;
  }
  return `<div class="zbg zbg-city" aria-hidden="true">
    <div class="city-far"></div>
    ${blds}
    ${[6, 22, 38, 54, 70, 86].map((x) => `<span class="slamp" style="left:${x}%"><i></i></span>`).join('')}
    <div class="sidewalk"></div>
  </div>`;
}

// ───────────── Stack Forge: academy / library ─────────────
function academy() {
  const shelves = [2, 24, 46, 68, 88];
  const wins = [14, 36, 58, 79];
  return `<div class="zbg zbg-academy" aria-hidden="true">
    <div class="ac-wall"></div>
    ${wins.map((x) => `<i class="ac-win" style="left:${x}%"></i>`).join('')}
    ${shelves.map((x) => `<i class="ac-shelf" style="left:${x}%"></i>`).join('')}
    ${[7, 29, 51, 73, 93].map((x, i) => `<i class="ac-banner" style="left:${x}%;--c:${['#1f9e8f', '#e63957', '#4c6ef5', '#d99a1e', '#7a5ac0'][i]}"></i>`).join('')}
    <div class="ac-beam"></div>
  </div>`;
}

// ───────────── Build District: workshop yard ─────────────
function craneSvg() {
  // side-view tower crane, pixel-ish lattice
  let lattice = '';
  for (let y = 40; y < 400; y += 20) lattice += `<path d="M90 ${y} L110 ${y + 20} M110 ${y} L90 ${y + 20}"/>`;
  let jib = '';
  for (let x = 30; x < 300; x += 18) jib += `<path d="M${x} 20 L${x + 9} 34 L${x + 18} 20"/>`;
  return `<svg class="crane-svg" viewBox="0 0 320 400" preserveAspectRatio="xMidYMax meet" shape-rendering="crispEdges">
    <g class="cr-steel">
      <rect x="88" y="34" width="4" height="366"/><rect x="108" y="34" width="4" height="366"/>
      <rect x="0" y="16" width="310" height="4"/><rect x="30" y="34" width="280" height="3"/>
      <rect x="0" y="20" width="30" height="16"/>
      <rect x="84" y="0" width="32" height="18"/>
    </g>
    <g class="cr-lines">${lattice}${jib}</g>
    <rect class="cr-cab" x="112" y="22" width="22" height="16"/>
    <rect class="cr-weight" x="4" y="36" width="22" height="20"/>
    <g class="cr-hook"><rect x="243" y="37" width="2" height="120"/><rect x="236" y="157" width="16" height="10"/><rect x="242" y="167" width="4" height="8"/></g>
  </svg>`;
}
function workshop() {
  return `<div class="zbg zbg-workshop" aria-hidden="true">
    ${[0, 30, 62].map((x, i) => `<i class="wh" style="left:${x}%;width:${i === 1 ? 34 : 30}%"></i>`).join('')}
    <i class="scaff" style="left:16%;width:14%;height:58%"></i>
    <i class="scaff" style="left:70%;width:12%;height:66%"></i>
    <span class="crane" style="left:4%;height:96%">${craneSvg()}</span>
    <span class="crane crane-2" style="left:52%;height:88%">${craneSvg()}</span>
    <i class="girders" style="left:38%"></i>
    <i class="girders" style="left:86%"></i>
  </div>`;
}

// ───────────── Firewall Fortress: keep with server racks ─────────────
function fortress() {
  const racks = [8, 22, 36, 50, 64, 78];
  const r = rand(3);
  const leds = () => Array.from({ length: 18 }, () =>
    `<b style="--d:${(r() * 2).toFixed(2)}s;--c:${pick(r, ['#2fd47a', '#2fd47a', '#2fd47a', '#ffcf3f', '#4cc3ff', '#ff5470'])}"></b>`).join('');
  return `<div class="zbg zbg-fortress" aria-hidden="true">
    <i class="beam" style="left:18%;--a:-18deg"></i>
    <i class="beam" style="left:72%;--a:14deg;--dl:-3s"></i>
    <div class="ft-keep"></div>
    ${racks.map((x) => `<span class="rack" style="left:${x}%">${leds()}</span>`).join('')}
    ${[15, 43, 71].map((x) => `<i class="ft-banner" style="left:${x}%"></i>`).join('')}
    ${[2, 30, 58, 86].map((x) => `<i class="beacon" style="left:${x}%"></i>`).join('')}
  </div>`;
}

// ───────────── Pipeline Works: factory ─────────────
function factory() {
  return `<div class="zbg zbg-factory" aria-hidden="true">
    <i class="fx-shed" style="left:0;width:48%"></i>
    <i class="fx-shed" style="left:46%;width:54%"></i>
    ${[10, 34, 80].map((x, i) => `<span class="stack" style="left:${x}%;height:${78 - i * 8}%"><s></s><s></s><s></s></span>`).join('')}
    <i class="pipe-h" style="top:34%;left:0;right:0"></i>
    <i class="pipe-h thin" style="top:46%;left:6%;right:22%"></i>
    ${[18, 44, 62, 90].map((x) => `<i class="pipe-v" style="left:${x}%"></i>`).join('')}
    ${[26, 52, 74].map((x) => `<i class="valve" style="left:${x}%"></i>`).join('')}
    ${[22, 58, 94].map((x) => `<span class="vent" style="left:${x}%"><s></s><s></s></span>`).join('')}
  </div>`;
}

// ───────────── Hall of Credentials: museum hall ─────────────
function hall() {
  const cols = [4, 22, 40, 58, 76, 94];
  return `<div class="zbg zbg-hall" aria-hidden="true">
    <div class="hl-wall"></div>
    ${cols.map((x) => `<i class="col" style="left:${x}%"></i>`).join('')}
    ${[13, 31, 49, 67, 85].map((x) => `<i class="hl-frame" style="left:${x}%"></i>`).join('')}
    ${[13, 49, 85].map((x) => `<span class="chand" style="left:${x}%"><i></i></span>`).join('')}
    <div class="drapes"></div>
    <div class="carpet"></div>
  </div>`;
}

// ───────────── Summit: mountains + aurora ─────────────
function summit() {
  return `<div class="zbg zbg-summit" aria-hidden="true">
    <div class="aurora"><i></i><i></i></div>
    <i class="shoot"></i>
    <svg class="mtns" viewBox="0 0 400 200" preserveAspectRatio="none">
      <path class="m1" d="M0 200 L0 120 L30 120 L30 100 L60 100 L60 70 L90 70 L90 40 L120 40 L120 70 L150 70 L150 100 L190 100 L190 60 L220 60 L220 30 L250 30 L250 60 L280 60 L280 90 L320 90 L320 110 L360 110 L360 80 L400 80 L400 200 Z"/>
      <path class="snow" d="M90 40 L120 40 L120 52 L110 52 L110 48 L100 48 L100 54 L90 54 Z M220 30 L250 30 L250 42 L240 42 L240 38 L230 38 L230 44 L220 44 Z"/>
      <path class="m2" d="M0 200 L0 150 L40 150 L40 130 L80 130 L80 120 L130 120 L130 140 L170 140 L170 125 L230 125 L230 140 L270 140 L270 120 L330 120 L330 145 L400 145 L400 200 Z"/>
    </svg>
  </div>`;
}

export function backdrop(zoneId: string): string {
  switch (zoneId) {
    case 'about': return village();
    case 'exp': return city();
    case 'skills': return academy();
    case 'build': return workshop();
    case 'security': return fortress();
    case 'devops': return factory();
    case 'train': return hall();
    case 'contact': return summit();
    default: return '';
  }
}
