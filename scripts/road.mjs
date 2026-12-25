import { THEMES, sprite, svg, text, textWidth } from './lib/pixel.mjs';
import { CLAUDE, CODEX, GEMINI, COPILOT, agentPalette } from './office.mjs';

const WIDTH = 846;
const HEIGHT = 96;
const LOOP = 32;
const OFFICE = 32;
const CITY = 814;
const TRAVEL = 10;
const RETURN = 13;
const AGENTS = [
  ['claude', CLAUDE, 3, 4, 0, -5],
  ['codex', CODEX, 2.25, 12, -5, -3],
  ['gemini', GEMINI, 2.5, 20, -4, -7],
  ['copilot', COPILOT, 2.25, 28, -9, -3],
];

const rect = (x, y, w, h, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

function entrances(t, dark) {
  const sign = '</>';
  const signX = 38 - textWidth(sign, { cell: 2 }) / 2;
  const office = rect(0, 8, 76, 84, t.out)
    + rect(4, 12, 68, 76, t.wall)
    + rect(8, 12, 12, 44, dark ? '#1e263d' : '#ead2ad')
    + rect(52, 12, 12, 44, dark ? '#1e263d' : '#ead2ad')
    + rect(4, 56, 68, 32, t.wood)
    + rect(8, 60, 20, 4, t.woodDark)
    + rect(8, 72, 20, 4, t.woodDark)
    + rect(32, 44, 40, 48, t.woodDark)
    + rect(36, 48, 36, 40, t.out)
    + rect(40, 52, 12, 32, dark ? '#8a5a3a' : '#b87a4a')
    + rect(52, 52, 4, 32, t.woodDark)
    + rect(44, 68, 4, 4, '#ffcf83')
    + rect(12, 16, 52, 24, t.accent)
    + rect(16, 20, 44, 16, dark ? '#101326' : '#fff')
    + text(sign, signX, 21, { cell: 2, fill: t.accent });

  const stone = dark ? '#394866' : '#617b97';
  const high = dark ? '#546581' : '#8fa7bd';
  const city = rect(770, 24, 40, 68, t.out)
    + rect(774, 28, 32, 60, stone)
    + rect(800, 8, 36, 84, t.out)
    + rect(804, 12, 28, 76, stone)
    + rect(828, 36, 18, 56, t.out)
    + rect(832, 40, 14, 48, stone)
    + [[780, 32], [792, 32], [808, 20], [820, 20], [820, 32], [836, 48]]
      .map(([x, y], i) => rect(x, y, 4, 8, i % 3 ? '#ffda86' : t.out)).join('')
    + rect(770, 52, 48, 40, high)
    + rect(774, 48, 40, 8, high)
    + rect(782, 56, 24, 4, t.out)
    + rect(778, 60, 32, 4, t.out)
    + rect(774, 64, 40, 28, t.out);
  return office + city;
}

function avatar(name, rows, cell, t) {
  const x = -rows[0].length * cell / 2;
  const y = -rows.length * cell;
  const palette = agentPalette(name, t);
  const detail = name === 'claude'
    ? rect(x + 9 * cell, y + 4 * cell, cell, 3 * cell, palette.k)
      + rect(x + 15 * cell, y + 4 * cell, cell, 3 * cell, palette.k)
    : name === 'codex'
      ? sprite(['a..', '.a.', 'a..'], { a: '#8df0e2' }, -6, -24, 2)
      : '';
  const stepRows = name === 'claude' ? 4 : name === 'copilot' ? 3 : 0;
  if (!stepRows) return sprite(rows, palette, x, y, cell) + detail;
  return sprite(rows.slice(0, -stepRows), palette, x, y, cell) + detail
    + `<g class="feet">${sprite(rows.slice(-stepRows), palette, x, -stepRows * cell, cell)}</g>`;
}

function position(phase, start, from, to) {
  const progress = Math.max(0, Math.min(1, (phase - start) / TRAVEL));
  return from + progress * (to - from);
}

function travelFrames(name, start, from, to) {
  const translate = x => `transform:translateX(${x}px)`;
  const percent = time => time * 100 / LOOP;
  return `@keyframes ${name}{
${start ? `0%,${percent(start)}%` : "0%"}{${translate(from)}}
${percent(start + TRAVEL)}%{${translate(to)};animation-timing-function:step-end}
100%{${translate(from)}}
}`;
}

export function renderRoad(themeName) {
  const t = THEMES[themeName];
  const dark = themeName === 'dark';
  const pavement = dark ? '#333748' : '#bf9a83';
  const curb = dark ? '#626b80' : '#f5cb9f';
  const parcel = sprite(['kkkk','khlk','kbbk','kkkk'],
    { k: t.out, h: '#efbf83', l: '#fff0be', b: '#ad7149' }, 22, -21, 4);
  const cup = sprite(['...s.', '..s..', '...s.', 'kkkk.', 'kwwkk', 'kwwkk', '.kkk.'],
    { k: t.out, w: '#fff2d4', s: dark ? '#c9d2dd' : '#f4f2e9' }, 23, -31, 3);
  const definitions = AGENTS.map(([name, rows, cell]) =>
    `<g id="${name}">${avatar(name, rows, cell, themeName)}</g>`).join('');
  let body = `<defs><clipPath id="through-doors"><rect x="76" y="0" width="694" height="96"/></clipPath>${definitions}</defs>`
    + rect(0, 32, WIDTH, 64, pavement) + rect(0, 32, WIDTH, 4, curb)
    + rect(0, 92, WIDTH, 4, curb);
  for (let x = 8; x < WIDTH - 16; x += 32) body += rect(x, 68, 16, 4, curb);
  body += '<g clip-path="url(#through-doors)">';
  const lanes = [
    ['returning', RETURN, CITY, OFFICE, 68, -1, cup],
    ['outbound', 0, OFFICE, CITY, 92, 1, parcel],
  ];
  for (const [lane, start, from, to, y, facing, cargo] of lanes) {
    body += `<g transform="translate(0 ${y})">`;
    for (const [name, , , phase, cargoX, cargoY] of AGENTS) {
      const x = position(phase, start, from, to);
      const motion = name === 'gemini' ? 'float' : 'stride';
      body += `<g class="${lane}" transform="translate(${x} 0)" style="animation-delay:-${phase}s"><g transform="scale(${facing} 1)"><g class="${motion}"><use href="#${name}"/><g transform="translate(${cargoX} ${cargoY})">${cargo}</g></g></g></g>`;
    }
    body += '</g>';
  }
  body += '</g>' + entrances(t, dark);

  return svg({
    width: WIDTH, height: HEIGHT,
    title: 'Road between the office and the city',
    desc: 'Claude, Codex, Gemini and Copilot carry parcels from the office to the city in the front lane. They return with steaming cups in the back lane.',
    style: `
${travelFrames('outbound', 0, OFFICE, CITY)}
${travelFrames('returning', RETURN, CITY, OFFICE)}
@keyframes stride{50%{transform:translateY(-2px)}}
@keyframes feet{50%{transform:translateX(-2px) scaleY(.85)}}
@keyframes float{50%{transform:translateY(-3px)}}
.outbound{animation:outbound ${LOOP}s linear infinite}
.returning{animation:returning ${LOOP}s linear infinite}
.stride{animation:stride .22s steps(1,end) infinite}
.feet{animation:feet .22s steps(1,end) infinite}
.float{animation:float 1.6s ease-in-out infinite}
`,
    body,
  });
}
