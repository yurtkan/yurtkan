export const THEMES = {
  dark: {
    bg: '#0d1117', panel: '#14182a', out: '#07070c', wall: '#232c46',
    text: '#f4f6ff', muted: '#afb9d2', accent: '#22d3ee', warm: '#ffd27a',
    wood: '#8a5a3a', woodDark: '#5e3b28', green: '#7ed698', red: '#f29785',
    blue: '#8fd8ff', purple: '#b6a5f5',
  },
  light: {
    bg: '#ffffff', panel: '#fffaf0', out: '#2a2130', wall: '#f3dfc0',
    text: '#231a2c', muted: '#65566b', accent: '#0b6f85', warm: '#8a3b12',
    wood: '#b87a4a', woodDark: '#8a5637', green: '#22724b', red: '#9e3936',
    blue: '#285f94', purple: '#6545a5',
  },
};

const XML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };

export function esc(value) {
  return String(value)
    .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '')
    .replace(/[&<>"']/g, char => XML_ENTITIES[char]);
}

// Each hex pair encodes one row, with the leftmost pixel in bit 4.
const BITMAP = {
  '!': '04040404040004', '"': '0a0a0a00000000', '#': '0a0a1f0a1f0a0a',
  '$': '040f141e051e04', '%': '191a0408100b13', '&': '0c12140815120d',
  "'": '04040800000000', '(': '02040808080402', ')': '08040202020408',
  '*': '00150e1f0e1500', '+': '0004041f040400', ',': '0000000000040408',
  '-': '0000001f000000', '.': '00000000000004', '/': '01010204081010',
  '0': '0e11131519110e', '1': '040c040404040e', '2': '0e11010204081f',
  '3': '1e01010601111e', '4': '02060a121f0202', '5': '1f101e0101110e',
  '6': '0608101e11110e', '7': '1f010204080808', '8': '0e11110e11110e',
  '9': '0e11110f01020c', ':': '00040000040000', ';': '0004000000040408',
  '<': '02040810080402', '=': '00001f001f0000', '>': '08040201020408',
  '?': '0e110102040004', '@': '0e11171716100f',
  A: '0e1111111f1111', B: '1e11111e11111e', C: '0f10101010100f',
  D: '1e11111111111e', E: '1f10101e10101f', F: '1f10101e101010',
  G: '0f10101311110f', H: '1111111f111111', I: '0e04040404040e',
  J: '0702020212120c', K: '11121418141211', L: '1010101010101f',
  M: '111b1515111111', N: '11191915131311', O: '0e11111111110e',
  P: '1e11111e101010', Q: '0e11111115120d', R: '1e11111e141211',
  S: '0f10100e01011e', T: '1f040404040404', U: '1111111111110e',
  V: '111111110a0a04', W: '11111115151b11', X: '11110a040a1111',
  Y: '11110a04040404', Z: '1f01020408101f',
  '[': '0e08080808080e', '\\': '10100804020101', ']': '0e02020202020e',
  '^': '040a1100000000', '_': '0000000000001f', '`': '08040000000000',
  a: '00000e010f110f', b: '10101e1111111e', c: '00000f1010100f',
  d: '01010f1111110f', e: '00000e111f100f', f: '0609040e040404',
  g: '00000f1111110f010e', h: '10101e11111111', i: '04000c0404040e',
  j: '02000602020202120c', k: '10101214181412', l: '0c04040404040e',
  m: '00001a15151515', n: '00001e11111111', o: '00000e1111110e',
  p: '00001e1111111e1010', q: '00000f1111110f0101', r: '00001619101010',
  s: '00000f100e011e', t: '08081e08080906', u: '0000111111110f',
  v: '00001111110a04', w: '0000111115150a', x: '0000110a040a11',
  y: '0000111111110f010e', z: '00001f0204081f',
  '{': '06080810080806', '|': '04040404040404', '}': '0c02020102020c',
  '~': '00000916000000',
  Ç: '0f10101010100f0408', ç: '00000f1010100f0408',
  Ğ: '0a040f1013170f', ğ: '0a040f1111110f010e',
  İ: '04000e0404040e', ı: '00000c0404040e',
  Ö: '0a000e1111110e', ö: '0a00000e11110e',
  Ş: '0f10100e01011e0408', ş: '00000f100e011e0408',
  Ü: '0a00111111110e', ü: '0a00001111110f',
};

const FONT = new Map(Object.entries(BITMAP).map(([char, hex]) => {
  const rows = hex.match(/../g).map(pair => parseInt(pair, 16).toString(2).padStart(5, '0'));
  const columns = [0, 1, 2, 3, 4].filter(col => rows.some(row => row[col] === '1'));
  const first = columns[0];
  const end = columns.at(-1) + 1;
  return [char, { width: end - first, rows: rows.map(row => row.slice(first, end)) }];
}));
FONT.set(' ', { width: 3, rows: [] });
const glyph = char => FONT.get(char) ?? FONT.get('?');
const characters = str => Array.from(String(str).normalize('NFC'));

export function textWidth(str, { cell = 2 } = {}) {
  const width = characters(str).reduce((total, char) => total + glyph(char).width + 1, 0);
  return Math.max(0, width - 1) * cell;
}

export function text(str, x, y, { cell = 2, fill } = {}) {
  let path = '';
  for (const char of characters(str)) {
    const { rows, width } = glyph(char);
    rows.forEach((row, index) => {
      for (const run of row.matchAll(/1+/g)) {
        const w = run[0].length * cell;
        path += `M${x + run.index * cell} ${y + index * cell}h${w}v${cell}h-${w}Z`;
      }
    });
    x += (width + 1) * cell;
  }
  return `<path fill="${esc(fill ?? 'currentColor')}" d="${path}"/>`;
}

export function truncate(str, maxPx, { cell = 2 } = {}) {
  const input = String(str).normalize('NFC');
  if (textWidth(input, { cell }) <= maxPx) return input;
  const suffix = '...';
  let remaining = maxPx - textWidth(suffix, { cell });
  if (remaining < 0) return '';
  let prefix = '';
  for (const char of input) {
    remaining -= (glyph(char).width + 1) * cell;
    if (remaining < 0) break;
    prefix += char;
  }
  return prefix.trimEnd() + suffix;
}

export function sprite(rows, palette, x = 0, y = 0, cell = 4) {
  let art = '';
  for (const [index, row] of rows.entries()) {
    const cells = Array.from(row);
    for (let start = 0; start < cells.length;) {
      const key = cells[start];
      let end = start + 1;
      while (cells[end] === key) end++;
      if (key !== '.') {
        if (!Object.hasOwn(palette, key)) throw new Error(`Unknown sprite color: ${key}`);
        art += `<rect x="${x + start * cell}" y="${y + index * cell}" width="${(end - start) * cell}" height="${cell}" fill="${esc(palette[key])}"/>`;
      }
      start = end;
    }
  }
  return art;
}

export function svg({ width, height, title, desc, style = '', body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" shape-rendering="crispEdges">
<title>${esc(title)}</title>
<desc>${esc(desc)}</desc>
<style>${esc(style)}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${body}
</svg>
`;
}
