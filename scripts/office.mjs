import { sprite, svg, text, textWidth, THEMES as BASE_THEMES } from './lib/pixel.mjs';

const W = 846, H = 552, C = 4, LOOP = 12, LOWER_SHIFT = 12;

const OFFICE_THEMES = {
  dark: {
    ...BASE_THEMES.dark, wallB: '#1e263d', trim: '#10142a', floor: '#4a3229', brick: '#553a2e', brickHi: '#60422f', mortar: '#33221d',
    sky: ['#0b1030', '#101842', '#182254', '#232e66'], city: '#0a0d22', city2: '#141a3a', lit: '#ffd56a', lit2: '#8fd8ff', frame: '#6b4a36',
    neonBg: '#101326', neonText: '#fff5df', neonCy: '#22d3ee',
    woodHi: '#ab7448', woodLo: '#5e3b28', metal: '#59617a', metalHi: '#8b94ad', screen: '#0c1a22', board: '#d9dbe2', paper: '#f3efe2',
    ink: '#3a4256', leaf: '#3f8f55', leafHi: '#62b872', pot: '#b8613f', lamp: '#ffd27a', glow: 0.42, bubble: '#fff1d7', rug: '#254052', rugEdge: '#44677a', sillInk: '#b98256', shadow: '#00000066',
  },
  light: {
    ...BASE_THEMES.light, wallB: '#ead2ae', trim: '#b98a63', floor: '#c4825a', brick: '#d0936a', brickHi: '#dba276', mortar: '#a76b4a',
    sky: ['#5fb4ee', '#7cc5f4', '#9bd5f8', '#c2e8fc'], city: '#6f8fb5', city2: '#94b0d0', lit: '#e8f6ff', lit2: '#ffffff', frame: '#8a5a3a',
    neonBg: '#ffffff', neonText: '#1d1a2b', neonCy: '#0b6f85',
    woodHi: '#dc9d66', woodLo: '#8a5637', metal: '#8790a6', metalHi: '#c6ccda', screen: '#12232e', board: '#ffffff', paper: '#fffdf4',
    ink: '#4a536b', leaf: '#3f9a58', leafHi: '#72c47c', pot: '#c96a45', lamp: '#f0b94d', glow: 0, bubble: '#fffdf3', rug: '#789e9d', rugEdge: '#b8c6a8', sillInk: '#ca8d5d', shadow: '#5a2d1533',
  },
};

const r = (x, y, w, h, f, extra = '') => `<rect x="${x * C}" y="${y * C}" width="${w * C}" height="${h * C}" fill="${f}"${extra}/>`;
// Outlined box in cell units.
const box = (T, x, y, w, h, f) => r(x, y, w, h, T.out) + r(x + 1, y + 1, w - 2, h - 2, f);
const g = (cls, body, attr = '') => `<g${cls ? ` class="${cls}"` : ''}${attr}>${body}</g>`;
const at = (x, y, body) => g('', body, ` transform="translate(${x * C} ${y * C})"`);

// A dot is transparent; the other cells index the sprite palette.
export const CLAUDE = [
  '.....kkkkkkkkkkkkkkk.....',
  '....khhhhhhhhhhhhhhhk....',
  '...khooooooooooooooohk...',
  '...khooooooooooooooohk...',
  'kk.khooooooooooooooohk.kk',
  'kokkhooooooooooooooohkkok',
  'khoooooooooooooooooooohok',
  'khoooooooooooooooooooohok',
  '.kdooooooooooooooooooodk.',
  '..kkdooooooooooooooodkk..',
  '...kdddddddddddddddddk...',
  '....kkkkkkkkkkkkkkkkk....',
  '....kdk..kdk.kdk..kdk....',
  '....kdk..kdk.kdk..kdk....',
  '....kok..kok.kok..kok....',
  '....kkk..kkk.kkk..kkk....',
];
export const CODEX = [
  '........kkkkkk........',
  '.......kwwwwbwk.......',
  '...kkkkwwwwbbbwkkkk...',
  '..kwwwwwwwwbbbbwwbwk..',
  '.kwwwwwwwwwwwwwwwbbwk.',
  '.kwbbbwwwwwwwwwwbdbwk.',
  '..kwwwwkkkkkkkkwwbwk..',
  '..kwwwksssssssskwwwk..',
  '.kwwwksssssssssskwwwk.',
  'kwwwksssssssssssskwwwk',
  'kwwwksssssssssssskwwwk',
  'kwwwksssssssssssskbbwk',
  '.kwwwksssssssssskbbwk.',
  '..kwwwkkkkkkkkkkbbwk..',
  '.kwwwbbbbwwbbbbbbbwk..',
  '.kwbbbwwwwwbbbbbbbwk..',
  '..kbbwwwwwbbbbddbwk...',
  '...kkkkbbbbbddkkkk....',
  '.......kdddddk........',
  '........kkkkk.........',
];
export const GEMINI = [
  '..........kk..........',
  '.........kaak.........',
  '.........kaak.........',
  '........kaaabk........',
  '........kaabbk........',
  '.......kaabbbck.......',
  '.....kkaabbbbcckk.....',
  '...kkaabbbbbcccccakk..',
  '.kkaabbbbbbbcccccaaakk',
  'kkaaabbbkbbbkccccaaakk',
  '.kkabbbbkbbbkcccccakk.',
  '...kkbbbbbbccccddkk...',
  '.....kkbbbccdddkk.....',
  '.......kccddddk.......',
  '........kcdddk........',
  '........kcdddk........',
  '.........kddk.........',
  '.........kddk.........',
  '..........kk..........',
];
export const COPILOT = [
  '.......kkk.........',
  '.......kpk.........',
  '......kkkkkk.......',
  '....kkhhhhhkkk.....',
  '...khhhhhhhmmmk....',
  '..khhhkkkmmmmmmk...',
  '..khkkssskkkmmmk...',
  '.khksssssssskmddk..',
  'kkhkssessesskmddkk.',
  'kphkssessesskmdmpk.',
  'kphksssssssskmddpk.',
  '.kkhkkkkkkkkmddkk..',
  '..kkhmmmmmmddkk....',
  '....kkkkkkkkkk.....',
  '...kmmehheddmk.....',
  '..kmmmeeeeeddmk....',
  '..kdkmmeeddkdmk....',
  '..kkkddddddkkkk....',
  '....kmkkkmmk.......',
  '....kmk.kmmk.......',
  '...kkkk.kkkkk......',
];
export function agentPalette(name, themeName) {
  const theme = OFFICE_THEMES[themeName];
  const palettes = {
    claude: { o: '#da7758', h: '#ffad86', d: '#a64d3e' },
    codex: { w: '#f1f9fa', b: '#c1deef', d: '#8fb4d4', s: theme.screen },
    gemini: { a: '#b4e6ff', b: '#71b7fb', c: '#8592f0', d: '#a37ae9' },
    copilot: { p: '#da9be5', h: '#b4c4ff', m: '#798cdb', s: '#25264a', e: '#b9f5f3', d: '#4c5b9f' },
  };
  return { k: theme.out, ...palettes[name] };
}

const DEVELOPER_HEAD = [
  '.....kkkkkkk.....',
  '...kkhhhjjhhkk...',
  '...khjjjhhhhhk...',
  '..khhhhhhhhhhhk..',
  '..khhhhhthhhhhk..',
  '.kkhhhttthhthhkk.',
  'kmkhhttttttthhkmk',
  'kmktttttttttttkmk',
  'kmktttttttttttkmk',
  'kmktttttttttttkmk',
  '.kktttttttttttkk.',
  '...ktttttttttk...',
  '....ktttttttk....',
  '.....kkkkkkk.....',
];
const DEVELOPER_HOODIE = [
  '.......kkvvvvvkk.......',
  '.....kkuuvvvvvuukk.....',
  '...kkbbuuuuuuuuubbkk...',
  '..kbbbbbbuuuuubbbbbbk..',
  '.kbbbbbbbjbbbjbbbbbbbk.',
  'kubbbbbbbjbbbjbbbbbbbuk',
  ...Array(10).fill('kubbkbbbbbbbbbbbbbkbbuk'),
];
const THUMB = [
  '..kk..',
  '.ktk..',
  '.ktk..',
  '.kttkk',
  'ktttdk',
  'kttddk',
  '.kddk.',
];
const RAISED_SLEEVES = [
  [
    '...........kubk...',
    '..........kubbk...',
    '..........kubbk...',
    '..kkkk...kubbk....',
    'bbbuubkkkkubk.....',
    'bbbbbbbbbbubk.....',
    'bbbbbbbbbbbk......',
    'bbbkkkkkkkk.......',
  ],
  [
    '...........kubk...',
    '..kkkk.....kubk...',
    'bbbuubkk...kbbk...',
    'bbbbbbbbkkkubbk...',
    'bbbbbbbbbbubk.....',
    'bbbkkkkkkkkk......',
  ],
  [
    '..kkkk............',
    'bbbuubkk...kubk...',
    'bbbbbbbbkk.kubk...',
    'bbbbbbbbbbkuubk...',
    'bbbkkbbbbbbbbk....',
    '.....kkkkkkkk.....',
  ],
];
const PARCEL = [
  'kkkkkkkkk',
  'kcccaacck',
  'kcccaacck',
  'kkkkkkkkk',
  'kmmmaammk',
  'kmwmmaamk',
  'kkkkkkkkk',
];
const CAT = [
  '.kk....kk.....',
  '.kok..kok.....',
  '.koookoook....',
  '.koooooook....',
  '.koeoooeok....',
  '.kooowoook....',
  '..kowwwok.....',
  '..koooooookk..',
  '.kooowwooooook',
  '.koowwwwoooook',
  '.kokwwwwkooook',
  '.kwwkkkkwwkkkk',
  '.kkkk..kkkk...',
];
const TAIL_A = ['.kk..', 'kook.', 'kook.', '.kok.', '.kook', 'kkook', 'oook.', 'kkk..'];
const TAIL_B = ['.....', '...kk', '..kok', '..kok', '.kook', 'kkook', 'oook.', 'kkk..'];
const PLANT = [
  '.....kk.....',
  '....kLLk....',
  '.kk.kLgk.kk.',
  'kLLkkggkkLLk',
  'kgLLkggkLLgk',
  '.kggkggkggk.',
  '..kkgggggkk.',
  'kkk.kggk.kk.',
  'kLgkkggkkLgk',
  '.kggggggggk.',
  '..kkkggkkk..',
  '.kkkkkkkkkk.',
  '.kPPPPPPPPk.',
  '.kkkkkkkkkk.',
  '..kPPPPPPk..',
  '..kPPPPPPk..',
  '..kkkkkkkk..',
];
const CHECK = ['......kk', '.....kgk', 'kk..kggk', 'kgkkggk.', 'kggggk..', '.kggk...', '..kk....'];

const MINI = {
  a: ['...','.##','#.#','#.#','.##'], b: ['#..','#..','##.','#.#','##.'],
  c: ['...','.##','#..','#..','.##'], g: ['.##','#.#','.##','..#','##.'],
  h: ['#..','#..','##.','#.#','#.#'], i: ['.#.','...','.#.','.#.','.#.'],
  k: ['#..','#.#','##.','#.#','#.#'], m: ['...','###','###','#.#','#.#'],
  n: ['...','##.','#.#','#.#','#.#'], o: ['...','.#.','#.#','#.#','.#.'],
  r: ['...','##.','#.#','#..','#..'], t: ['.#.','###','.#.','.#.','..#'],
  u: ['...','#.#','#.#','#.#','.##'], y: ['...','#.#','#.#','.##','##.'],
  '.': ['...','...','...','...','.#.'], '/': ['..#','..#','.#.','#..','#..'],
};

function lettering(parts, font, cell, center, y, gap, snap = cell) {
  const glyphs = parts.flatMap(([word, fill]) => [...word].map(char => ({
    rows: font[char], fill, width: font[char]?.[0].length ?? 3,
  })));
  const width = glyphs.reduce((total, glyph) => total + glyph.width + gap, -gap);
  let x = Math.round((center - width * cell / 2) / snap) * snap;
  return glyphs.map(({ rows, fill, width }) => {
    const glyph = rows ? sprite(rows, { '#': fill }, x, y, cell) : '';
    x += (width + gap) * cell;
    return glyph;
  }).join('');
}

const PARTY_HAT = [
  '....kk....',
  '...kwwk...',
  '....kk....',
  '...kook...',
  '...kkok...',
  '..koookk..',
  '..kkoopk..',
  '.kpoooopk.',
  '.kkkkkkkk.',
];
const MACHINE = [
  '.kkkkkkkkk.',
  '.kkmmmmmmk.',
  '.kshhhhsmk.',
  '.ksssssmmk.',
  '.kmmmmssmk.',
  '.kmksskmkk.',
  '.kmkkskmk..',
  '.kmkcckmk..',
  '.kmkkkkmk..',
  '.kmmmmmmk..',
  '.kkkkkkkk..',
];

const BUBBLE = [
  '..kkkkkkkkk..',
  '.kpppppppppk.',
  'kpppppppppppk',
  'kpppppppppppk',
  'kpppppppppppk',
  'kpppppppppppk',
  'kpppppppppppk',
  'kpppppppppppk',
  '.kpppppppppk.',
  '..kkkkkkppk..',
  '........kk...',
];
const PHASE_ICONS = {
  claude: ['.aaaaa.', 'abwbbba', 'abbbbba', 'abbbbba', '.abbba.', '..ccc..', '..ccc..'],
  codex: ['.aa.aa.', '.a...a.', 'aa...aa', '.a...a.', '.a...a.', '.aa.aa.'],
  gemini: ['.aa....', 'abba...', 'abba...', '.aacc..', '....cc.', '.....cc'],
  copilot: ['aaaaaaa', 'abbcbba', 'abbcbba', 'abbcbba', 'addcdda', 'aaaaaaa'],
};

const VISITOR_MODES = ['coffee', 'cats', 'party', 'lights'];

export function renderOffice(themeName, mode = null) {
  if (!Object.hasOwn(OFFICE_THEMES, themeName)) throw new RangeError('Unknown office theme');
  if (mode !== null && !VISITOR_MODES.includes(mode)) throw new RangeError('Unknown office mode');
  const T = OFFICE_THEMES[themeName], night = themeName === 'dark';
  const party = mode === 'party', darkRoom = mode === 'lights';
  const hat = (x, y, color) => party ?
    at(x, y, sprite(PARTY_HAT, { k: T.out, w: '#fff0ad', o: color, p: '#fff5df' })) : '';
  const css = [], anim = (sel, rule) => css.push(`${sel}{${rule}}`), kf = (n, body) => css.push(`@keyframes ${n}{${body}}`);
  const pct = (s) => +(s / LOOP * 100).toFixed(2) + '%';
  // Hold visibility from a to b on the shared cycle.
  const during = (cls, a, b) => {
    kf(cls, `0%{opacity:${a <= 0 ? 1 : 0}}${a > 0 ? `${pct(a)}{opacity:1}` : ''}${b < LOOP ? `${pct(b)}{opacity:0}` : ''}100%{opacity:${b >= LOOP ? 1 : 0}}`);
    anim('.' + cls, `animation:${cls} ${LOOP}s steps(1,end) infinite`);
  };
  // Two-frame sprite.
  kf('fa', '0%{opacity:1}50%{opacity:0}'); kf('fb', '0%{opacity:0}50%{opacity:1}');
  const frames = (id, a, b, dur, delay = 0) => {
    anim(`.${id}a`, `animation:fa ${dur}s steps(1,end) ${delay}s infinite`);
    anim(`.${id}b`, `opacity:0;animation:fb ${dur}s steps(1,end) ${delay}s infinite`);
    return g(id + 'a', a) + g(id + 'b', b);
  };
  const master = (cls, stops, timing = 'steps(1,end)') => {
    kf(cls, stops.map(([second, rule]) => `${pct(second)}{${rule}}`).join(''));
    anim('.' + cls, `animation:${cls} ${LOOP}s ${timing} infinite`);
  };
  const move = (x, y = 0) => `transform:translate(${x * C}px,${y * C}px)`;
  const symbols = [];
  const stamp = (id, art) => {
    symbols.push(`<g id="${id}">${art}</g>`);
    return `<use href="#${id}"/>`;
  };

  let s = '';
  // Walls and floor.
  s += `<rect width="${W}" height="${H}" fill="${T.wall}"/>`;
  for (let x = 0; x < 211; x += 16) s += r(x, 0, 8, 86 - LOWER_SHIFT, T.wallB);
  s += `<rect y="${(87 - LOWER_SHIFT) * C}" width="${W}" height="${H - (87 - LOWER_SHIFT) * C}" fill="url(#brick)"/>`;
  s += `<rect y="${(85 - LOWER_SHIFT) * C}" width="${W}" height="${2 * C}" fill="${T.trim}"/><rect y="${(87 - LOWER_SHIFT) * C}" width="${W}" height="${C}" fill="${T.out}"/>`;

  // Window.
  const wx = 140, wy = 5, ww = 68, wh = 40;
  s += box(T, wx - 2, wy - 2, ww + 4, wh + 4, T.frame);
  let view = '';
  T.sky.forEach((c, i) => { view += r(wx, wy + i * 10, ww, i === 3 ? wh - 30 : 10, c); });
  if (night) {
    view += sprite(['..mmmm..', '.mmmmnn.', 'mmnmmmm.', 'mmmmmmmm', 'mmmmmnmm', '.mmnmmm.', '..mmmm..'], { m: '#fff1bf', n: '#e6d193' })
      .replace(/x="(\d+)" y="(\d+)"/g, (_, x, y) => `x="${+x + (wx + 52) * C}" y="${+y + (wy + 4) * C}"`);
    [[4, 4], [12, 9], [20, 3], [27, 12], [35, 5], [42, 10], [47, 3], [8, 15], [63, 14], [31, 19], [17, 17], [45, 17]].forEach(([x, y], i) => {
      view += r(wx + x, wy + y, 1, 1, '#ffffff', ` class="tw${i % 3}"`);
    });
    kf('tw', '0%,100%{opacity:1}50%{opacity:.2}');
    [2.4, 3, 4].forEach((d, i) => anim('.tw' + i, `animation:tw ${d}s ease-in-out ${-i * .7}s infinite`));
  } else {
    view += box({ out: '#f2a93b' }, wx + 52, wy + 4, 9, 9, '#ffe27a') + r(wx + 55, wy + 2, 3, 1, '#ffe27a') + r(wx + 55, wy + 14, 3, 1, '#ffe27a') + r(wx + 50, wy + 7, 1, 3, '#ffe27a') + r(wx + 62, wy + 7, 1, 3, '#ffe27a');
    const cloud = (x, y) => r(x + 3, y, 6, 2, '#ffffff') + r(x, y + 2, 14, 3, '#ffffff') + r(x + 2, y + 5, 10, 1, '#dff1fc');
    const layer = cloud(wx + 4, wy + 5) + cloud(wx + 30, wy + 13) + cloud(wx + 52, wy + 21);
    view += g('drift', layer + g('', layer, ` transform="translate(${-ww * C} 0)"`));
    kf('drift', `from{transform:translateX(0)}to{transform:translateX(${ww * C}px)}`);
    anim('.drift', `animation:drift 36s steps(${ww}) infinite`);
  }
  const towers = [[0, 9, 15], [9, 7, 9], [16, 10, 20], [26, 8, 12], [34, 9, 17], [43, 7, 10], [50, 10, 22], [60, 8, 13]];
  towers.forEach(([x, w, h], i) => {
    const top = wy + wh - h;
    view += r(wx + x, top, w, h, i % 2 ? T.city2 : T.city);
    if (i % 3 === 0) view += r(wx + x + 3, top - 2, 1, 2, T.city);
    for (let yy = top + 2, row = 0; yy < wy + wh - 2; yy += 3, row++) {
      for (let xx = x + 1, col = 0; xx < x + w - 1; xx += 3, col++) {
        const n = (i * 7 + row * 5 + col * 3) % 11;
        if (night && n < 5) view += r(wx + xx, yy, 1, 1, n === 1 ? T.lit2 : T.lit, n === 0 || n === 4 ? ` class="tw${(i + row) % 3}"` : '');
        if (!night) view += r(wx + xx, yy, 1, 1, T.lit);
      }
    }
  });
  s += `<g clip-path="url(#win)">${view}</g>`;
  s += r(wx + 33, wy, 2, wh, T.frame) + r(wx, wy + 20, ww, 1, T.frame);
  s += box(T, wx - 4, wy + wh - 1, ww + 7, 6, T.woodHi);
  s += lettering([['github.com/yurtkan', T.sillInk]], MINI, 2, 750, 182, 1);

  // Center the sign between the left wall and the window sill.
  const signWords = ['<', 'Get', 'back', 'to', 'Code!', '/>'];
  const wordGaps = [2, 4, 4, 4, 4, 0];
  const letterWidth = word => textWidth(word, { cell: C }) / C;
  const signWidth = signWords.reduce((width, word) => width + letterWidth(word), 0) +
    wordGaps.reduce((width, gap) => width + gap, 0) + 16;
  const signX = Math.floor((1 + wx - 4 - signWidth) / 2);
  const signY = 16, signHeight = 19;
  let wordX = signX + 8;
  const sign = stamp('sign', signWords.map((word, index) => {
    const ink = index === 0 || index === signWords.length - 1 ? T.neonCy : T.neonText;
    const art = text(word, wordX * C, (signY + 6) * C, { cell: C, fill: ink });
    wordX += letterWidth(word) + wordGaps[index];
    return art;
  }).join(''));
  if (night) {
    const frame = `<rect x="${signX * C + C / 2}" y="${signY * C + C / 2}" width="${(signWidth - 1) * C}" height="${(signHeight - 1) * C}" fill="none" stroke="${T.neonCy}" stroke-width="${C}"/>`;
    s += g('', frame, ' filter="url(#sign-halo)" opacity=".48"');
  }
  s += box({ out: night ? T.neonCy : T.out }, signX, signY, signWidth, signHeight, T.neonBg);
  if (night) s += g('', sign, ' filter="url(#sign-halo)" opacity=".42"');
  s += sign;

  // Everything below the window uses the original room coordinates.
  const upperRoom = s;
  s = '';
  if (night && !darkRoom) {
    for (const [cx, cy, rx] of [[23, 88, 33], [147, 89, 30], [50, 124, 40], [106, 115, 46], [180, 125, 35]]) {
      s += `<ellipse cx="${cx * C}" cy="${cy * C}" rx="${rx * C}" ry="${rx * 3}" fill="url(#lamp)"/>`;
    }
    for (const [x, y, color] of [[34, 93, '#e88765'], [43, 121, '#b6e6ff'], [145, 91, '#a498ff'], [181, 121, '#89a3ff']]) {
      const id = 'halo-' + x;
      symbols.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity=".26"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`);
      s += `<ellipse cx="${x * C}" cy="${y * C}" rx="60" ry="53" fill="url(#${id})"/>`;
    }
  } else if (!night && !darkRoom) {
    s += `<path d="M560 348H824L740 600H420Z" fill="#fff6d8" opacity=".2"/>`;
  }
  const shadow = (x, y, w) => r(x, y, w, 2, T.shadow);

  if (party) {
    const colors = ['#f58e77', '#ffd477', '#8bdbd2', '#a792ec', '#83c8f5'];
    const flagY = [63, 63, 64, 65, 66, 67, 67, 67, 67, 66, 65, 64, 63, 63];
    s += r(1, 62, 2, 3, T.out) + r(208, 62, 2, 3, T.out);
    flagY.forEach((y, i) => {
      const x = 2 + i * 15;
      s += r(x, y, i === flagY.length - 1 ? 12 : 15, 1, T.out);
      if (i && flagY[i - 1] !== y) s += r(x, flagY[i - 1], 1, 1, T.out);
      s += at(x + 4, y + 1, sprite(['kccck','.kck.','..k..'], {
        k: T.out, c: colors[i % colors.length],
      }));
    });
    kf('disco-rays', '0%,100%{transform:rotate(-9deg);opacity:.38}50%{transform:rotate(9deg);opacity:.56}');
    anim('.disco-rays', 'transform-origin:0 0;animation:disco-rays 12s ease-in-out infinite');
    s += at(133, 68, g('disco-rays',
      '<path d="M0 0L-360 290L-283 290ZM0 0L210 323L296 323Z" fill="#88c7f6" opacity=".26"/>' +
      '<path d="M0 0L-188 300L-92 300ZM0 0L310 294L384 294Z" fill="#e5a0e9" opacity=".24"/>'));
    const ball = ['...kkkk...','..kmmhmk..','.kmhmhmmk.','kmhwhmhmmk','khmhmhmmmk','kmhmhmhmmk','kmmhmmhmmk','.kmmhmmhk.','..kmmmmk..','...kkkk...'];
    const glint = stamp('disco-ball', sprite(ball, { k: T.out, m: '#8392b1', h: '#c1d6e7', w: '#fafffc' }));
    const glintMask = sprite(['...####...','..######..','.########.','##########','##########','##########','##########','.########.','..######..','...####...'], { '#': '#fff' });
    symbols.push(`<clipPath id="disco-clip">${glintMask}</clipPath>`);
    kf('disco-spin', '0%{transform:translateX(-16px);opacity:0}25%{opacity:.5}75%{opacity:.5}100%{transform:translateX(44px);opacity:0}');
    anim('.disco-shine', 'animation:disco-spin 8s steps(10,end) infinite');
    s += r(132, 13, 2, 50, T.out) + at(127, 63, glint +
      g('', g('disco-shine', r(0, 0, 2, 10, '#d8f8ff')), ' clip-path="url(#disco-clip)"'));
    for (let i = 0; i < 3; i++) {
      const pieces = Array.from({ length: 8 }, (_, j) => {
        const x = 12 + (j * 27 + i * 11) % 188;
        const y = 65 + (j * 17 + i * 13) % 67;
        return r(x, y, 1 + (j % 2), 1, colors[(i + j) % colors.length]);
      }).join('');
      s += g('confetti-' + i, pieces, ' opacity=".7"');
      anim('.confetti-' + i, `animation:confetti 9s steps(12,end) ${-3 * i}s infinite`);
    }
    kf('confetti', '0%{transform:translateY(-12px);opacity:0}15%{opacity:.7}82%{opacity:.7}100%{transform:translateY(28px);opacity:0}');
  }

  // Back row: Claude and the planning board.
  s += box(T, 4, 68, 27, 24, T.metalHi) + r(6, 70, 23, 20, T.board) + r(8, 72, 11, 1, T.ink);
  s += r(4, 92, 27, 1, T.out) + r(7, 93, 1, 14, T.out) + r(25, 93, 1, 14, T.out);
  const note = (x, y, color, writing) => r(x, y, 7, 6, color) +
    (writing ? r(x + 1, y + 2, 5, 1, T.ink) + r(x + 1, y + 4, 3, 1, T.ink) : '');
  s += note(8, 75, '#f6c453', true) + note(17, 75, '#7cc7e8', true) + note(8, 82, '#8fd18b', true);
  s += note(17, 82, '#f08a75', false);
  during('note-one', .85, 11.82);
  during('note-two', 1.75, 11.82);
  s += g('note-one', r(18, 84, 5, 1, T.ink)) + g('note-two', r(18, 86, 3, 1, T.ink));
  s += shadow(26, 111, 20) + box(T, 27, 102, 18, 4, T.woodHi) +
    box(T, 29, 105, 4, 7, T.woodLo) + box(T, 39, 105, 4, 7, T.woodLo) + r(32, 109, 8, 1, T.out);
  const pencil = points => points.map(([x, y]) => r(x - 1, y, 3, 1, T.out)).join('') +
    points.slice(1).map(([x, y], i) => r(x, y, 1, 1, i === 0 ? '#f4c68c' : '#ffe09a')).join('');
  during('pencil-top', .4, 1.18);
  during('pencil-bottom', 1.42, 2.12);
  master('pencil-rest', [[0, 'opacity:1'], [.4, 'opacity:0'], [1.18, 'opacity:1'],
    [1.42, 'opacity:0'], [2.12, 'opacity:1'], [12, 'opacity:1']]);
  anim('.pencil-top,.pencil-bottom', 'opacity:0');
  s += g('pencil-rest', pencil([[23,85], [23,86], [24,87], [24,88], [25,89], [25,90], [26,91], [27,92]])) +
    g('pencil-top', pencil([[21,84], [22,85], [22,86], [23,87], [24,88], [24,89], [25,90], [26,91], [27,92]])) +
    g('pencil-bottom', pencil([[20,86], [21,87], [22,88], [23,89], [24,90], [25,91], [26,92], [27,93]]));
  s += at(24, 86, sprite(CLAUDE, agentPalette('claude', themeName)) +
    r(9, 4, 1, 3, T.out) + r(15, 4, 1, 3, T.out) + hat(8, -8, '#9276d8'));

  // Back row: books, clock and Gemini.
  const books = ['#e0805a', '#7cc7e8', '#8fd18b', '#f6c453', '#b39ddb', '#f08a75', '#eef1f6'];
  for (const y of [67, 74]) {
    s += box(T, 150, y, 29, 8, T.woodLo);
    for (let i = 0; i < 12; i++) {
      const height = 3 + ((i * 5 + y) % 3);
      s += r(152 + i * 2, y + 7 - height, 2, height, books[(i * 3 + y) % books.length]) +
        r(152 + i * 2, y + 8 - height, 2, 1, T.out);
    }
  }
  s += box(T, 187, 68, 13, 13, T.paper) + r(193, 71, 1, 5, T.ink) + r(194, 75, 3, 1, T.ink);
  s += shadow(135, 103, 19) + shadow(154, 107, 18);
  s += box(T, 155, 99, 17, 5, T.woodHi) + r(157, 104, 2, 4, T.out) + r(168, 104, 2, 4, T.out);
  s += at(157, 92, box(T, 0, 0, 13, 9, T.paper) + r(2, 2, 8, 1, T.ink) +
    r(2, 4, 9, 1, T.ink) + r(2, 6, 5, 1, T.ink));
  master('hovering', [[0, move(0)], [2, move(0,-1)], [4, move(0)], [6, move(0,-1)], [6.8, move(0,-2)], [7.6, move(0,-1)], [8.4, move(0)], [10, move(0,-1)], [11.4, move(0)], [12, move(0)]]);
  master('inspect', [[0, move(0)], [6.25, move(1,1)], [6.7, move(2,2)], [7.2, move(3,2)], [7.65, move(1,0)], [8.05, move(0)], [12, move(0)]]);
  const gem = sprite(GEMINI, agentPalette('gemini', themeName));
  const gemArms = sprite(['....kk............kk....','...kbbk..........kbbk...','..kbbk............kbbk..','...kk..............kk...'], { k: T.out, b: '#8fa9f8' });
  const lens = sprite(['.kkkk..','kbwwbk.','kbwwbk.','kbbwbk.','.kkkkk.','....kmk','.....kk'], { k: T.out, b: '#78bcee', w: '#d7f3ff', m: T.woodHi });
  s += at(133, 82, g('hovering', at(-3, 11, gemArms) + gem + at(21, 7, g('inspect', lens)) + hat(6, -7, '#f1bc63')));
  const tick = stamp('tick', sprite(CHECK, { k: '#14532d', g: '#39cc78' }));
  const approval = box(T, 0, 0, 12, 10, T.paper) + at(2, 1, tick);
  during('review-pass', 7.7, 9.1);
  anim('.review-pass', 'opacity:0');
  s += at(165, 82, g('review-pass', approval));

  // Front left: Codex, typing and code.
  s += shadow(29, 141, 46);
  s += at(32, 110, sprite(CODEX, agentPalette('codex', themeName)) + hat(6, -8, '#da786a'));
  s += at(40, 119, sprite(['p...','pp..','.pp.','pp..','p...'], { p: '#8df0e2' }));
  master('cursor', [[0, 'opacity:1'], [3.4, 'opacity:0'], [3.8, 'opacity:1'], [4.2, 'opacity:0'], [4.6, 'opacity:1'], [5, 'opacity:0'], [5.4, 'opacity:1'], [12, 'opacity:1']]);
  s += g('cursor', r(45, 123, 3, 1, '#8df0e2'));
  s += box(T, 56, 106, 17, 17, T.metal) + r(58, 108, 13, 13, T.screen) +
    r(63, 123, 3, 5, T.out) + r(60, 128, 9, 2, T.out);
  const code = [[0, 4, '#c792ea', 5, 5, '#e6e6e6'], [1, 6, '#7fdbca', 8, 3, '#ffcb6b'], [1, 3, '#82aaff', 5, 6, '#c3e88d'], [2, 7, '#e6e6e6'], [1, 3, '#c792ea', 5, 5, '#7fdbca'], [0, 4, '#ffcb6b']];
  const lines = [...code, ...code].map(([x, w, color, offset, tail, accent], i) =>
    r(59 + x, 108 + i * 2, w, 1, color) + (tail ? r(59 + offset, 108 + i * 2, tail, 1, accent) : '')).join('');
  master('scroll', [[0, move(0)], [3, move(0) + ';animation-timing-function:steps(6,end)'], [6, move(0,-12)], [12, move(0,-12)]], 'linear');
  s += `<g clip-path="url(#scr)">${g('scroll', lines)}</g>`;
  s += box(T, 29, 130, 45, 5, T.woodHi) + box(T, 31, 134, 4, 8, T.woodLo) + box(T, 68, 134, 4, 8, T.woodLo);
  s += box(T, 47, 127, 13, 4, T.metalHi) + r(49, 128, 2, 1, T.ink) + r(52, 128, 2, 1, T.ink) + r(55, 128, 3, 1, T.ink);
  const taps = [3.27, 3.63, 3.99, 4.35, 4.71, 5.07, 5.43];
  master('type-left', [[0, move(0)], ...taps.flatMap(t => [[t, move(0,1)], [t+.13, move(0)]]), [12, move(0)]]);
  master('type-right', [[0, move(0)], ...taps.flatMap(t => [[t+.16, move(0,1)], [t+.29, move(0)]]), [12, move(0)]]);
  const mitten = sprite(['.kkk.','kwwwk','kwbbk','.kkk.'], { k: T.out, w: '#f1f9fa', b: '#a6cde7' });
  s += at(46, 124, g('type-left', mitten)) + at(53, 124, g('type-right', mitten));

  // Front center: developer, desk and rug.
  s += r(71, 134, 71, 9, T.shadow) + r(68, 135, 76, 9, T.rug) +
    r(71, 132, 70, 15, T.rug) + r(70, 136, 72, 7, T.rugEdge) + r(72, 135, 68, 9, T.rug);
  for (let x = 74; x < 140; x += 4) s += r(x, 131, 1, 1, T.rugEdge) + r(x, 147, 1, 1, T.rugEdge);
  s += shadow(77, 139, 59) + box(T, 93, 106, 27, 16, T.metal) + r(95, 107, 23, 1, T.metalHi);
  const humanPal = {
    k: T.out, h: '#363247', j: '#5c5068', t: '#edbc93', d: '#cf9473',
    m: '#7f8eb3', b: '#394264', u: '#59678c', v: '#2b3050',
  };
  const hoodieX = 95, hoodieY = 106;
  const hoodiePalette = { ...humanPal, j: '#aab6d0' };
  s += r(104, 105, 5, 1, T.out) + r(105, 105, 3, 1, humanPal.t);
  const looks = [[0, 0], [.25, -1], [5.65, 0], [6.2, 1], [11.65, 0], [12, 0]];
  master('pupils', looks.map(([t, x]) => [t, move(x)]));
  const eyes = r(5, 8, 1, 2, T.out) + r(11, 8, 1, 2, T.out);
  master('blink', [[0, 'opacity:0'], [2.04, 'opacity:1'], [2.17, 'opacity:0'], [5.72, 'opacity:1'], [5.86, 'opacity:0'], [10.42, 'opacity:1'], [10.56, 'opacity:0'], [12, 'opacity:0']]);
  anim('.blink', 'opacity:0');
  const lids = [4, 10].map(x => r(x, 8, 3, 2, humanPal.t) + r(x + 1, 9, 1, 1, '#995e4e')).join('');
  const cheeks = r(4, 10, 2, 1, '#e4a186') + r(11, 10, 2, 1, '#e4a186');
  const smile = r(7, 11, 3, 1, '#b9674f');
  s += at(98, 91, g('developer-head', sprite(DEVELOPER_HEAD, humanPal) +
    g('pupils', eyes) + g('blink', lids) + cheeks + smile + hat(4, -8, '#75b6e5')));
  const hand = sprite(['.t.', 'ttt', 'ttd'], humanPal);
  master('human-type', [[0, move(0)], [.7, move(1,1)], [.85, move(0)], [2.25, move(1,1)], [2.45, move(0)],
    [3.4, move(1,1)], [3.6, move(0)], [4.5, move(1,1)], [4.7, move(0)], [5.35, move(1,1)], [5.55, move(0)], [10.8, move(1,1)], [11, move(0)], [12, move(0)]]);
  master('hand-rest', [[0, 'opacity:1'], [8.14, 'opacity:0'], [10.45, 'opacity:1'], [12, 'opacity:1']]);
  s += g('hand-rest', at(hoodieX, hoodieY, sprite(DEVELOPER_HOODIE, hoodiePalette)) +
    at(114, 119, g('type-right', hand)));
  const approvalTorso = DEVELOPER_HOODIE.map((row, i) => i < 3 ? row : row.slice(0, 18) + 'k');

  // All three forearm positions share the same shoulder and exposed torso.
  const poseHeight = 18;
  const sleeveTops = [7, 9, 10];
  const raisedArm = RAISED_SLEEVES.map((rows, i) => at(0, i * poseHeight,
    at(10, i * 2, sprite(THUMB, humanPal)) +
    at(0, sleeveTops[i], sprite(rows, humanPal)))).join('');
  const pose = frame => move(0, -frame * poseHeight);
  symbols.push(`<clipPath id="raise-clip">${r(0, 0, 18, poseHeight, '#000')}</clipPath>`);
  during('approval-arm', 8.14, 10.45);
  anim('.approval-arm', 'opacity:0');
  master('raise', [[0, pose(0)], [8.14, pose(2)], [8.25, pose(1)], [8.36, pose(0)],
    [10.23, pose(1)], [10.34, pose(2)], [10.45, pose(0)], [12, pose(0)]]);
  s += g('approval-arm', at(hoodieX, hoodieY, sprite(approvalTorso, hoodiePalette)) +
    at(110, 98, g('', g('raise', raisedArm), ' clip-path="url(#raise-clip)"')));
  s += at(96, 119, g('human-type', hand));
  during('human-pass', 8.48, 10.45);
  anim('.human-pass', 'opacity:0');

  const laptopX = hoodieX + 4, laptopY = 113, laptopWidth = 15;
  s += box(T, 77, 122, 59, 6, T.woodHi) + r(79, 126, 55, 1, T.wood) + box(T, 80, 127, 5, 13, T.woodLo) + box(T, 128, 127, 5, 13, T.woodLo);
  s += box(T, laptopX, laptopY, laptopWidth, 9, '#394a65') + r(laptopX + 1, laptopY + 1, laptopWidth - 2, 1, T.metalHi);
  const laptopIcon = '</>';
  const laptopInkX = laptopX * C + (laptopWidth * C - textWidth(laptopIcon)) / 2;
  s += text(laptopIcon, laptopInkX, 464, { fill: night ? '#78eaf6' : '#a5f1fb' });
  s += box(T, 127, 117, 6, 5, '#d97562') + r(133, 118, 2, 3, T.out) +
    r(133, 119, 1, 1, T.woodHi) + r(128, 117, 4, 1, '#f6c49b');
  const puff = (x, y) => r(x, y, 1, 2, night ? '#dfe6f5' : '#6c645d') + r(x + 1, y - 2, 1, 2, night ? '#dfe6f5' : '#6c645d');
  kf('steam', '0%{transform:translateY(0);opacity:0}25%{opacity:.85}100%{transform:translateY(-24px);opacity:0}');
  anim('.steam-one', 'animation:steam 3s steps(6,end) infinite');
  anim('.steam-two', 'animation:steam 3s steps(6,end) -1.5s infinite');
  s += g('steam-one', puff(128, 115)) + g('steam-two', puff(129, 115));
  const lampY = mode === 'cats' ? 105 : 110;
  s += r(87, 121, 7, 1, T.out) + r(89, lampY + 4, 2, 117 - lampY, T.woodLo) +
    r(88, lampY, 2, 5, T.out) + r(88, lampY, 5, 2, T.out) +
    box(T, 90, lampY, 5, 4, night ? '#ffd27a' : '#dcaa62') + r(91, lampY + 3, 3, 1, '#ffe6ad');

  // Front right: Copilot carries a parcel to the shelf.
  s += box(T, 195, 106, 14, 35, T.woodLo);
  for (const y of [117, 133]) s += r(196, y, 12, 1, T.woodHi) + r(196, y + 1, 12, 1, T.out);
  const mini = (x, y, color) => box(T, x, y, 5, 5, color) + r(x + 2, y + 1, 1, 3, '#f4d9a0');
  s += mini(197, 112, '#c9904f') + mini(202, 112, '#b77c42') + mini(197, 135, '#c9904f') + mini(203, 135, '#a96f3a');
  const parcel = stamp('parcel', sprite(PARCEL, { k: T.out, c: '#d8a15c', m: '#c08a4a', a: '#f4d9a0', w: '#fff3d4' }));
  master('walk', [[0, move(0)], [9.25, move(0) + ';animation-timing-function:steps(15,end)'], [10.65, move(15)],
    [10.83, move(15) + ';animation-timing-function:steps(15,end)'], [11.84, move(0)], [12, move(0)]], 'linear');
  master('gait', [[0, move(0)], ...[9.38, 9.66, 9.94, 10.22, 10.5, 10.94, 11.22, 11.5].flatMap(t => [[t, move(0,-1)], [t+.14, move(0)]]), [12, move(0)]]);
  during('carry', 9.05, 10.65);
  master('waiting-parcel', [[0, 'opacity:0'], [.28, 'opacity:1;animation-timing-function:steps(1,end)'],
    [9.05, 'opacity:0'], [12, 'opacity:0']], 'linear');
  master('stored-parcel', [[0, 'opacity:0;animation-timing-function:steps(1,end)'], [10.65, 'opacity:1'],
    [11.4, 'opacity:1'], [11.8, 'opacity:0'], [12, 'opacity:0']], 'linear');
  anim('.carry,.stored-parcel', 'opacity:0');
  master('parcel-lift', [[0, move(0,5)], [9.05, move(0,5) + ';animation-timing-function:steps(5,end)'],
    [9.25, move(0)], [12, move(0)]], 'linear');
  s += at(180, 131, g('waiting-parcel', parcel)) + at(195, 126, g('stored-parcel', parcel));
  const robot = sprite(COPILOT, agentPalette('copilot', themeName));
  const grip = sprite(['kkkk','kmmk','kdmk','kkkk'], { k: T.out, m: '#798cdb', d: '#4c5b9f' });
  s += at(165, 117, g('walk', shadow(0, 21, 22) + g('gait', robot + hat(5, -7, '#68bda7')) +
    g('carry', g('parcel-lift', at(15, 9, parcel) + at(13, 12, grip)))));

  // Plant and office cat.
  s += shadow(3, 144, 15) + at(4, 128, sprite(PLANT, { k: T.out, g: T.leaf, L: T.leafHi, P: T.pot }));
  const drawCat = (x, y, fur, chest, tail, rhythm, delay = 0) => {
    const palette = { k: T.out, o: fur, w: chest, e: T.out };
    return at(x, y, sprite(CAT, palette)) +
      at(x + 13, y + 2, frames(tail, sprite(TAIL_A, palette), sprite(TAIL_B, palette), rhythm, delay));
  };
  s += shadow(99, 145, 18) + drawCat(99, 133, '#f08c3a', '#fff3e0', 'tail', 1.2);

  const modeNotes = {
    coffee: ' Steaming mugs are out and a coffee machine sits on the main desk.',
    cats: ' Six cats are scattered around the office.',
    party: ' Party hats, bunting, confetti and a disco ball decorate the room.',
    lights: ' During a power cut, the window, sign, screens and a candle illuminate the office.',
  };
  if (mode === 'coffee') {
    const mug = (x, y, color, steam) => at(x, y, box(T, 0, 0, 6, 5, color) +
      r(6, 1, 2, 3, T.out) + r(6, 2, 1, 1, T.woodHi) + r(1, 1, 4, 1, '#f3d4a0') +
      g(steam, puff(2, -2)));
    s += box(T, 44, 103, 9, 3, T.woodHi) + r(48, 106, 2, 5, T.out) +
      mug(45, 98, '#9cc9e1', 'steam-one');
    s += box(T, 24, 130, 8, 4, T.woodHi) + mug(25, 125, '#b28ade', 'steam-two');
    s += box(T, 171, 99, 10, 3, T.woodHi) + r(177, 102, 2, 5, T.out) +
      mug(173, 94, '#93ce9b', 'steam-two');
    s += box(T, 154, 136, 11, 4, T.woodLo) + mug(156, 131, '#e7a170', 'steam-one');
    s += at(77, 111, sprite(MACHINE, {
      k: T.out, m: '#718494', s: T.screen, h: '#c4d0d7', c: '#d97562',
    }));
  }
  if (mode === 'cats') {
    const visitors = [
      [191, 106, '#8493a2', '#dce3e9', 2.3, true], // Shipping shelf
      [8, 126, '#45414d', '#f6f3ef', 2.8],       // Floor beside the stool
      [77, 122, '#e7d3b0', '#fff5de', 1.4],      // Main desktop
      [49, 147, '#a16c4d', '#efcfad', 1.8],      // Floor beneath the writing desk
      [122, 146, '#d6a14c', '#ffe6b4', 3.3],     // Rug
    ];
    for (const [i, [x, surface, fur, chest, rhythm, flipped]] of visitors.entries()) {
      const top = surface - CAT.length;
      const tail = 'visitor-tail-' + i + '-';
      const delay = -i * .23;
      s += shadow(x + (flipped ? 7 : 1), surface - 1, 10);
      s += flipped
        ? at(x, top, g('', drawCat(0, 0, fur, chest, tail, rhythm, delay), ' transform="translate(72 0) scale(-1 1)"'))
        : drawCat(x, top, fur, chest, tail, rhythm, delay);
    }
  }

  // Each bubble closes before the next phase starts.
  const phases = [
    { name: 'claude', x: 31, y: 74, partyY: 66 },
    { name: 'codex', x: 46, y: 97, partyX: 49, partyY: 90, leftTail: true },
    { name: 'gemini', x: 137, y: 68, partyY: 64, follow: 'hovering' },
    { name: 'copilot', x: 172, y: 105, partyY: 97, follow: 'walk' },
  ];
  const bubblePalette = { k: T.out, p: T.bubble };
  const iconPalettes = {
    claude: { a: '#5f4030', b: '#f3b947', c: '#8790a6', w: '#fff8dc' },
    codex: { a: '#166a75' },
    gemini: { a: '#334369', b: '#9dd9f1', c: '#845b3c' },
    copilot: { a: '#533322', b: '#a66a41', c: '#f4d292', d: '#8e5235' },
  };
  const bubbles = phases.map(({ name, x, y, partyX = x, partyY, leftTail, follow }, i) => {
    const cls = 'bubble-' + name;
    const start = i * 3, end = start + 3;
    const still = (opacity, offset = 0) => `opacity:${opacity};${move(0, offset)}`;
    const stops = start === 0 ? [[0, still(1)]] :
      [[0, still(0)], [start, still(1, 1)], [start + .12, still(1)]];
    stops.push([end - .12, still(1, 1)], [end, still(0)]);
    if (end < LOOP) stops.push([LOOP, still(0)]);
    master(cls, stops);
    const shell = sprite(leftTail ? BUBBLE.map(row => [...row].reverse().join('')) : BUBBLE, bubblePalette);
    const icon = at(3, 2, sprite(PHASE_ICONS[name], iconPalettes[name]));
    const bubble = at(party ? partyX : x, party ? partyY : y, g(`phase-bubble ${cls}`, shell + icon));
    return follow ? g(follow, bubble) : bubble;
  }).join('');

  s = upperRoom + at(0, -LOWER_SHIFT, s);
  if (darkRoom) {
    const litSurfaces = [
      [signX + 1, signY + 1, signWidth - 2, signHeight - 2], [wx, wy, ww, wh],
      [58, 108 - LOWER_SHIFT, 13, 13], [laptopX + 1, laptopY + 1 - LOWER_SHIFT, laptopWidth - 2, 7],
      [37, 119 - LOWER_SHIFT, 12, 3], [38, 118 - LOWER_SHIFT, 10, 5],
    ];
    symbols.push(`<mask id="power-cut"><rect width="${W}" height="${H}" fill="#fff"/>${
      litSurfaces.map(region => r(...region, '#000')).join('')
    }</mask>`);
    symbols.push('<radialGradient id="candle-glow"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".48"/>' +
      '<stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>');
    s += `<rect width="${W}" height="${H}" fill="${night ? '#050913' : '#182035'}" opacity="${night ? '.62' : '.73'}" mask="url(#power-cut)"/>`;
    const candleX = 121, candleY = 117 - LOWER_SHIFT;
    s += `<ellipse cx="${(candleX + 2.5) * C}" cy="${candleY * C}" rx="73" ry="63" fill="url(#candle-glow)"/>`;
    s += box(T, candleX, candleY, 5, 5, '#dfc3a3') + r(candleX + 2, candleY - 1, 1, 1, '#48323b');
    kf('candle', '0%,100%{opacity:1}55%{opacity:.73}');
    anim('.candle', 'animation:candle 2.4s ease-in-out infinite');
    s += at(candleX + 1, candleY - 5, g('candle', sprite(['.a.','.aa','aba','aba','.a.'], { a: '#ffb86a', b: '#fff4bd' })));
  }
  s += at(0, -LOWER_SHIFT, at(127, 103, g('human-pass', approval)) + bubbles);
  s += `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" fill="none" stroke="${T.out}" stroke-width="4"/>`;

  const defs = `<defs>
<pattern id="brick" width="64" height="32" patternUnits="userSpaceOnUse" y="${(88 - LOWER_SHIFT) * C}"><rect width="64" height="32" fill="${T.mortar}"/><rect width="60" height="12" fill="${T.floor}"/><rect width="60" height="4" fill="${T.brick}"/><rect y="16" width="28" height="12" fill="${T.brick}"/><rect y="16" width="28" height="4" fill="${T.brickHi}"/><rect x="32" y="16" width="32" height="12" fill="${T.floor}"/></pattern>
<clipPath id="win">${r(140, 5, 68, 40, '#000')}</clipPath><clipPath id="scr">${r(58, 108, 13, 12, '#000')}</clipPath>
${symbols.join('\n')}
${night ? `<radialGradient id="lamp"><stop offset="0" stop-color="${T.lamp}" stop-opacity="${T.glow}"/><stop offset="1" stop-color="${T.lamp}" stop-opacity="0"/></radialGradient><filter id="sign-halo" x="-20%" y="-100%" width="140%" height="300%"><feFlood flood-color="#39c6de"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="3"/></filter>` : ''}
</defs>`;

  return svg({
    width: W,
    height: H,
    title: '<Get back to Code! />',
    desc: `A pixel art office ${night ? 'at night' : 'in daylight'} in Turkey, with a developer working with four AI coding agent characters inspired by Claude, Codex, Gemini and Copilot. Icon bubbles appear above each agent in turn. The developer gives final approval.${modeNotes[mode] ?? ''}`,
    style: css.join('\n') + '\n.phase-bubble{opacity:0}.bubble-claude{opacity:1}' +
      '\n@media (prefers-reduced-motion:reduce){.blink,.hand-rest,.phase-bubble{opacity:0}.approval-arm,.human-pass,.bubble-copilot{opacity:1}}',
    body: defs + '\n' + s,
  });
}
