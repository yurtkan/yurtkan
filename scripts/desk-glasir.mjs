import { THEMES, text, textWidth } from './lib/pixel.mjs';

const rect = (x, y, w, h, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const box = (x, y, w, h, fill, outline) =>
  rect(x, y, w, h, outline) + rect(x + 1, y + 1, w - 2, h - 2, fill);
function pixels(rows, palette, x, y) {
  const colors = new Map();
  for (const [dy, row] of rows.entries()) {
    for (const run of row.matchAll(/([^\.])\1*/g)) {
      const color = palette[run[1]];
      const offset = x + run.index;
      colors.set(color, (colors.get(color) ?? '') + `M${offset} ${y + dy}h${run[0].length}v1H${offset}Z`);
    }
  }
  return [...colors].map(([color, shape]) => path(shape, color)).join('');
}

const GOLD = {
  dark: { k: '#372615', s: '#946021', g: '#b9812c', m: '#f0bf52', l: '#f8cf72', h: '#ffe29a' },
  light: { k: '#51351d', s: '#805019', g: '#a56d1c', m: '#e0a42f', l: '#edb745', h: '#f3c95f' },
};

const CLUSTERS = [
  [43, 14, [
    '.....llll......',
    '...lhhlllll....',
    '..lllllmmmlm...',
    '.llhhlmmmmmmm..',
    '.lllllmmmmmmmg.',
    'llllmmmmmmmmmg.',
    'llmmmmmmmmmggg.',
    '.mmmmmmmggggg..',
    '..mmmmmgggs....',
    '....ggggg......',
  ]],
  [55, 17, [
    '....lll.......',
    '..llhllll.....',
    '.llllhllmm....',
    'lllmmmmmmmm...',
    'llmmmmmmmggg..',
    '.mmmmmmmmmggg.',
    '.mmmmmmmmgggg.',
    '..mmgmmmggggs.',
    '....ggggggg...',
    '......gg......',
  ]],
  [32, 19, [
    '.....llll.....',
    '...lhhllll....',
    '..lllllllmm...',
    '.llhhllmmmmm..',
    '.llllmmmmmggg.',
    'lllmmmmmmmggg.',
    'llmmmmlmmmggg.',
    '.mmmmmmggggg..',
    '.mmmggggggs...',
    '...ggggg......',
  ]],
  [60, 28, [
    '.....ll.......',
    '...llllll.....',
    '..llhllmmm....',
    '.llllmmmmmm...',
    'lllmmmmmmmgg..',
    'llmmmllmmmmgg.',
    '.mmmmmmmmgggg.',
    '..mmmmggggggs.',
    '...gggggggs...',
    '.....ggg......',
  ]],
  [28, 27, [
    '....llll.....',
    '..lhhllll....',
    '.lllhlmmmm...',
    '.llllmmmmmm..',
    'llmmmlmmmmmg.',
    'lmmmmmmmmmgg.',
    '.mmmmmmmgggs.',
    '.mmmggmgggs..',
    '..ggggggg....',
    '.....gg......',
  ]],
  [37, 25, [
    '.....llll.......',
    '...llllhlll.....',
    '..lhhlllllmm....',
    '.llllllmmmmmm...',
    'lllhlmmmmmmmmm..',
    'llmmmmmmmmmmmg..',
    'lmmmmllmmmmmmgg.',
    '.mmmmmmmmmmgggg.',
    '..mmmmmgggggggs.',
    '..mmgggggggggs..',
    '....ggg..gg.....',
  ]],
  [48, 26, [
    '.....lllll......',
    '...lhhlllll.....',
    '..lllllllmmmm...',
    '.lllhlmmmmmmmm..',
    'lllmmmmmmmmmmmg.',
    'llmmmllmmmmmmmg.',
    'lmmmmmmmmmmmggg.',
    '.mmmmmmmmmmgggg.',
    '..mmmgggmmggggs.',
    '...gggggggggs...',
    '.....gg.gg......',
  ]],
  [68, 31, [
    '....lll......',
    '..lhlllll....',
    '.llllmmmmm...',
    'lllmmmmmmmm..',
    'llmmllmmmmgg.',
    'lmmmmmmmmggg.',
    '.mmmmmmgggg..',
    '.mmgggggggs..',
    '...gg..gg....',
  ]],
];

function crown(gold) {
  const occupied = new Set();
  for (const [x, y, rows] of CLUSTERS) {
    rows.forEach((row, dy) => Array.from(row).forEach((cell, dx) => {
      if (cell !== '.') occupied.add((y + dy) * 106 + x + dx);
    }));
  }
  const outline = new Set();
  for (const cell of occupied) {
    for (const adjacent of [cell - 1, cell + 1, cell - 106, cell + 106]) {
      if (!occupied.has(adjacent)) outline.add(adjacent);
    }
  }
  const edge = Array.from({ length: 28 }, (_, y) =>
    Array.from({ length: 55 }, (_, x) => outline.has((y + 13) * 106 + x + 26) ? 'k' : '.').join(''));
  return pixels(edge, gold, 26, 13)
    + CLUSTERS.map(([x, y, rows]) => pixels(rows, gold, x, y)).join('')
    + pixels(['.l.', 'lm.', '...'], gold, 25, 30)
    + pixels(['.l.', 'lmg'], gold, 78, 37);
}

function trunk(gold) {
  return path('M34 32H38V34H41V36H43V38H46V39H49V33H47V30H46V27H50V29H52V32H55V35H57V39H60V38H63V36H67V34H72V37H69V39H66V40H63V42H60V44H57V54H58V56H60V59H62V60H44V58H46V56H48V53H49V45H47V44H44V42H41V40H39V38H36V36H34Z', gold.k)
    + path('M35 33H37V35H40V37H42V39H45V40H49V42H51V34H49V31H48V28H50V30H51V33H54V36H56V41H60V39H64V37H68V35H71V37H68V39H65V40H62V42H59V44H56V55H57V57H59V59H46V58H47V56H49V54H50V44H47V43H45V41H42V39H40V37H37V35H35Z', '#795031')
    + path('M36 34H38V36H41V38H43V39H46V41H50V43H52V36H51V33H50V31H51V33H53V36H54V44H53V54H54V56H55V58H57V59H47V58H49V56H50V54H51V45H50V43H47V42H44V40H42V39H39V37H37V35H36Z M58 41H61V39H65V37H69V36H71V37H68V38H66V39H64V40H62V42H59V43H56V42H58Z', '#a9794c')
    + path('M51 47H52V54H51Z M50 57H52V58H50Z M54 45H55V50H54Z M55 53H56V56H55Z M43 39H45V40H43Z M61 40H63V41H61Z', '#c5925a');
}

const LEAF = 'M0 2L1 1L3 0H4V1L3 2L1 3H0Z';

function looseLeaf(x, y, gold, shadowed = false) {
  return `<g transform="translate(${x} ${y})">
    ${path(LEAF, shadowed ? gold.g : gold.m)}
    ${path('M0 2L1 1L3 0H4L3 1L1 2Z', shadowed ? gold.l : gold.h)}
    ${path('M0 3H1L3 2L4 1L3 1L2 2Z', shadowed ? gold.s : gold.g)}
  </g>`;
}

const BIRDS = {
  orange: { rows: ['..bb..', '.bbebq', 'bbbbb.', '.ssb..', '..f...'], body: '#e58a67', shade: '#a85c40' },
  white: { rows: ['..bb..', 'qbebb.', '.bbbbb', '..bss.', '...f..'], body: ['#a9bcc0', '#d3e3e6'], shade: ['#7a9095', '#94a9ad'] },
  blue: { rows: ['..bb..', '.bbebq', 'bbbbb.', '.ssb..', '..f...'], body: '#7db4ef', shade: '#4c7fb5' },
};

function bird(name, x, y, outline, dark) {
  const { rows, body, shade } = BIRDS[name];
  const mask = rows.slice(0, 4).map(row => row.replace(/[^.]/g, 'k'));
  const edge = [[-1, 0], [1, 0], [0, -1], [0, 1]]
    .map(([dx, dy]) => pixels(mask, { k: outline }, x + dx, y + dy)).join('');
  const color = entry => Array.isArray(entry) ? entry[Number(dark)] : entry;
  const warm = dark ? '#f0bf52' : '#c98a1e';
  return edge + pixels(rows, { b: color(body), s: color(shade), e: '#2b211d', q: warm, f: warm }, x, y);
}

const WORDMARK = [
  ['.#####.', '#######', '##...##', '##...ss', '##.####', '##.####', '##s..##', '#######', 's#####s', '.sssss.'],
  ['##....', '##....', '##....', '##....', '##....', '##....', '##....', '######', '######', 'ssssss'],
  ['.#####.', '#######', '##sss##', '##...##', '#######', '#######', '##sss##', '##...##', '##...##', 'ss...ss'],
  ['.#####.', '#######', '##sssss', '######.', 's######', '.ssss##', '##...##', '#######', 's#####s', '.sssss.'],
  ['##', '##', '##', '##', '##', '##', '##', '##', '##', 'ss'],
  ['######.', '#######', '##sss##', '##...##', '#######', '######s', '##s###.', '##.s###', '##..s##', 'ss...ss'],
];
const LETTER_COLORS = {
  dark: ['#9ff5d2', '#8fe8d4', '#7fdcd6', '#6fd0d7', '#5fc3d9', '#63b3dd', '#67a3e2', '#6b93e6', '#6f83ea'],
  light: ['#1c9a78', '#1d9381', '#1e8c8a', '#1e8693', '#1f7f9c', '#2874a3', '#3068aa', '#385db1', '#4152b8'],
};

function wordmark(theme) {
  return Array.from({ length: 10 }, (_, row) =>
    pixels([WORDMARK.map(glyph => glyph[row]).join('..')], {
      '#': LETTER_COLORS[theme][row],
      s: theme === 'dark' ? '#354568' : '#232e59',
    }, 30, 71 + row)).join('');
}

function pedestal(t, dark, gold) {
  const dip = dark ? '#161a28' : '#e8ddd2';
  let art = rect(21, 82, 65, 2, dark ? '#503624' : '#aa704d');
  art += path('M27 66H79V67H81V68H83V83H23V68H25V67H27Z', t.out);
  art += path('M27 67H79V68H81V69H25V68H27Z', dark ? '#776760' : '#c59e7e');
  art += box(24, 69, 58, 13, dip, dark ? '#5b4c49' : '#af8268');
  art += rect(25, 81, 56, 1, dark ? '#342b31' : '#956d59');
  for (const x of [26, 79]) art += rect(x, 75, 1, 1, dark ? '#958178' : '#886d61');
  art += looseLeaf(30, 65, gold, true) + looseLeaf(36, 66, gold, true) + looseLeaf(68, 65, gold, true);
  return art;
}

function pot(t, dark) {
  const clay = dark ? '#99604d' : '#bb7457';
  return path('M42 59H64V62H63V64H62V66H61V68H45V67H44V65H43V62H42Z', t.out)
    + path('M43 60H63V62H62V64H61V66H60V67H45V65H44V62H43Z', clay)
    + rect(43, 59, 20, 1, dark ? '#624034' : '#8b553a')
    + path('M43 60H63V61H43Z M44 62H46V65H47V66H45V65H44Z', dark ? '#bf8061' : '#e19b70')
    + path('M60 62H62V64H61V66H60V67H46V66H59V64H60Z', dark ? '#714437' : '#99573f');
}

function soil(gold) {
  return path('M44 58H47V57H59V58H62V60H44Z', gold.k)
    + path('M45 59H48V58H58V59H61V60H45Z', '#82583d')
    + rect(46, 59, 1, 1, '#ae7c52') + rect(59, 59, 1, 1, '#ae7c52');
}

function hangingSign(t, dark) {
  const label = 'Coming soon';
  const x = 19;
  const y = 84;
  const w = 69;
  const h = 14;
  const face = dark ? '#365368' : '#334b5c';
  let art = '';
  for (const hook of [28, 77]) {
    art += box(hook, 82, 3, 6, '#9baebe', t.out);
  }
  art += box(x, y, w, h, face, t.out);
  art += rect(x + 1, y + 1, w - 2, .5, '#80c6e5')
    + rect(x + 1, y + h - 1.5, w - 2, .5, '#4e88ae');
  const labelX = x + (w - textWidth(label, { cell: 1 })) / 2;
  return art + text(label, labelX, y + (h - 9) / 2, { cell: 1, fill: '#effbff' });
}

function glow() {
  return `<defs><radialGradient id="g-glow">
    <stop stop-color="#ffd27a" stop-opacity=".23"/>
    <stop offset=".44" stop-color="#ffd27a" stop-opacity=".12"/>
    <stop offset=".76" stop-color="#ffd27a" stop-opacity=".035"/>
    <stop offset="1" stop-color="#ffd27a" stop-opacity="0"/>
  </radialGradient></defs>
  <ellipse cx="51" cy="30" rx="50" ry="47" fill="url(#g-glow)" shape-rendering="geometricPrecision"/>`;
}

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

const CYCLE = 2160;
const TICKS_PER_SECOND = 120;
const TURN = 480;
const FALL_TIME = 155;
const BASE = [93, 74];
const UPPER = Math.hypot(3, 30);
const FOREARM = Math.hypot(6, 19);
const REACH = Math.hypot(9, 1.5);
const SLOTS = [[70, 26.5], [70, 21.5], [76, 26.5], [76, 21.5]];
const BOWL = [76, 62.5];
const DOCK = [81, 26.5, 180 - Math.atan2(1.5, 9) * 180 / Math.PI];

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const add = ([x, y], [dx, dy]) => [x + dx, y + dy];
const subtract = ([x, y], [dx, dy]) => [x - dx, y - dy];
const half = n => Math.round(n * 2) / 2;
const percentage = tick => (
  (100 * tick / CYCLE).toFixed(6).replace(/\.?0+$/, '') + '%'
);
const use = (id, x = 0, y = 0) => `<use href="#${id}" x="${x}" y="${y}"/>`;

function handOffset(degrees) {
  const angle = degrees * Math.PI / 180;
  return [Math.cos(angle) * REACH, Math.sin(angle) * REACH];
}

const aim = (wrist, angle) => [...add(wrist, handOffset(angle)), angle];
const PICK = [...BOWL, 154];
const REST = aim([81, 49], 92);
const DESCENT = [
  DOCK, aim([89, 27], 117), aim([83, 33], 77), aim([81.5, 40], 81),
  aim([81, 49], 92), aim([83, 55], 119), PICK,
];

function bend(wrist) {
  const axis = subtract(wrist, BASE);
  const reach = Math.hypot(...axis);
  if (reach > UPPER + FOREARM || reach < Math.abs(UPPER - FOREARM)) return null;
  const [ux, uy] = axis.map(n => n / reach);
  const along = (UPPER ** 2 - FOREARM ** 2 + reach ** 2) / (2 * reach);
  const outside = Math.sqrt(Math.max(0, UPPER ** 2 - along ** 2));
  return add(BASE, [ux * along - uy * outside, uy * along + ux * outside]);
}

function armPose([x, y, angle], loaded, wing) {
  const wrist = subtract([x, y], handOffset(angle));
  const elbow = bend(wrist);
  if (!elbow) throw new RangeError(`Unreachable wrist at ${wrist}`);
  const rounded = ([a, b]) => {
    const xs = [...new Set([Math.floor(a), Math.ceil(a)])];
    const ys = [...new Set([Math.floor(b), Math.ceil(b)])];
    return xs.flatMap(xx => ys.map(yy => [xx, yy]));
  };
  let chosen;
  let score = Infinity;
  for (const e of rounded(elbow)) {
    if (e[0] > 102 || Math.abs(distance(BASE, e) - UPPER) > .75) continue;
    for (const w of rounded(wrist)) {
      if (Math.abs(distance(e, w) - FOREARM) > .75) continue;
      const error = distance(e, elbow) ** 2 + distance(w, wrist) ** 2;
      if (error >= score) continue;
      chosen = { elbow: e, wrist: w };
      score = error;
    }
  }
  if (!chosen) throw new RangeError(`Arm cannot reach ${x},${y} on the pixel grid`);
  return { ...chosen, tip: [half(x), half(y)], loaded, wing };
}

function between(points, progress) {
  // Give the wrist and the tool tip time to cover each part of the route.
  const wristAt = ([x, y, angle]) => subtract([x, y], handOffset(angle));
  const spans = points.slice(1).map((point, index) =>
    Math.max(3, distance(wristAt(points[index]), wristAt(point)), distance(points[index], point)));
  const total = spans.reduce((sum, span) => sum + span, 0);
  let remaining = total * (.5 - .5 * Math.cos(Math.PI * progress));
  for (const [index, span] of spans.entries()) {
    if (remaining > span && index < spans.length - 1) {
      remaining -= span;
      continue;
    }
    const mix = Math.min(1, remaining / span);
    const first = points[index];
    const next = points[index + 1];
    const angle = first[2] + (next[2] - first[2]) * mix;
    const from = wristAt(first);
    const to = wristAt(next);
    return aim(from.map((value, axis) => value + (to[axis] - value) * mix), angle);
  }
}

function timeline() {
  const frames = new Map();
  const deliveries = [];
  const pickups = [];
  const set = (tick, point, loaded, wing = false) =>
    frames.set(tick, armPose(point, loaded, wing));

  function move(start, end, waypoints, loaded, flap = false) {
    const count = Math.round((end - start) / 10);
    const at = (tick, wing = false) =>
      armPose(between(waypoints, (tick - start) / (end - start)), loaded, wing);
    function bridge(fromTick, from, toTick, to) {
      if (distance(from.wrist, to.wrist) > 5 || distance(from.elbow, to.elbow) > 5
        || distance(from.tip, to.tip) > 5.5) {
        const middleTick = Math.round((fromTick + toTick) / 2);
        if (middleTick >= toTick) throw new RangeError('Arm motion jumps between adjacent ticks');
        const middle = at(middleTick);
        bridge(fromTick, from, middleTick, middle);
        bridge(middleTick, middle, toTick, to);
      } else {
        frames.set(toTick, to);
      }
    }
    let previousTick = start;
    let previous = at(start);
    frames.set(start, previous);
    for (let i = 1; i <= count; i++) {
      const tick = start + Math.round((end - start) * i / count);
      const pose = at(tick, flap && i === Math.floor(count / 2));
      bridge(previousTick, previous, tick, pose);
      previousTick = tick;
      previous = pose;
    }
  }

  for (const [i, slot] of SLOTS.entries()) {
    const start = i * TURN;
    const placement = [...slot, slot[1] < 25 ? 214 : 180];
    const route = slot[1] < 25
      ? [DOCK, [81, 21.5, 212], placement]
      : [DOCK, placement];
    move(start, start + 50, route, true);
    set(start + 60, placement, false);
    deliveries.push(start + 60);
    move(start + 95, start + 155, [...route].reverse(), false);

    if (i < SLOTS.length - 1) {
      move(start + 155, start + 315, DESCENT, false, true);
      set(start + 325, PICK, true);
      pickups.push(start + 325);
      move(start + 345, start + TURN, [...DESCENT].reverse(), true);
    } else {
      move(start + 155, 1695, [...DESCENT.slice(0, 4), REST], false);
    }
  }
  move(1905, 1960, [REST, ...DESCENT.slice(5)], false);
  set(1970, PICK, true);
  pickups.push(1970);
  move(1990, CYCLE, [...DESCENT].reverse(), true);

  const fades = [1695, 1713, 1731, 1749];
  return {
    frames: [...frames].sort(([a], [b]) => a - b),
    deliveries, pickups, fades, refill: 1925,
  };
}

const group = (attrs, children) => `<g ${attrs}>${children}</g>`;
const definition = (id, children) => group(`id="${id}"`, children);

function switchStyle(id, events) {
  const values = new Map(events);
  if (!values.has(0)) values.set(0, false);
  if (!values.has(CYCLE)) values.set(CYCLE, values.get(0));
  const keys = [[], []];
  for (const [tick, visible] of values) keys[Number(visible)].push(percentage(tick));
  return `@keyframes ${id}{${keys.map((points, value) =>
    points.length ? `${points.join(',')}{opacity:${value}}` : '').join('')}}`;
}

const animated = (id, children, visible = false, extra = '') =>
  group(`id="${id}" class="r-toggle${extra}" style="--r:${id}"${visible ? ' opacity="1"' : ''}`, children);

function motionForPoses(frames) {
  const poses = new Map();
  let last;
  for (const [tick, pose] of frames) {
    const key = JSON.stringify(pose);
    if (!poses.has(key)) poses.set(key, { ...pose, id: `r-p${poses.size}`, events: [] });
    const current = poses.get(key);
    if (last === current && tick !== CYCLE) continue;
    if (last && last !== current) last.events.push([tick, false]);
    current.events.push([tick, true]);
    last = current;
  }
  return [...poses.values()];
}

function line(dx, dy, radius) {
  const rows = [];
  const span = dx * dx + dy * dy;
  for (let y = Math.floor(Math.min(dy, 0) - radius); y <= Math.ceil(Math.max(dy, 0) + radius); y++) {
    let start;
    let end;
    for (let x = Math.floor(Math.min(dx, 0) - radius); x <= Math.ceil(Math.max(dx, 0) + radius); x++) {
      const u = Math.max(0, Math.min(1, (x * dx + y * dy) / span));
      if (Math.hypot(x - dx * u, y - dy * u) > radius) continue;
      start ??= x;
      end = x + 1;
    }
    if (start !== undefined) rows.push([start, end, y]);
  }
  if (!rows.length) return '';
  if (rows.some(([, , y], index) => index && y !== rows[index - 1][2] + 1)) {
    return rows.map(([left, right, y]) => `M${left} ${y}H${right}v1H${left}Z`).join('');
  }
  const [firstLeft, firstRight, top] = rows[0];
  const [lastLeft, , bottom] = rows.at(-1);
  const trace = (points, edge, startY, endY, offset) => {
    let lastX = points[0][edge];
    let lastY = startY;
    let shape = '';
    for (const row of points.slice(1)) {
      if (row[edge] === lastX) continue;
      const y = row[2] + offset;
      shape += `v${y - lastY}h${row[edge] - lastX}`;
      lastX = row[edge];
      lastY = y;
    }
    return lastY === endY ? shape : shape + `v${endY - lastY}`;
  };
  return `M${firstLeft} ${top}H${firstRight}${trace(rows, 1, top, bottom + 1, 0)}H${lastLeft}${trace(
    [...rows].reverse(), 0, bottom + 1, top, 1)}Z`;
}

function steelLink(dx, dy, outline) {
  return path(line(dx, dy, 2.15), outline)
    + path(line(dx, dy, 1.15), '#627d90')
    + `<path class="r-edge" d="M-1 0L${dx - 1} ${dy}"/>`;
}

function claw([dx, dy], loaded) {
  const length = Math.hypot(dx, dy);
  const axis = [dx / length, dy / length];
  const perpendicular = [-axis[1], axis[0]];
  const at = (along, spread) => axis.map((v, i) => Math.round(v * along + perpendicular[i] * spread));
  const palm = at(length - 3.75, 0);
  const joints = [-1, 1].map(side => at(length - 2.6, side * 1.85));
  const fingers = [-1, 1].map(side => at(length + (loaded ? .15 : -.45), side * (loaded ? 1.5 : 2.55)));
  const pt = point => point.join(' ');
  const d = `M0 0L${pt(palm)}L${pt(joints[0])}L${pt(fingers[0])}M${pt(palm)}L${pt(joints[1])}L${pt(fingers[1])}`;
  return `<path class="r-jaw" d="${d}"/><path class="r-edge" d="${d}"/>`;
}

function robot(poses, t, dark, gold) {
  const defs = new Map();
  const define = (id, art) => { if (!defs.has(id)) defs.set(id, definition(id, art())); };
  define('r-joint', () => path('M-2 -3h4v1h1v4h-1v1h-4v-1h-1v-4h1Z', t.out)
    + rect(-2, -2, 4, 4, '#778e9e') + rect(-1, -1, 2, 2, '#bed1db'));
  define('r-elbow', () => path('M-1 -2h3v1h1v3h-1v1h-3v-1h-1v-3h1Z', t.out)
    + rect(-1, -1, 3, 3, '#778e9e') + rect(0, 0, 1, 1, '#bed1db'));
  define('r-leaf', () => looseLeaf(-2, -1.5, gold));
  define('r-blue', () => bird('blue', -2, -8, t.out, dark));
  define('r-blue-wing', () => pixels(['.k..', 'kbk.', 'kbbk', '.kk.'], {
    k: t.out, b: '#7db4ef',
  }, -4, -9) + bird('blue', -2, -8, t.out, dark));

  const base = rect(85, 81, 16, 1, t.woodDark) + box(85, 76, 16, 5, '#627787', t.out)
    + rect(87, 78, 2, 1, '#8fdeed') + rect(97, 78, 2, 1, '#405467');
  const posesArt = poses.map(({ id, events, elbow, wrist, tip, loaded, wing }) => {
    const link = (from, to) => {
      const [dx, dy] = subtract(to, from);
      const name = `r-l${dx}_${dy}`;
      define(name, () => steelLink(dx, dy, t.out));
      return use(name, ...from);
    };
    const offset = subtract(tip, wrist);
    const clawId = `r-c${offset.map(value => value * 2).join('_')}_${Number(loaded)}`;
    define(clawId, () => claw(offset, loaded));
    return animated(id, link(BASE, elbow) + link(elbow, wrist)
      + use(clawId, ...wrist) + use('r-elbow', ...elbow)
      + use('r-joint', ...wrist) + (loaded ? use('r-leaf', ...tip) : '')
      + use(wing ? 'r-blue-wing' : 'r-blue', ...wrist),
    events.some(([tick, visible]) => tick === 0 && visible), ' r-pose');
  }).join('');
  return `<defs>${[...defs.values()].join('')}</defs>${base}${posesArt}${use('r-joint', ...BASE)}`;
}

function slotBranch(dark) {
  const trunk = '64,25 70,25 70,24 74,24';
  const stems = [
    '67,25 67,27 68,27',
    '68,25',
    '72,24 72,26 73,26 73,27 74,27',
    '74,24',
  ];
  const stemArt = SLOTS.map(([x, y], i) =>
    `<polyline id="r-stem${i}" points="${stems[i]} ${x - 2},${y + 1.5}" stroke-width="1"/>`).join('');
  return `<g fill="none" stroke="${dark ? '#a5764b' : '#825333'}" stroke-linejoin="round" stroke-linecap="round">
    <polyline id="r-twig" points="${trunk}" stroke-width="1.5"/>${stemArt}
  </g>`;
}

function plantEffects(gold, dark, deliveries, fades, leafMask) {
  const css = [];
  const contour = dark ? '#b99359' : '#987039';
  const art = SLOTS.map(([x, y], i) => {
    const drop = deliveries[i], fall = fades[i], seat = `r-seat${i}`, sparks = `r-spark${i}`;
    const empty = `r-empty${i}`;
    const fallId = `r-fall${i}`;
    const end = fall + FALL_TIME;
    css.push(switchStyle(seat, [[drop, true], [fall, false]]));
    css.push(switchStyle(empty, [[0, true], [drop, false], [fall, true]]));
    css.push(switchStyle(sparks, [[drop, true], [drop + 25, false]]));
    const drift = i % 2 ? 1 : -1;
    const falling = [[0, 0, 0, 0]];
    for (let elapsed = 0; elapsed < FALL_TIME; elapsed += 10) {
      const progress = elapsed / FALL_TIME;
      const dx = Math.round(5 * Math.sin(progress * Math.PI * 2.5) * progress);
      const dy = Math.round(37 * progress ** 1.15);
      const opacity = progress < .8 ? 1 : Math.ceil((1 - progress) * 20) / 4;
      falling.push([fall + elapsed, dx, dy, opacity]);
    }
    falling.push([end, 5, 37, 0], [CYCLE, 0, 0, 0]);
    css.push(`@keyframes ${fallId}{${falling.map(([tick, dx, dy, opacity]) =>
      `${percentage(tick)}{transform:translate(${dx * drift}px,${dy}px);opacity:${opacity}}`).join('')}}`);
    const glowX = x < 73 ? 63 : 73;
    const glowY = y < 25 ? 23 : 32;
    const flare = path('M0 -1h1v1h1v1H1v1H0V1h-1V0h1Z', gold.h);
    return animated(empty, `<path transform="translate(${x - 2} ${y - 1.5})" d="${LEAF}" fill="none" stroke="${contour}" stroke-width=".9" stroke-dasharray="4.5 1.25"/>`, true)
      + animated(seat, use('r-leaf', x, y))
      + animated(sparks, rect(glowX - 8, glowY - 6, 16, 12, 'url(#r-flash)')
        .replace('/>', ' clip-path="url(#r-canopy)"/>')
        + group(`transform="translate(${x + 2} ${y - 3})"`, flare)
        + rect(x - 3, y + 2, 1, 1, gold.h) + rect(x + 3, y + 1, 1, 1, gold.l))
      + group(`transform="translate(${x} ${y})"`, animated(fallId, use('r-leaf'), false, ' r-fall'));
  }).join('');
  return {
    css: css.join(''),
    art: `<defs><clipPath id="r-canopy">${leafMask}</clipPath><radialGradient id="r-flash"><stop stop-color="#fff2b9" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>${slotBranch(dark)}${art}`,
  };
}

function bowl(t, pickups, refill) {
  const shell = path('M69 63H83V65H82V66H81V67H71V66H70V65H69Z', t.out)
    + rect(70, 63, 12, 1, '#19283a');
  const lip = path('M70 63.5H82V65H81V66H71V65H70Z', '#355b78')
    + rect(70, 63.5, 12, .5, '#76a0bb') + rect(72, 65, 8, 1, '#29465f');
  const [first, second, third, fourth] = pickups;
  const a = [-2, 1], b = [3, 1], c = [-3, .5], top = [0, 0];
  const stock = [
    [[0, top, 1], [first, top, 0], [refill, a, 1], [fourth + 10, top, 1], [CYCLE, top, 1]],
    [[0, b, 1], [first + 10, top, 1], [second, top, 0], [refill, b, 1], [CYCLE, b, 1]],
    [[0, c, 1], [second + 10, top, 1], [third, top, 0], [refill, c, 1], [CYCLE, c, 1]],
    [[0, top, 0], [refill, top, 1], [fourth, top, 0], [CYCLE, top, 0]],
  ];
  const css = stock.map((events, i) => {
    const [, [x, y]] = events[0];
    return `@keyframes r-stock${i}{${events.map(([tick, [dx, dy], on]) =>
      `${percentage(tick)}{transform:translate(${dx - x}px,${dy - y}px);opacity:${on}}`).join('')}}`;
  }).join('');
  const leaves = stock.map((events, i) => {
    const [, offset, on] = events[0];
    return group(`transform="translate(${BOWL.join(' ')})"`,
      animated(`r-stock${i}`, use('r-leaf', ...offset), Boolean(on)));
  }).join('');
  return { css, art: shell + leaves + lip };
}

const toggles = (starts, length) => starts.flatMap(tick => [[tick, true], [tick + length, false]]);

function critters(t, dark) {
  const palette = { k: t.out, o: '#f08c3a', w: '#fff3e0', e: t.out };
  const css = [
    switchStyle('r-cat-tail-b', toggles([150, 360, 635, 865, 1100, 1420, 1720, 1990], 65)),
    switchStyle('r-cat-tail-a', [[0, true],
      ...toggles([150, 360, 635, 865, 1100, 1420, 1720, 1990], 65).map(([tick, active]) => [tick, !active])]),
    switchStyle('r-cat-blink', toggles([284, 784, 1356, 1820], 14)),
  ];
  const cat = group('transform="translate(20 67) scale(-1 1)"',
    pixels(CAT, palette, 0, 0)
    + animated('r-cat-tail-a', pixels(TAIL_A, palette, 13, 2), true)
    + animated('r-cat-tail-b', pixels(TAIL_B, palette, 13, 2))
    + animated('r-cat-blink', rect(3, 4, 1, 1, palette.o) + rect(7, 4, 1, 1, palette.o)
      + rect(3, 4.65, 1, .35, t.out) + rect(7, 4.65, 1, .35, t.out)));
  const art = [['orange', 36, 14, [480, 1420], [210, 830, 1685]],
    ['white', 49, 9, [730, 1730], [390, 1098, 2000]]].map(([name, x, y, turns, blinks]) => {
    const pose = bird(name, x, y, t.out, dark);
    const foot = x + (name === 'white' ? 3.5 : 2.5);
    const turned = toggles(turns, 95);
    const normal = `r-${name}-normal`;
    const turn = `r-${name}-turn`;
    const blink = `r-${name}-blink`;
    const eye = name === 'white' ? x + 2 : x + 3;
    const body = BIRDS[name].body;
    css.push(switchStyle(normal, [[0, true], ...turned.map(([tick, active]) => [tick, !active])]));
    css.push(switchStyle(turn, turned));
    css.push(switchStyle(blink, toggles(blinks, 14)));
    return animated(normal, pose, true)
      + animated(turn, group(`transform="translate(${2 * foot}) scale(-1 1)"`, pose))
      + animated(blink, rect(eye, y + 1, 1, 1, Array.isArray(body) ? body[Number(dark)] : body)
        + rect(eye, y + 1.7, 1, .3, '#2b211d'));
  }).join('');
  return { css: css.join(''), art: rect(3, 79, 16, 2, t.woodDark) + cat + art };
}

export function renderGlasir(theme, background, border) {
  if (theme !== 'dark' && theme !== 'light') throw new RangeError('Expected a dark or light theme');
  const dark = theme === 'dark';
  const t = THEMES[theme];
  const gold = GOLD[theme];
  const { frames, deliveries, pickups, fades, refill } = timeline();
  const poses = motionForPoses(frames);
  const foliage = CLUSTERS.map(([x, y, rows]) => pixels(rows.map(row => row.replace(/[^.]/g, 'k')),
    { k: 'white' }, x, y)).join('');
  const effects = plantEffects(gold, dark, deliveries, fades, foliage);
  const stock = bowl(t, pickups, refill);
  const animals = critters(t, dark);
  const css = poses.map(pose => switchStyle(pose.id, pose.events)).join('')
    + effects.css + stock.css + animals.css;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="424" height="400" viewBox="0 0 424 400" role="img" shape-rendering="crispEdges">
  <title>GLASIR · Coming soon</title>
  <style>.r-jaw,.r-edge{fill:none;stroke-linejoin:bevel;stroke-linecap:square}.r-jaw{stroke:${t.out};stroke-width:2.8}.r-edge{stroke:#a8bec9;stroke-width:1}</style>
  <style>.r-toggle:not([opacity]){opacity:0}.r-toggle{animation-name:var(--r);animation-duration:${CYCLE / TICKS_PER_SECOND}s;animation-iteration-count:infinite;animation-timing-function:step-end}@media(prefers-reduced-motion:reduce){.r-toggle{animation:none}}</style>
  <style>${css}</style>
  <g transform="scale(4)">
    ${background}
    ${dark ? glow() : ''}
    ${pedestal(t, dark, gold)}
    ${wordmark(theme)}
    ${soil(gold)}
    ${trunk(gold)}
    ${pot(t, dark)}
    ${crown(gold)}
    ${effects.art}
    ${stock.art}
    ${robot(poses, t, dark, gold)}
    ${animals.art}
    ${hangingSign(t, dark)}
    ${border}
  </g>
</svg>`;
}
