import { THEMES, text, textWidth, sprite, svg } from './lib/pixel.mjs';

const CARD_W = 416;
const CARD_H = 196;
const TEXT_X = 92;
const DESC_MAX_W = 304;

const BTN_W = 200;
const BTN_H = 72;

const PADDOCK_ICON = [
  'kkkkkkkkkkkkkkk',
  'kwwrwywgwdkdkdk',
  'kkkkkkkkkkkkkkk',
  'ksssssskbbbbbbk',
  'kscscskkbggbbbk',
  'ksssssskbbbbbbk',
  'kscscskkbyybbbk',
  'kkkkkkkkkkkkkkk',
  'ksssssskssssssk',
  'kscwssskssswwsk',
  'ksccsssksssoosk',
  'kssssssksddddsk',
  'ksssssskssssssk',
  'kkkkkkkkkkkkkkk',
];

const ECAMPUS_ICON = [
  '.....kkkk.....',
  '...kkbbbbkk...',
  '.kkbbbbbbbbkk.',
  'kbbbbbbbbbbbbk',
  '.kkbbbbbbbbkk.',
  '...kkkkkkkkkk.',
  '..kssssssssk..',
  '..ksccccccsk..',
  '..kswwwwwwsk..',
  '..kswbbwwwsk..',
  '..kswwwwwwsk..',
  '..kswwgwwrsk..',
  '..kssssssssk..',
  '..kdddwwdddk..',
  '..kkkkkkkkkk..',
];

const NOODLE_ICON = [
  '...............',
  '.............kk',
  '..........kkkwk',
  '.......kkkwkwk.',
  '....kkkwkwkk...',
  '...kkyykwkk....',
  '..kyynyynnyyk..',
  '.knyyynnyyyynk.',
  'kkkkkkkkkkkkkkk',
  'krrrrrrrrrrrrrk',
  '.krrwwwwwwrrrk.',
  '..krrrrrrrrrk..',
  '...kdddddddk...',
  '....kdddddk....',
  '....kkkkkkk....',
];

const WIND_POLE = [
  '.......k.......',
  '......kmk......',
  '......kmk......',
  '......kmk......',
  '......kmk......',
  '......kmk......',
  '....kkmmmkk....',
  '....kkkkkkk....',
];

const WIND_PLUS = [
  '.....kkkk....',
  '....kaaaak...',
  '....kaaaak...',
  '.....kaak....',
  'kkkk.kaak....',
  'kbbbkkykkbbbk',
  'kbbbkwwwkbbbk',
  'kbbbkkykkbbbk',
  '....kaak.kkkk',
  '....kaak.....',
  '...kaaaak....',
  '...kaaaak....',
  '....kkkk.....',
];

const WIND_CROSS = [
  '.............',
  '.kkk.....kkk.',
  'kaaak...kbbbk',
  'kaaak...kbbbk',
  '.kkakk.kkbkk.',
  '...kkkykkk...',
  '....kkwkk....',
  '...kkkykkk...',
  '.kkbkk.kkakk.',
  'kbbbk...kaaak',
  'kbbbk...kaaak',
  '.kkk.....kkk.',
  '.............',
];

const GLASIR_ICON = [
  '...............',
  '.....kk........',
  '....kwwk.......',
  '...kwiibk......',
  '..kwiibcck.....',
  '..kwibbcdk.kk..',
  '..kibbcddkibck.',
  '..kbbccddkbcck.',
  '...kbccddkbdk..',
  '.kkkkkkkkkkkkk.',
  '.ktttttttttttk.',
  '.ktttttttttttk.',
  '.kkkkkkkkkkkkk.',
  '..kuuk...kuuk..',
  '..kkkk...kkkk..',
];

const BTN_COFFEE = [
  '..c..c...',
  '.c..c....',
  'kkkkkk...',
  'kbbbbkkk.',
  'krrrrk.k.',
  'krrwrk.k.',
  'krrrrkkk.',
  'krrrrk...',
  '.kkkk....',
];

const BTN_CATS = [
  '.kk...kk.',
  'kook.kook',
  'koooooook',
  'koeoooeok',
  'kooowoook',
  'kwoowwook',
  '.kwoowwk.',
  '.koooook.',
  '..kkkkk..',
];

const BTN_PARTY = [
  '....c..y.',
  '..p...g..',
  '....y..r.',
  '..kkk..c.',
  '.kppyk...',
  '.kpppk...',
  'kppyykk..',
  'kppkk....',
  'kkk......',
];

const BTN_LIGHTS = [
  '..kkkkk..',
  '.kgggggk.',
  'kggssgggk',
  'kggsggggk',
  'kggfggfgk',
  '.kgggggk.',
  '..kmmmk..',
  '..kdddk..',
  '...kkk...',
];

const r = (x, y, width, height, fill) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;

const box = (out, x, y, width, height, fill) =>
  r(x, y, width, height, out) + r(x + 4, y + 4, width - 8, height - 8, fill);

function cardFrame(T, accent) {
  let out = '';
  // Outer wooden wall-board frame with beveled bottom-right shadow and corner pins
  out += r(0, 0, CARD_W, CARD_H, T.out);
  out += r(4, 4, CARD_W - 8, CARD_H - 8, T.wood);
  out += r(4, CARD_H - 8, CARD_W - 8, 4, T.woodDark);
  out += r(CARD_W - 8, 4, 4, CARD_H - 8, T.woodDark);
  for (const [px, py] of [[4, 4], [CARD_W - 8, 4], [4, CARD_H - 8], [CARD_W - 8, CARD_H - 8]]) {
    out += r(px, py, 4, 4, T.warm);
  }

  // Inner board surface
  out += box(T.out, 8, 8, CARD_W - 16, CARD_H - 16, T.panel);
  // Subtle top header band + 3 office card dots
  out += r(12, 12, CARD_W - 24, 4, T.wall);
  out += r(CARD_W - 44, 12, 8, 4, accent);
  out += r(CARD_W - 32, 12, 8, 4, T.warm);
  out += r(CARD_W - 20, 12, 8, 4, T.green);

  // Left icon plaque (inner area 20..80 x 36..96 = 60x60)
  out += r(20, 100, 64, 4, T.wall);
  out += box(T.out, 16, 32, 68, 68, T.bg);
  return out;
}

function renderTags(T, tags, x, y, accent) {
  let out = '';
  let curX = x;
  for (const tag of tags) {
    const labelW = textWidth(tag, { cell: 2 });
    const pillW = labelW + 20;
    out += r(curX, y, pillW, 28, T.out);
    out += r(curX + 2, y + 2, pillW - 4, 24, T.bg);
    out += r(curX + 2, y + 2, 4, 24, accent);
    out += text(tag, curX + 12, y + 5, { cell: 2, fill: T.text });
    curX += pillW + 8;
  }
  return out;
}

function buildPaddockIcon(T, night) {
  const pal = {
    k: T.out,
    w: '#ffffff',
    r: T.red,
    y: T.warm,
    g: T.green,
    s: night ? '#0c1a22' : '#12232e',
    b: T.blue,
    c: T.accent,
    o: '#da7758',
    d: night ? '#344151' : '#6e6865',
  };
  const baseX = 20;
  const baseY = 38;
  const art = sprite(PADDOCK_ICON, pal, baseX, baseY, 4);
  const lamps = [
    ['ap-l1', baseX + 9 * 4, T.green],
    ['ap-l2', baseX + 11 * 4, T.accent],
    ['ap-l3', baseX + 13 * 4, T.warm],
  ]
    .map(([cls, lx, color]) => `<g class="${cls}">${r(lx, baseY + 4, 4, 4, color)}</g>`)
    .join('');

  const style = [
    '@keyframes apBlink{0%,60%{opacity:1}61%,100%{opacity:.2}}',
    '.ap-l1{animation:apBlink 2.4s steps(1,end) 0s infinite}',
    '.ap-l2{animation:apBlink 2.4s steps(1,end) -.8s infinite}',
    '.ap-l3{animation:apBlink 2.4s steps(1,end) -1.6s infinite}',
  ].join('\n');

  return { art: art + lamps, style };
}

function buildEcampusIcon(T, night) {
  const pal = {
    k: T.out,
    b: T.blue,
    s: night ? '#0c1a22' : '#12232e',
    c: T.accent,
    w: '#f3efe2',
    g: T.green,
    r: T.red,
    d: T.muted,
  };
  const baseX = 22;
  const baseY = 36;
  const art = sprite(ECAMPUS_ICON, pal, baseX, baseY, 4);
  const tasselA = r(baseX + 13 * 4, baseY + 4 * 4, 4, 12, T.warm);
  const tasselB =
    r(baseX + 12 * 4, baseY + 4 * 4, 4, 4, T.warm) +
    r(baseX + 13 * 4, baseY + 5 * 4, 4, 8, T.warm);

  const animated =
    `<g class="ec-ta">${tasselA}</g>` +
    `<g class="ec-tb">${tasselB}</g>`;

  const style = [
    '@keyframes ecA{0%,50%{opacity:1}51%,100%{opacity:0}}',
    '@keyframes ecB{0%,50%{opacity:0}51%,100%{opacity:1}}',
    '.ec-ta{animation:ecA 1.8s steps(1,end) infinite}',
    '.ec-tb{opacity:0;animation:ecB 1.8s steps(1,end) infinite}',
  ].join('\n');

  return { art: art + animated, style };
}

function buildNoodleIcon(T, night) {
  const pal = {
    k: T.out,
    w: '#fff3d4',
    y: '#f6c453',
    n: '#d89b3c',
    r: T.red,
    d: T.woodDark,
  };
  const baseX = 20;
  const baseY = 36;
  const art = sprite(NOODLE_ICON, pal, baseX, baseY, 4);
  const steamColor = night ? '#dfe6f5' : '#6c645d';
  const puff = (x, y) => r(x, y, 4, 4, steamColor) + r(x + 4, y - 4, 4, 4, steamColor);
  const steam =
    `<g class="nc-s1">${puff(baseX + 12, baseY + 12)}</g>` +
    `<g class="nc-s2">${puff(baseX + 24, baseY + 12)}</g>`;

  const style = [
    '@keyframes ncSteam{0%{transform:translateY(0);opacity:0}25%{opacity:.85}100%{transform:translateY(-8px);opacity:0}}',
    '.nc-s1{opacity:.75;animation:ncSteam 2.8s steps(4,end) infinite}',
    '.nc-s2{opacity:.55;animation:ncSteam 2.8s steps(4,end) -1.4s infinite}',
  ].join('\n');

  return { art: art + steam, style };
}

function buildWindIcon(T) {
  const baseX = 20;
  const baseY = 36;
  const pole = sprite(WIND_POLE, { k: T.out, m: T.muted }, baseX, baseY + 7 * 4, 4);
  const frameColors = [
    [WIND_PLUS, T.accent, T.blue],
    [WIND_CROSS, T.accent, T.blue],
    [WIND_PLUS, T.blue, T.accent],
    [WIND_CROSS, T.blue, T.accent],
  ];
  const rotors = frameColors
    .map(([rows, a, b], idx) => {
      const pal = { k: T.out, a, b, w: '#ffffff', y: T.warm };
      return `<g class="wn-f${idx}">${sprite(rows, pal, baseX + 4, baseY, 4)}</g>`;
    })
    .join('');

  const style = [
    '@keyframes wn0{0%,24%{opacity:1}25%,100%{opacity:0}}',
    '@keyframes wn1{0%,24%{opacity:0}25%,49%{opacity:1}50%,100%{opacity:0}}',
    '@keyframes wn2{0%,49%{opacity:0}50%,74%{opacity:1}75%,100%{opacity:0}}',
    '@keyframes wn3{0%,74%{opacity:0}75%,100%{opacity:1}}',
    '.wn-f0{animation:wn0 1.2s steps(1,end) infinite}',
    '.wn-f1{opacity:0;animation:wn1 1.2s steps(1,end) infinite}',
    '.wn-f2{opacity:0;animation:wn2 1.2s steps(1,end) infinite}',
    '.wn-f3{opacity:0;animation:wn3 1.2s steps(1,end) infinite}',
  ].join('\n');

  return { art: pole + rotors, style };
}

function buildGlasirIcon(T, night) {
  const pal = {
    k: T.out,
    w: '#ffffff',
    i: night ? '#d8f4ff' : '#bce8ff',
    b: T.blue,
    c: T.accent,
    d: night ? '#164e63' : '#1b3f66',
    t: T.wood,
    u: T.woodDark,
  };
  const baseX = 20;
  const baseY = 36;
  const art = sprite(GLASIR_ICON, pal, baseX, baseY, 4);
  const cross = (cx, cy, armColor) =>
    r(cx, cy, 4, 4, '#ffffff') +
    r(cx, cy - 4, 4, 4, armColor) +
    r(cx, cy + 4, 4, 4, armColor) +
    r(cx - 4, cy, 4, 4, armColor) +
    r(cx + 4, cy, 4, 4, armColor);

  const sparkles =
    `<g class="gl-s1">${cross(baseX + 12 * 4, baseY + 2 * 4, T.blue)}</g>` +
    `<g class="gl-s2">${cross(baseX + 1 * 4, baseY + 1 * 4, T.accent)}</g>` +
    `<g class="gl-s3">${r(baseX + 5 * 4, baseY + 3 * 4, 4, 4, '#ffffff')}</g>`;

  const style = [
    '@keyframes glTwinkle{0%,55%{opacity:1}56%,100%{opacity:.15}}',
    '.gl-s1{animation:glTwinkle 2.4s steps(1,end) 0s infinite}',
    '.gl-s2{animation:glTwinkle 2.4s steps(1,end) -1.2s infinite}',
    '.gl-s3{animation:glTwinkle 2.4s steps(1,end) -.6s infinite}',
  ].join('\n');

  return { art: art + sparkles, style };
}

const PROJECTS = [
  {
    name: 'card-agent-paddock',
    title: 'agent-paddock',
    desc: [
      'One window for every coding',
      'agent: board, terminals,',
      'usage and a pixel office.',
    ],
    tags: ['JavaScript'],
    accentKey: 'accent',
    icon: buildPaddockIcon,
  },
  {
    name: 'card-ecampus',
    title: 'UTAA eCampus',
    desc: [
      'Campus app: student',
      'card, calendar, map,',
      'shuttle and meals.',
    ],
    tags: ['Flutter', 'PHP'],
    accentKey: 'blue',
    icon: buildEcampusIcon,
  },
  {
    name: 'card-nyan-cat',
    title: ['Nyan Cat', 'Asian House'],
    desc: [
      'Restaurant app with menu,',
      'orders and table booking.',
    ],
    tags: ['Flutter', 'PHP'],
    accentKey: 'red',
    icon: buildNoodleIcon,
  },
  {
    name: 'card-wind',
    title: 'windBackend',
    desc: [
      'REST API that stores and',
      'serves wind measurements.',
    ],
    tags: ['Express', 'MySQL'],
    accentKey: 'green',
    icon: buildWindIcon,
  },
  {
    name: 'card-glasir',
    title: 'glasir',
    desc: [
      'Something new is',
      'on the workbench.',
    ],
    tags: ['Coming soon'],
    accentKey: 'blue',
    icon: buildGlasirIcon,
  },
];

function renderProjectCard(themeName, project) {
  const T = THEMES[themeName];
  const night = themeName === 'dark';
  const accent = T[project.accentKey];
  const titleLines = Array.isArray(project.title) ? project.title : [project.title];
  const titleText = titleLines.join(' ');

  for (const line of titleLines) {
    const w = textWidth(line, { cell: 3 });
    if (w > DESC_MAX_W) {
      throw new Error(`Title line overflows card width (${w} > ${DESC_MAX_W}): "${line}"`);
    }
  }

  for (const line of project.desc) {
    const w = textWidth(line, { cell: 2 });
    if (w > DESC_MAX_W) {
      throw new Error(`Description line overflows card width (${w} > ${DESC_MAX_W}): "${line}"`);
    }
  }

  let body = cardFrame(T, accent);
  const { art, style } = project.icon(T, night);
  body += art;

  const multiTitle = titleLines.length > 1;
  const titleY = multiTitle ? 22 : 26;
  titleLines.forEach((line, idx) => {
    body += text(line, TEXT_X, titleY + idx * 24, { cell: 3, fill: T.text });
  });

  const barY = multiTitle ? 74 : 57;
  body += r(TEXT_X, barY, 48, 3, accent);

  const descY = multiTitle ? 86 : 68;
  project.desc.forEach((line, idx) => {
    body += text(line, TEXT_X, descY + idx * 22, { cell: 2, fill: T.muted });
  });

  body += renderTags(T, project.tags, TEXT_X, 144, accent);

  return svg({
    width: CARD_W,
    height: CARD_H,
    title: titleText,
    desc: `${titleText} project card: ${project.desc.join(' ')} (${project.tags.join(', ')})`,
    style,
    body: `<g shape-rendering="crispEdges">${body}</g>`,
  });
}

function buttonFrame(T, accent, night) {
  let out = '';
  // Chamfered 200x72 tactile pixel button with bottom 3D lip
  out += r(4, 0, BTN_W - 8, BTN_H, T.out);
  out += r(0, 4, BTN_W, BTN_H - 8, T.out);
  // Bottom 3D lip
  out += r(4, 56, BTN_W - 8, 12, T.woodDark);
  out += r(4, 56, BTN_W - 8, 4, T.out);
  // Button top face
  out += r(4, 4, BTN_W - 8, 52, T.panel);
  out += r(4, 4, BTN_W - 8, 4, night ? T.wall : '#ffffff');
  // Left color keycap tab
  out += r(4, 4, 8, 52, accent);
  return out;
}

const BUTTONS = [
  {
    name: 'button-coffee',
    label: 'Coffee',
    desc: 'Trigger a coffee break in the pixel office.',
    accentKey: 'warm',
    drawIcon: (T, night) => {
      const pal = {
        k: T.out,
        c: night ? '#dfe6f5' : '#6c645d',
        b: T.woodDark,
        r: T.red,
        w: '#f6c49b',
      };
      return sprite(BTN_COFFEE, pal, 20, 12, 4);
    },
  },
  {
    name: 'button-cats',
    label: 'Cats',
    desc: 'Summon extra office cats in the pixel office.',
    accentKey: 'red',
    drawIcon: (T) => {
      const pal = {
        k: T.out,
        o: '#f08c3a',
        e: T.out,
        w: '#fff3e0',
      };
      return sprite(BTN_CATS, pal, 20, 12, 4);
    },
  },
  {
    name: 'button-party',
    label: 'Party',
    desc: 'Start party mode in the pixel office.',
    accentKey: 'purple',
    drawIcon: (T) => {
      const pal = {
        k: T.out,
        c: T.accent,
        y: T.warm,
        p: T.purple,
        g: T.green,
        r: T.red,
      };
      return sprite(BTN_PARTY, pal, 20, 12, 4);
    },
  },
  {
    name: 'button-lights',
    label: 'Lights out',
    labelCell: 2,
    desc: 'Cut the power in the pixel office.',
    accentKey: 'muted',
    drawIcon: (T, night) => {
      const pal = {
        k: T.out,
        g: night ? '#394158' : '#9aa3b8',
        s: night ? '#5a6480' : '#cfd6e6',
        f: night ? '#202636' : '#656e85',
        m: T.muted,
        d: night ? '#2b3245' : T.woodDark,
      };
      return sprite(BTN_LIGHTS, pal, 20, 12, 4);
    },
  },
];

function renderButton(themeName, btn) {
  const T = THEMES[themeName];
  const night = themeName === 'dark';
  const accent = T[btn.accentKey];
  const cell = btn.labelCell ?? 3;
  const labelX = 68;
  const maxLabelW = BTN_W - 8 - labelX;
  const labelW = textWidth(btn.label, { cell });
  if (labelW > maxLabelW) {
    throw new Error(`Button label overflows width (${labelW} > ${maxLabelW}): "${btn.label}"`);
  }
  const labelY = cell === 2 ? 22 : 18;

  let body = buttonFrame(T, accent, night);
  body += btn.drawIcon(T, night);
  body += text(btn.label, labelX, labelY, { cell, fill: T.text });

  return svg({
    width: BTN_W,
    height: BTN_H,
    title: btn.label,
    desc: btn.desc,
    body: `<g shape-rendering="crispEdges">${body}</g>`,
  });
}

export function renderCards() {
  const files = {};
  for (const themeName of ['dark', 'light']) {
    for (const project of PROJECTS) {
      files[`${project.name}-${themeName}.svg`] = renderProjectCard(themeName, project);
    }
    for (const btn of BUTTONS) {
      files[`${btn.name}-${themeName}.svg`] = renderButton(themeName, btn);
    }
  }
  return files;
}
