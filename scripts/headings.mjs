import { THEMES, sprite, svg, text, textWidth } from './lib/pixel.mjs';

const WIDTH = 846;
const CELL = 4;
const LABEL_X = 104;
const MARK_X = 764;
const TITLE = 'Currently working on';
const HEIGHT = 84;

const ARM = [
  '.....kkkk.....',
  '....kmhmkkkk..',
  '...kmkkmmhmkk.',
  '..kmk...kkmck.',
  '..khk....kcck.',
  '..kmk.......ak',
  '..kmk......ggk',
  '..khk.....ggk.',
  '..kmk......k..',
  '.kkmkkkkkk....',
  'kmhmmmmmkk....',
  'kkkkkkkkkk....',
];

const rect = (x, y, width, height, fill) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;

function wall(height, dark, theme) {
  const base = dark ? '#202940' : '#f0dbba';
  const stripe = dark ? '#1c2336' : '#ead2ad';
  let art = rect(0, 0, WIDTH, height, theme.out) + rect(4, 4, WIDTH - 8, height - 8, base);
  for (let x = 16; x < WIDTH - 4; x += 64) {
    art += rect(x, 4, Math.min(32, WIDTH - 4 - x), height - 8, stripe);
  }
  return art;
}

function equipment(dark, theme) {
  const arm = sprite(ARM, {
    k: theme.out, m: dark ? '#7793ac' : '#546d85', h: '#b4d2df',
    c: theme.accent, g: '#e7ad41', a: '#ffe29a',
  }, 32, 16, CELL);
  const leds = ['#6acbaf', '#e4b46a', '#76cee3'].map((fill, i) => {
    const x = MARK_X + 8 + i * 16;
    const bezel = rect(x - 4, 32, 16, 16, dark ? '#253449' : '#d7e2e2');
    const lens = rect(x, 36, 8, 8, fill);
    return bezel + `<g class="heading-led" style="animation-delay:${i * -1.7}s">${lens}</g>`;
  }).join('');
  return { icon: arm, end: leds };
}

const STYLE = `
.heading-led{animation:heading-led 7s step-end infinite}
@keyframes heading-led{0%,100%{opacity:1}75%{opacity:.55}84%{opacity:1}}
`;

function heading(themeName) {
  const dark = themeName === 'dark';
  const theme = THEMES[themeName];
  const { icon, end } = equipment(dark, theme);
  const titleInk = dark ? '#fff5df' : theme.text;
  const gap = 16;
  const label = `<g id="heading-label">${text(TITLE, LABEL_X, 24, { cell: CELL, fill: titleInk })}</g>`;
  const halo = dark
    ? `<defs><filter id="heading-halo" x="-5%" y="-35%" width="110%" height="170%"><feFlood flood-color="${theme.accent}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="2"/></filter></defs><use href="#heading-label" filter="url(#heading-halo)" opacity=".4"/>`
    : '';
  const textSpan = textWidth(TITLE, { cell: CELL });
  const accentWidth = LABEL_X - gap + textSpan;
  const face = rect(gap, 12, WIDTH - gap * 2, HEIGHT - 24, dark ? '#36576b' : '#667985')
    + rect(gap + CELL, 16, WIDTH - (gap + CELL) * 2, HEIGHT - 32, dark ? '#101326' : '#fffaf0')
    + rect(gap, HEIGHT - 16, accentWidth, CELL, theme.accent);

  return svg({
    width: WIDTH, height: HEIGHT, title: TITLE, desc: 'A robot arm holds a golden leaf.', style: STYLE,
    body: wall(HEIGHT, dark, theme) + face + icon + halo + label + end,
  });
}

export function renderHeadings() {
  return Object.fromEntries(Object.keys(THEMES).map(theme => [`heading-work-${theme}.svg`, heading(theme)]));
}
