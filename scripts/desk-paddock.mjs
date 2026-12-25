import { THEMES, sprite, svg } from './lib/pixel.mjs';

// Original pixel paths, with the sheep separated for animation.
const WORDMARK = [
  ['#eaf3f1', '#142123', 'M2 7h5v1h-5zM11 7h5v1h-5zM19 7h7v1h-7zM28 7h2v1h-2zM33 7h2v1h-2zM37 7h8v1h-8zM1 8h7v1h-7zM10 8h7v1h-7zM19 8h7v1h-7zM28 8h3v1h-3zM33 8h2v1h-2zM37 8h8v1h-8zM1 9h2v1h-2zM6 9h2v1h-2zM10 9h2v1h-2zM15 9h2v1h-2zM19 9h2v1h-2zM28 9h4v1h-4zM33 9h2v1h-2zM40 9h2v1h-2zM1 10h2v1h-2zM6 10h2v1h-2zM10 10h2v1h-2zM19 10h6v1h-6zM28 10h7v1h-7zM40 10h2v1h-2zM1 11h7v1h-7zM10 11h2v1h-2zM13 11h4v1h-4zM19 11h6v1h-6zM28 11h2v1h-2zM31 11h4v1h-4zM40 11h2v1h-2zM1 12h7v1h-7zM10 12h2v1h-2zM13 12h4v1h-4zM19 12h2v1h-2zM28 12h2v1h-2zM32 12h3v1h-3zM40 12h2v1h-2zM1 13h2v1h-2zM6 13h2v1h-2zM10 13h2v1h-2zM15 13h2v1h-2zM19 13h2v1h-2zM28 13h2v1h-2zM33 13h2v1h-2zM40 13h2v1h-2zM1 14h2v1h-2zM6 14h2v1h-2zM10 14h7v1h-7zM19 14h7v1h-7zM28 14h2v1h-2zM33 14h2v1h-2zM40 14h2v1h-2zM1 15h2v1h-2zM6 15h2v1h-2zM11 15h5v1h-5zM19 15h7v1h-7zM28 15h2v1h-2zM33 15h2v1h-2zM40 15h2v1h-2z'],
  ['#8fdccb', '#1c7f70', 'M55 7h6v1h-6zM65 7h5v1h-5zM73 7h6v1h-6zM82 7h6v1h-6zM92 7h5v1h-5zM101 7h5v1h-5zM109 7h2v1h-2zM114 7h2v1h-2zM55 8h7v1h-7zM64 8h7v1h-7zM73 8h7v1h-7zM82 8h7v1h-7zM91 8h7v1h-7zM100 8h7v1h-7zM109 8h2v1h-2zM113 8h3v1h-3zM55 9h2v1h-2zM60 9h2v1h-2zM64 9h2v1h-2zM69 9h2v1h-2zM73 9h2v1h-2zM78 9h2v1h-2zM82 9h2v1h-2zM87 9h2v1h-2zM91 9h2v1h-2zM96 9h2v1h-2zM100 9h2v1h-2zM105 9h2v1h-2zM109 9h2v1h-2zM112 9h3v1h-3zM55 10h2v1h-2zM60 10h2v1h-2zM64 10h2v1h-2zM69 10h2v1h-2zM73 10h2v1h-2zM78 10h2v1h-2zM82 10h2v1h-2zM87 10h2v1h-2zM91 10h2v1h-2zM96 10h2v1h-2zM100 10h2v1h-2zM109 10h5v1h-5zM55 11h7v1h-7zM64 11h7v1h-7zM73 11h2v1h-2zM78 11h2v1h-2zM82 11h2v1h-2zM87 11h2v1h-2zM91 11h2v1h-2zM96 11h2v1h-2zM100 11h2v1h-2zM109 11h4v1h-4zM55 12h6v1h-6zM64 12h7v1h-7zM73 12h2v1h-2zM78 12h2v1h-2zM82 12h2v1h-2zM87 12h2v1h-2zM91 12h2v1h-2zM96 12h2v1h-2zM100 12h2v1h-2zM109 12h5v1h-5zM55 13h2v1h-2zM64 13h2v1h-2zM69 13h2v1h-2zM73 13h2v1h-2zM78 13h2v1h-2zM82 13h2v1h-2zM87 13h2v1h-2zM91 13h2v1h-2zM96 13h2v1h-2zM100 13h2v1h-2zM105 13h2v1h-2zM109 13h2v1h-2zM112 13h3v1h-3zM55 14h2v1h-2zM64 14h2v1h-2zM69 14h2v1h-2zM73 14h7v1h-7zM82 14h7v1h-7zM91 14h7v1h-7zM100 14h7v1h-7zM109 14h2v1h-2zM113 14h3v1h-3zM55 15h2v1h-2zM64 15h2v1h-2zM69 15h2v1h-2zM73 15h6v1h-6zM82 15h6v1h-6zM92 15h5v1h-5zM101 15h5v1h-5zM109 15h2v1h-2zM114 15h2v1h-2z'],
  ['#a9794c', '#b98652', 'M51 8h2v1h-2zM118 8h2v1h-2zM51 9h2v1h-2zM118 9h2v1h-2zM51 10h4v1h-4zM62 10h2v1h-2zM71 10h2v1h-2zM80 10h2v1h-2zM89 10h2v1h-2zM98 10h2v1h-2zM107 10h2v1h-2zM116 10h4v1h-4zM51 11h2v1h-2zM118 11h2v1h-2zM51 12h2v1h-2zM118 12h2v1h-2zM51 13h4v1h-4zM62 13h2v1h-2zM71 13h2v1h-2zM80 13h2v1h-2zM89 13h2v1h-2zM98 13h2v1h-2zM107 13h2v1h-2zM116 13h4v1h-4zM51 14h2v1h-2zM118 14h2v1h-2zM51 15h2v1h-2zM118 15h2v1h-2z'],
  ['#6f8a87', '#8fa5a2', 'M3 9h3v1h-3zM12 9h3v1h-3zM21 9h5v1h-5zM37 9h3v1h-3zM42 9h3v1h-3zM15 10h2v1h-2zM30 11h1v1h-1zM21 12h4v1h-4zM31 12h1v1h-1zM3 13h3v1h-3zM13 13h2v1h-2zM32 13h1v1h-1zM10 15h1v1h-1zM16 15h1v1h-1zM1 16h2v1h-2zM6 16h2v1h-2zM11 16h5v1h-5zM19 16h7v1h-7zM28 16h2v1h-2zM33 16h2v1h-2zM40 16h2v1h-2z'],
  ['#3f7f74', '#0d463d', 'M57 9h3v1h-3zM66 9h3v1h-3zM75 9h3v1h-3zM84 9h3v1h-3zM93 9h3v1h-3zM102 9h3v1h-3zM115 9h1v1h-1zM105 10h2v1h-2zM114 10h1v1h-1zM113 11h1v1h-1zM61 12h1v1h-1zM57 13h4v1h-4zM66 13h3v1h-3zM111 13h1v1h-1zM112 14h1v1h-1zM79 15h1v1h-1zM88 15h1v1h-1zM91 15h1v1h-1zM97 15h1v1h-1zM100 15h1v1h-1zM106 15h1v1h-1zM113 15h1v1h-1zM55 16h2v1h-2zM64 16h2v1h-2zM69 16h2v1h-2zM73 16h6v1h-6zM82 16h6v1h-6zM92 16h5v1h-5zM101 16h5v1h-5zM109 16h2v1h-2zM114 16h2v1h-2z'],
  ['#6b4a2d', '#7a5431', 'M53 11h2v1h-2zM62 11h2v1h-2zM71 11h2v1h-2zM80 11h2v1h-2zM89 11h2v1h-2zM98 11h2v1h-2zM107 11h2v1h-2zM116 11h2v1h-2zM53 14h2v1h-2zM62 14h2v1h-2zM71 14h2v1h-2zM80 14h2v1h-2zM89 14h2v1h-2zM98 14h2v1h-2zM107 14h2v1h-2zM116 14h2v1h-2zM51 16h2v1h-2zM118 16h2v1h-2z'],
];
const SHEEP = [
  [
    ['#e58a67', '#e58a67', 'M64 1h5v1h-5zM63 2h6v1h-6zM63 3h6v1h-6zM63 4h7v1h-7z'],
    ['#54433b', '#2b211d', 'M70 1h1v1h-1zM69 2h3v1h-3zM69 3h1v1h-1zM71 3h2v1h-2zM70 4h3v1h-3zM64 6h1v1h-1zM69 6h1v1h-1z'],
    ['#f7f3ea', '#f7f3ea', 'M70 3h1v1h-1z'],
    ['#a85c40', '#a85c40', 'M64 5h6v1h-6z'],
  ],
  [
    ['#54433b', '#2b211d', 'M88 1h1v1h-1zM87 2h3v1h-3zM87 3h1v1h-1zM89 3h2v1h-2zM88 4h3v1h-3zM82 6h1v1h-1zM87 6h1v1h-1z'],
    ['#d3e3e6', '#d3e3e6', 'M82 1h5v1h-5zM81 2h6v1h-6zM81 3h6v1h-6zM81 4h7v1h-7z'],
    ['#f7f3ea', '#f7f3ea', 'M88 3h1v1h-1z'],
    ['#94a9ad', '#94a9ad', 'M82 5h6v1h-6z'],
  ],
  [
    ['#54433b', '#2b211d', 'M106 1h1v1h-1zM105 2h3v1h-3zM105 3h1v1h-1zM107 3h2v1h-2zM106 4h3v1h-3zM100 6h1v1h-1zM105 6h1v1h-1z'],
    ['#7db4ef', '#7db4ef', 'M100 1h5v1h-5zM99 2h6v1h-6zM99 3h6v1h-6zM99 4h7v1h-7z'],
    ['#f7f3ea', '#f7f3ea', 'M106 3h1v1h-1z'],
    ['#4c7fb5', '#4c7fb5', 'M100 5h6v1h-6z'],
  ],
];

const AGENTS = ['#e58a67', '#d3e3e6', '#7db4ef'];
const PALETTE = {
  dark: {
    shell: '#30434a', edge: '#50666c', foot: '#23333b', screen: '#101f25', header: '#12252a',
    outline: '#080e11', panel: '#172a2e', border: '#355055', tile: '#264044',
    ink: '#a7c5c3', faint: '#587679', track: '#3b5759', mint: '#9ddccb',
    green: '#b1df9b', selected: '#335650', terminal: '#0b161c', termBar: '#1c3238',
    blue: '#8fbddd', purple: '#ccbbe9', peach: '#eab398', key: '#496369', head: '#54433b',
  },
  light: {
    shell: '#6c858b', edge: '#b1c4c7', foot: '#546b73', screen: '#e7efeb', header: '#f2f7f3',
    outline: '#253137', panel: '#dce9e4', border: '#a5bbb5', tile: '#f7faf6',
    ink: '#365850', faint: '#688a81', track: '#bacdc6', mint: '#306e62',
    green: '#276544', selected: '#b4dacd', terminal: '#f1f6f4', termBar: '#cfdfd9',
    blue: '#335d8a', purple: '#72538e', peach: '#a85e46', key: '#496369', head: '#2b211d',
  },
};

const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const group = (attributes, art) => `<g ${attributes}>${art}</g>`;
const at = (x, y, art) => group(`transform="translate(${x} ${y})"`, art);
const animated = (name, art) => group(`class="desk-${name}"`, art);
const box = (x, y, w, h, fill, border, edge = 2) =>
  rect(x, y, w, h, border) + rect(x + edge, y + edge, w - edge * 2, h - edge * 2, fill);
const line = (x, y, w, fill) => rect(x, y, w, 4, fill);

const TIMING = `
.desk-card,.desk-tick,.desk-term-second,.desk-term-third,.desk-cursor,
.desk-bar-fill,.desk-bar-full,.desk-tap,.desk-screen-light,.desk-jump,.desk-blink{
  animation-duration:16s;animation-timing-function:step-end;animation-iteration-count:infinite
}
.desk-card{animation-name:desk-card-travel}
.desk-tick,.desk-bar-full,.desk-screen-light,.desk-blink{opacity:0}
.desk-tick{animation-name:desk-complete}
.desk-term-second,.desk-term-third{transform-box:fill-box;transform-origin:left center}
.desk-term-second{animation-name:desk-term-second}
.desk-term-third{animation-name:desk-term-third}
.desk-cursor{animation-name:desk-terminal-cursor}
@media(prefers-reduced-motion:reduce){.desk-cursor{transform:translateX(72px)}}
.desk-bar-fill.desk-bar-0{animation-name:desk-fill-0}
.desk-bar-fill.desk-bar-1{animation-name:desk-fill-1}
.desk-bar-fill.desk-bar-2{animation-name:desk-fill-2}
.desk-bar-full.desk-bar-0{animation-name:desk-grow-0}
.desk-bar-full.desk-bar-1{animation-name:desk-grow-1}
.desk-bar-full.desk-bar-2{animation-name:desk-grow-2}
.desk-tap.desk-orange{animation-name:desk-tap-orange}
.desk-tap.desk-white{animation-name:desk-tap-white}
.desk-screen-light.desk-orange{animation-name:desk-screen-orange}
.desk-screen-light.desk-white{animation-name:desk-screen-white}
.desk-jump.desk-orange{animation-name:desk-hop-orange}
.desk-jump.desk-white{animation-name:desk-hop-white}
.desk-jump.desk-blue{animation-name:desk-hop-blue}
.desk-blink.desk-orange{animation-name:desk-blink-orange}
.desk-blink.desk-white{animation-name:desk-blink-white}
.desk-blink.desk-blue{animation-name:desk-blink-blue}
.desk-steam{opacity:.72;animation:desk-steam 4s step-end infinite}
.desk-steam-fine{opacity:.45;animation-delay:-2s}
@keyframes desk-card-travel{
  0%{opacity:1;transform:translateX(0)}
  25%{transform:translateX(0);animation-timing-function:steps(18,end)}
  31.25%{transform:translateX(72px)}
  56.25%{transform:translateX(72px);animation-timing-function:steps(18,end)}
  62.5%{opacity:1;transform:translateX(144px)}
  93.75%{opacity:0;transform:translateX(144px)}
  100%{opacity:0;transform:translateX(0)}
}
@keyframes desk-complete{0%,93.75%,100%{opacity:0}65%{opacity:1}}
@keyframes desk-term-second{
  0%{transform:scaleX(0)}
  11%{transform:scaleX(0);animation-timing-function:steps(16,end)}
  28%,100%{transform:scaleX(1)}
}
@keyframes desk-term-third{
  0%{transform:scaleX(0)}
  38%{transform:scaleX(0);animation-timing-function:steps(12,end)}
  51%,100%{transform:scaleX(1)}
}
@keyframes desk-terminal-cursor{
  0%,6%{opacity:1;transform:translateY(-12px)}
  4%,9%{opacity:0;transform:translateY(-12px)}
  11%{opacity:1;transform:translateY(-12px);animation-timing-function:steps(16,end)}
  28%{opacity:1;transform:translate(112px,-12px)}
  31%{opacity:0;transform:translate(112px,-12px)}
  35%{opacity:1;transform:translate(0,0)}
  38%{opacity:1;transform:translate(0,0);animation-timing-function:steps(12,end)}
  51%,63%,73%,83%,93%,100%{opacity:1;transform:translateX(72px)}
  58%,68%,78%,88%,98%{opacity:0;transform:translateX(72px)}
}
@keyframes desk-fill-0{0%,100%{opacity:1}25%{opacity:0}}
@keyframes desk-fill-1{0%,100%{opacity:1}48%{opacity:0}}
@keyframes desk-fill-2{0%,100%{opacity:1}68%{opacity:0}}
@keyframes desk-grow-0{0%,100%{opacity:0}25%{opacity:1}}
@keyframes desk-grow-1{0%,100%{opacity:0}48%{opacity:1}}
@keyframes desk-grow-2{0%,100%{opacity:0}68%{opacity:1}}
@keyframes desk-tap-orange{
  0%,17%,21%,40%,44%,76%,80%,100%{transform:translateY(0)}
  15%,19%,38%,42%,74%,78%{transform:translateY(-2px)}
}
@keyframes desk-tap-white{
  0%,30%,34%,57%,61%,89%,93%,100%{transform:translateY(0)}
  28%,32%,55%,59%,87%,91%{transform:translateY(-2px)}
}
@keyframes desk-screen-orange{
  0%,17%,21%,40%,44%,76%,80%,100%{opacity:0}
  15%,19%,38%,42%,74%,78%{opacity:.8}
}
@keyframes desk-screen-white{
  0%,30%,34%,57%,61%,89%,93%,100%{opacity:0}
  28%,32%,55%,59%,87%,91%{opacity:.8}
}
@keyframes desk-hop-orange{
  0%,15%,20%,100%{transform:translateY(0)}
  16%,19%{transform:translateY(-1px)}
  17%{transform:translateY(-2px)}
}
@keyframes desk-hop-white{
  0%,46%,51%,100%{transform:translateY(0)}
  47%,50%{transform:translateY(-1px)}
  48%{transform:translateY(-2px)}
}
@keyframes desk-hop-blue{
  0%,71%,76%,100%{transform:translateY(0)}
  72%,75%{transform:translateY(-1px)}
  73%{transform:translateY(-2px)}
}
@keyframes desk-blink-orange{0%,32%,85%,100%{opacity:0}31%,84%{opacity:1}}
@keyframes desk-blink-white{0%,9%,68%,100%{opacity:0}8%,67%{opacity:1}}
@keyframes desk-blink-blue{0%,40%,92%,100%{opacity:0}39%,91%{opacity:1}}
@keyframes desk-steam{
  0%{opacity:.68;transform:translate(0,0)}
  28%{opacity:.54;transform:translate(0,-1px)}
  58%{opacity:.32;transform:translate(1px,-2px)}
  88%,100%{opacity:0;transform:translate(1px,-2px)}
}
`;

const NAVIGATION = [
  ['...x...', '..xxx..', '.xx.xx.', 'xx...xx', '.x...x.', '.x.x.x.', '.xxx.x.'],
  ['xxxxxxx', 'x.x.x.x', 'x.x.x.x', 'x.x.x.x', 'x.x.x.x', 'x.....x', 'xxxxxxx'],
  ['.x.....', '..x....', '...x...', '....x..', '...x...', '..x....', '.x.....'],
  ['..xxx..', '.x...x.', 'x.....x', 'x...x.x', 'x..x..x', 'x.xxx.x', 'xx...xx'],
  ['xxx....', 'x.x.xxx', 'xxx.x.x', 'x.xxx.x', 'xxx.xxx', 'x.x.x.x', 'xxxxxxx'],
];

function navigation(t) {
  let art = box(20, 96, 36, 148, t.panel, t.border);
  for (const [i, rows] of NAVIGATION.entries()) {
    const y = 103 + i * 28;
    if (i === 1) {
      art += rect(24, y - 3, 28, 28, t.selected) + rect(22, y - 3, 4, 28, t.mint);
    }
    art += sprite(rows, { x: i === 1 ? t.mint : t.ink }, 28, y, 3);
  }
  return art;
}

function task(t, x, y, color, moving = false) {
  const border = moving ? t.mint : t.border;
  let art = box(x, y, 56, 20, t.tile, border);
  art += box(x + 4, y + 4, 12, 12, color, t.key);
  art += line(x + 20, y + 8, moving ? 18 : 30, t.ink);
  if (moving) art += animated('tick', at(x + 38, y + 4,
    path('M0 4H4V8H8V4H12V0H16V6H12V10H8V14H4V10H0Z', t.green)));
  return art;
}

function taskBoard(t) {
  const columns = [
    [t.blue, 'M0 10H2V8H4V6H6V4H8V2H10V0H12V2H14V4H12V6H10V8H8V10H6V12H4V14H0Z'],
    [t.mint, 'M2 0H10V2H12V10H10V12H2V10H0V2H2Z M2 2V10H10V2Z M10 10H12V12H14V14H12V12H10Z'],
    [t.green, 'M0 6H2V8H4V10H6V8H8V6H10V4H12V2H14V6H12V8H10V10H8V12H6V14H4V12H2V10H0Z'],
  ];
  let art = '';
  for (const [i, [color, icon]] of columns.entries()) {
    const x = 64 + 72 * i;
    art += box(x, 96, 64, 76, t.panel, t.border);
    art += line(x + 8, 104, 24, color) + at(x + 42, 99, path(icon, color));
    art += task(t, x + 4, 116, AGENTS[i]);
  }
  return art + at(68, 140, animated('card', task(t, 0, 0, AGENTS[0], true)));
}

function terminal(t) {
  let art = box(64, 184, 208, 60, t.terminal, t.border);
  art += rect(66, 186, 204, 14, t.termBar);
  art += rect(72, 190, 8, 6, AGENTS[1]) + line(86, 192, 20, t.faint);
  art += rect(258, 190, 6, 6, t.border);
  art += at(76, 207, path('M0 0H3V3H6V6H9V9H6V12H3V15H0V12H3V9H6V6H3V3H0Z', t.mint));
  art += line(96, 212, 36, t.mint) + line(136, 212, 80, t.blue);
  art += animated('term-second', line(96, 224, 60, t.faint) + line(160, 224, 44, t.purple));
  art += animated('term-third', line(96, 236, 32, t.peach) + line(132, 236, 32, t.ink));
  art += at(96, 234, animated('cursor', rect(0, 0, 6, 7, t.mint)));
  return art;
}

function usage(t) {
  let art = box(284, 96, 96, 60, t.panel, t.border);
  for (const [index, width] of [40, 52, 28].entries()) {
    const y = 106 + 16 * index;
    const color = AGENTS[index];
    art += box(292, y, 8, 8, color, t.key, 1) + rect(308, y, 64, 8, t.track);
    art += group(`class="desk-bar-fill desk-bar-${index}"`, box(308, y, width, 8, color, t.key, 1));
    art += group(`class="desk-bar-full desk-bar-${index}"`, box(308, y, width + 4, 8, color, t.key, 1));
  }
  return art;
}

function officeWindow(t, dark) {
  const wall = dark ? '#2b3e4b' : '#e6d8b9';
  const floor = dark ? '#65503f' : '#c38f67';
  const sky = dark ? '#202747' : '#84b5d6';
  let art = box(284, 168, 96, 76, wall, t.border, 4);
  art += box(298, 174, 68, 20, sky, t.outline);
  art += rect(302, 178, 60, 4, dark ? '#252d50' : '#abd7e8');
  art += rect(306, 182, 10, 8, '#485d76') + rect(320, 186, 10, 4, '#526c85');
  art += rect(336, 182, 10, 8, '#475c74') + rect(350, 186, 8, 4, '#526c85');
  art += rect(310, 184, 4, 2, '#f5d390') + rect(338, 186, 4, 2, '#f5d390');
  art += rect(288, 206, 88, 34, floor);
  art += rect(288, 234, 88, 2, dark ? '#4e3d34' : '#ac7957');
  return art;
}

function workstation(t, x, sheep, home, name) {
  let art = box(x, 209, 40, 10, '#ae7e58', t.outline);
  art += rect(x + 2, 219, 4, 13, t.outline) + rect(x + 34, 219, 4, 13, t.outline);
  art += box(x + 17, 195, 20, 14, '#305257', t.outline);
  art += rect(x + 21, 199, 12, 2, '#9ddccb') + rect(x + 21, 203, 6, 2, '#618981');
  art += animated(`screen-light desk-${name}`, rect(x + 21, 203, 12, 2, '#bcf1e9'));
  art += rect(x + 22, 212, 14, 3, '#9bb3b1');
  art += group(`transform="translate(${x} 215) scale(4) translate(${-home} -1)"`, sheep);
  art += at(x + 24, 216, animated(`tap desk-${name}`,
    rect(0, 0, 6, 2, t.head) + rect(2, 0, 4, 2, name === 'orange' ? AGENTS[0] : AGENTS[1])));
  return art;
}

function monitorCasing(t) {
  return path('M8 0H392V4H396V8H400V264H396V268H392V272H8V268H4V264H0V8H4V4H8Z', t.outline)
    + path('M8 4H392V8H396V264H392V268H8V264H4V8H8Z', t.shell)
    + rect(12, 6, 376, 2, t.edge) + rect(8, 10, 384, 248, t.outline)
    + rect(10, 12, 380, 244, t.screen) + rect(10, 12, 380, 68, t.header)
    + rect(12, 260, 376, 6, t.foot) + rect(374, 262, 8, 2, t.mint);
}

const logoPaths = (shapes, dark) =>
  shapes.map(([night, day, d]) => path(d, dark ? night : day)).join('');

function monitor(theme) {
  const t = PALETTE[theme];
  const dark = theme === 'dark';
  const sheep = SHEEP.map(shapes => logoPaths(shapes, dark));
  let logo = logoPaths(WORDMARK, dark);
  for (const [i, name] of ['orange', 'white', 'blue'].entries()) {
    logo += animated(`jump desk-${name}`, sheep[i]
      + animated(`blink desk-${name}`, rect(70 + 18 * i, 3, 1, 1, t.head)));
  }
  const art = monitorCasing(t) + group('transform="translate(18.5 22) scale(3)"', logo)
    + rect(20, 84, 360, 2, t.border)
    + navigation(t) + taskBoard(t) + terminal(t) + usage(t)
    + officeWindow(t, dark)
    + workstation(t, 292, sheep[0], 63, 'orange')
    + workstation(t, 334, sheep[1], 81, 'white');
  return at(3, 2, group('transform="scale(.25)"', art));
}

function stand(t, dark) {
  const metal = dark ? '#466172' : '#718a91';
  const edge = dark ? '#748e9b' : '#acbfc0';
  return box(47, 69, 12, 9, metal, t.out, 1) + rect(48, 70, 2, 6, edge)
    + rect(36, 80, 34, 1, t.woodDark)
    + path('M38 76H68V77H70V81H36V77H38Z', t.out)
    + rect(38, 77, 30, 2, metal) + rect(38, 77, 27, 1, edge);
}

function keyboard(t, dark) {
  const caps = dark ? '#9caec5' : '#e0e5e7';
  const special = dark ? '#66869e' : '#9ab6c0';
  let art = path('M26 82H80V83H81V85H82V90H24V85H25V83H26Z', t.out);
  art += path('M27 83H79V84H80V86H81V89H25V86H26V84H27Z', '#46536a');
  for (let i = 0; i < 17; i++) {
    art += rect(28 + 3 * i, 84, 2, 1, i === 0 || i === 16 ? special : caps);
  }
  for (const [x, width] of [[27, 4], [32, 3], [36, 3], [40, 24], [65, 3], [69, 3], [73, 6]]) {
    art += rect(x, 86, width, 2, width < 5 ? special : caps);
  }
  return art;
}

function coffee(t, dark) {
  const steam = dark ? '#dfe6f5' : '#6c645d';
  const shadow = path('M89 88H101V89H103V90H87V89H89Z', t.woodDark);
  const handle = path('M97 84H101V85H102V88H101V89H97Z M98 85V88H100V85Z', t.out);
  const cup = path('M90 82H97V83H98V88H97V89H96V90H91V89H90V88H89V83H90Z', t.out)
    + path('M90 84H97V88H96V89H91V88H90Z', '#d97562')
    + rect(90, 83, 7, 1, '#f6c49b') + rect(91, 88, 5, 1, '#aa5549');
  return shadow + handle + cup
    + at(91, 79, animated('steam', rect(0, 0, 1, 2, steam) + rect(1, -2, 1, 2, steam)))
    + at(95, 76, animated('steam desk-steam-fine', rect(0, 0, 1, 2, steam) + rect(1, -2, 1, 2, steam)));
}

export function renderPaddock(theme, background, border) {
  const t = THEMES[theme];
  const dark = theme === 'dark';
  return svg({
    width: 424,
    height: 400,
    title: 'Agent Paddock',
    desc: 'Pixel-art monitor with a task board, coding terminal, agent activity bars and two sheep at work. A keyboard and red coffee mug sit on the desk.',
    style: TIMING,
    body: group('transform="scale(4)"',
      background + stand(t, dark) + monitor(theme) + keyboard(t, dark)
      + coffee(t, dark) + border),
  });
}
