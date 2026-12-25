import { THEMES, sprite, svg, text, textWidth, truncate } from './lib/pixel.mjs';

const LOGIN = 'yurtkan';
const HISTORY = `
  nodes { messageHeadline committedDate parents { totalCount } }
  pageInfo { hasNextPage endCursor }
`;
const DAY_MS = 86_400_000;
const WEEK_COUNT = 53;

function requireData(value, field) {
  if (!value) throw new Error(`GitHub response is missing or invalid for ${field}.`);
}

function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

function isTimestamp(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)
    && Number.isFinite(Date.parse(value));
}

function calendarDays(weeks) {
  requireData(Array.isArray(weeks), 'contribution weeks');
  const days = weeks.map(week => {
    requireData(Array.isArray(week?.contributionDays), 'contribution days');
    const counts = Array(7).fill(0);
    const seen = new Set();
    for (const day of week.contributionDays) {
      const date = new Date(day?.date);
      const weekday = date.getUTCDay();
      requireData(typeof day?.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day.date)
        && Number.isFinite(weekday) && date.toISOString().slice(0, 10) === day.date
        && !seen.has(weekday) && isCount(day.contributionCount), 'contribution day');
      seen.add(weekday);
      counts[weekday] = day.contributionCount;
    }
    return counts;
  }).slice(-WEEK_COUNT);
  return [...Array.from({ length: WEEK_COUNT - days.length }, () => Array(7).fill(0)), ...days];
}

export async function fetchData({ token, fetchImpl = fetch } = {}) {
  if (typeof token !== 'string' || !token.trim()) {
    throw new Error('GITHUB_TOKEN is required to fetch public GitHub activity.');
  }

  async function graphql(query, variables = {}) {
    let response;
    let payload;
    try {
      response = await fetchImpl('https://api.github.com/graphql', {
        method: 'POST',
        redirect: 'error',
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ query, variables }),
      });
      if (response.ok) payload = await response.json();
    } catch {
      throw new Error('GitHub GraphQL request failed or returned invalid JSON.');
    }
    if (!response?.ok) throw new Error('GitHub GraphQL request failed.');
    const scopes = response.headers?.get?.('x-oauth-scopes') ?? '';
    if (scopes.split(',').some(scope => ['repo', 'read:user', 'user'].includes(scope.trim()))) {
      throw new Error('GITHUB_TOKEN must be scoped to public contribution data.');
    }
    requireData(payload?.data && !payload.errors?.length, 'GraphQL data');
    return payload.data;
  }

  const { user } = await graphql(`
    query ProfileActivity {
      user(login: "${LOGIN}") {
        contributionsCollection {
          contributionCalendar { weeks { contributionDays { date contributionCount } } }
        }
        repositories(first: 7, privacy: PUBLIC, isFork: false, ownerAffiliations: [OWNER],
                     orderBy: { field: PUSHED_AT, direction: DESC }) {
          nodes { id name isPrivate isFork owner { login } }
        }
      }
    }
  `);
  const collection = user?.contributionsCollection;
  const days = calendarDays(collection?.contributionCalendar?.weeks);
  const repositories = user?.repositories?.nodes;
  requireData(Array.isArray(repositories) && repositories.every(repo =>
    typeof repo?.id === 'string' && repo.id && typeof repo.name === 'string' && repo.name
    && repo.isPrivate === false && repo.isFork === false && repo.owner?.login === LOGIN
  ), 'public owned repositories');
  const selected = repositories.filter(repo => repo.name.toLowerCase() !== LOGIN).slice(0, 6);
  if (!selected.length) return { days, commits: [], releases: [] };

  const { nodes } = await graphql(`
    query RepositoryActivity($ids: [ID!]!) {
      nodes(ids: $ids) {
        ... on Repository {
          id isPrivate
          latestRelease { tagName publishedAt }
          defaultBranchRef { target { ... on Commit { id history(first: 10) { ${HISTORY} } } } }
        }
      }
    }
  `, { ids: selected.map(repo => repo.id) });
  requireData(Array.isArray(nodes) && nodes.length === selected.length, 'repository activity');

  const activity = await Promise.all(nodes.map(async (node, index) => {
    const { id, name: repo } = selected[index];
    requireData(node?.id === id && node.isPrivate === false, 'public repository activity');
    const release = node.latestRelease;
    const releases = [];
    if (release !== null) {
      requireData(typeof release?.tagName === 'string' && release.tagName
        && isTimestamp(release.publishedAt), 'latest release');
      releases.push({ repo, tag: release.tagName, date: release.publishedAt });
    }

    const commits = [];
    if (node.defaultBranchRef === null) return { commits, releases };
    const head = node.defaultBranchRef?.target;
    requireData(typeof head?.id === 'string' && head.id, 'default branch commit');
    let history = head.history;
    const cursors = new Set();
    while (true) {
      requireData(Array.isArray(history?.nodes)
        && typeof history.pageInfo?.hasNextPage === 'boolean', 'commit history');
      for (const commit of history.nodes) {
        requireData(typeof commit?.messageHeadline === 'string' && isTimestamp(commit.committedDate)
          && isCount(commit.parents?.totalCount), 'commit');
        if (commits.length < 3 && commit.parents.totalCount < 2) {
          commits.push({ repo, message: commit.messageHeadline, date: commit.committedDate });
        }
      }
      if (commits.length === 3 || !history.pageInfo.hasNextPage) break;
      const cursor = history.pageInfo.endCursor;
      requireData(typeof cursor === 'string' && cursor && !cursors.has(cursor), 'commit cursor');
      cursors.add(cursor);
      const page = await graphql(`
        query MoreCommits($id: ID!, $cursor: String!) {
          node(id: $id) {
            ... on Commit {
              repository { isPrivate }
              history(first: 30, after: $cursor) { ${HISTORY} }
            }
          }
        }
      `, { id: head.id, cursor });
      requireData(page.node?.repository?.isPrivate === false, 'public commit history');
      history = page.node.history;
    }
    return { commits, releases };
  }));

  return { days, commits: activity.flatMap(repo => repo.commits), releases: activity.flatMap(repo => repo.releases) };
}

const rect = (x, y, w, h, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`;

const CRAB = [
  '....kkkkkkkkkkkkk....',
  '...khhhhhhhhhhhhhk...',
  'k..khooooooooooohk..k',
  'kokkhoookoookooohkkok',
  'khooooookoookoooooohk',
  '.kdoooooooooooooodk.',
  '..kkdddddddddddddkk..',
  '....kkkkkkkkkkkkk....',
];
const CLAW = { o: '#da7758', h: '#ffad86', d: '#a64d3e' };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function cityLabels(theme, today = new Date()) {
  const sunday = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(),
    today.getUTCDate() - today.getUTCDay());
  let labels = '';
  for (let week = 0; week < WEEK_COUNT; week++) {
    const first = new Date(sunday - (WEEK_COUNT - 1 - week) * 7 * DAY_MS);
    const last = new Date(first.getTime() + 6 * DAY_MS);
    if (first.getUTCDate() === 1 || last.getUTCMonth() !== first.getUTCMonth()) {
      labels += text(MONTHS[last.getUTCMonth()], 25 + week * 15, 10, { cell: 2, fill: theme.text });
    }
  }
  return labels;
}

export function renderCity(themeName, data) {
  const t = THEMES[themeName];
  const night = themeName === 'dark';
  const colors = night ? {
    sky: ['#101630', '#172247', '#25335b'], far: '#273555',
    buildings: ['#19213c', '#222c49', '#303b59'], window: '#0e152b',
    lights: ['#e6a45c', '#f6bb6d', '#ffd586', '#fff0bc'], pavement: '#333748', curb: '#626b80',
  } : {
    sky: ['#639ac9', '#86bcdf', '#eac0a1'], far: '#a68f9d',
    buildings: ['#415873', '#4c6680', '#566f87'], window: '#28394e',
    lights: ['#f6b267', '#ffc779', '#ffda86', '#fff0b6'], pavement: '#bf9a83', curb: '#f5cb9f',
  };
  let body = rect(0, 0, 846, 260, t.out);
  colors.sky.forEach((color, index) => { body += rect(5, 5 + index * 65, 836, 65, color); });
  body += sprite([
    '..aaa..', '.aaaaa.', 'aaaaaaa', 'aaaabaa', 'aaaaaaa', '.aabaa.', '..aaa..',
  ], { a: night ? '#fff1bd' : '#ffdb79', b: night ? '#e8d697' : '#ffc26a' }, 678, 36, 6);
  const cloud = ['....aaa.....', '..aaaaaaa...', 'aaaaaaaaaaaa', '.bbbbbbbbbb.'];
  for (const [x, y, size] of [[77, 53, 5], [300, 41, 4], [577, 66, 4], [739, 55, 5]]) {
    body += sprite(cloud, { a: night ? '#36466c' : '#fbeddf', b: night ? '#29375e' : '#e2ddd9' }, x, y, size);
  }
  let seed = 811;
  const random = modulus => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return (seed >>> 16) % modulus;
  };
  for (let x = 5; x < 841; x += 22) {
    const height = 46 + random(51);
    body += rect(x, 190 - height, Math.min(20, 841 - x), height, colors.far);
  }

  const start = 7;
  const travel = 914;
  const duration = 16;
  const wrap = (846 - start) / travel * 100;
  const style = `
@keyframes cross {
  0%,100%{transform:translateX(${start}px)}
  ${(wrap - 0.01).toFixed(2)}%{transform:translateX(846px)}
  ${wrap.toFixed(2)}%{transform:translateX(-68px)}
}
@keyframes legs {50%{transform:translateY(-2px)}}
@keyframes window-glow {0%{opacity:.84}5%,100%{opacity:.28}}
.walker{animation:cross ${duration}s linear infinite}
.window-glow{opacity:.28;animation:window-glow ${duration}s linear infinite}
.legs-a{animation:legs .28s steps(1) infinite}
.legs-b{animation:legs .28s steps(1) -.14s infinite}
`;
  for (let week = 0; week < WEEK_COUNT; week++) {
    const x = 25 + week * 15;
    const y = 145 - random(54);
    const fill = colors.buildings[random(colors.buildings.length)];
    body += rect(x, y, 15, 208 - y, fill);
    body += rect(x, y, 15, 3, t.out);
    body += rect(x + 14, y + 3, 1, 205 - y, t.out);
    for (let day = 0; day < 7; day++) {
      const windowY = y + 7 + day * 8;
      body += rect(x + 4, windowY, 7, 5, colors.window);
      const count = data.days?.[week]?.[day] ?? 0;
      if (count <= 0) continue;
      const level = count === 1 ? 0 : count <= 3 ? 1 : count <= 7 ? 2 : 3;
      const crabCenter = 34;
      const distance = (travel + x + 7.5 - start - crabCenter) % travel;
      const delay = (distance / travel - 1) * duration;
      body += rect(x + 2, windowY - 2, 11, 9, colors.lights[level],
        ` class="window-glow" style="animation-delay:${delay.toFixed(3)}s"`);
      body += rect(x + 4, windowY, 7, 5, colors.lights[level],
        ' class="lit-window"');
    }
  }

  body += rect(5, 208, 836, 35, colors.pavement) + rect(5, 208, 836, 3, colors.curb)
    + rect(5, 243, 836, 4, colors.curb) + rect(5, 247, 836, 8, t.panel);
  for (let x = 12; x < 825; x += 32) body += rect(x, 234, 16, 2, colors.curb);
  const tree = ['..ggg..', '.ghggg.', 'ghggddg', 'gggdddg', '.gdddg.', '...b...', '...b...', '..bbb..'];
  for (const x of [56, 741]) {
    body += sprite(tree, { g: '#34775f', h: '#6aa480', d: '#244e49', b: t.woodDark }, x, 173, 5);
  }
  const lamp = ['.kkkk.', 'kyyyyk', 'kyyyyk', '.kkkk.', '..kk..', '..kk..', '..kk..', '..kk..', '.kkkk.'];
  for (const x of [166, 418, 665]) {
    body += sprite(lamp, { k: t.out, y: night ? '#ffe3a1' : '#ffe7b9' }, x, 173, 4);
  }
  body += cityLabels(t);

  const crabPalette = { ...CLAW, k: t.out };
  body += `<g transform="translate(0 214)"><g class="walker" transform="translate(${start} 0)"><g transform="scale(1.6)">` +
    '<g class="legs-a">' + sprite(['.d.....d.....d.', '.k.....k.....k.'], crabPalette, 4, 14, 2) + '</g>' +
    '<g class="legs-b">' + sprite(['....d.....d.....d', '....k.....k.....k'], crabPalette, 4, 14, 2) + '</g>' +
    sprite(CRAB, crabPalette, 0, 0, 2) + '</g></g></g>';
  return svg({
    width: 846, height: 260, title: 'Contribution city',
    desc: 'A pixel crab walks past 53 buildings. Each building has seven windows, one for each day of the week. Lit windows mark days with GitHub contributions.',
    style, body,
  });
}

const COMMIT_ICON = ['...iii...', '..i...i..', '..i...i..', 'iii...iii', '..i...i..', '..i...i..', '...iii...'];
const RELEASE_ICON = ['...iii...', '..iiiii..', '.iii.iii.', '.iiiiiii.', '..iiiii..', '..i.i.i..', '..i...i..'];

export function renderActivity(themeName, data) {
  const t = THEMES[themeName];
  const night = themeName === 'dark';
  const entries = [
    ...(data.commits ?? []).map(item => ({ ...item, label: item.message, release: false })),
    ...(data.releases ?? []).map(item => ({ ...item, label: item.tag, release: true })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  const rows = [];
  const perRepo = new Map();
  for (const entry of entries) {
    if (perRepo.get(entry.repo) === 2) continue;
    rows.push(entry);
    perRepo.set(entry.repo, (perRepo.get(entry.repo) ?? 0) + 1);
    if (rows.length === 4) break;
  }

  let body = rect(0, 0, 846, 250, t.out) + rect(5, 5, 836, 240, t.wood)
    + rect(11, 11, 824, 228, t.woodDark) + rect(16, 16, 814, 218, night ? '#73513e' : '#cc9d70');
  for (let y = 21; y < 233; y += 8) {
    for (let x = 21 + (y % 3) * 5; x < 826; x += 25) {
      body += rect(x, y + (x % 3), 3, 1, t.woodDark, ' opacity=".24"');
    }
  }
  for (const [x, y] of [[10, 10], [832, 10], [10, 236], [832, 236]]) {
    body += rect(x, y, 4, 4, t.out);
  }

  const repoX = 88;
  const repoWidth = 236;
  const columnGap = 16;
  const messageX = repoX + repoWidth + columnGap;
  const dateRight = 788;
  rows.forEach((entry, index) => {
    const y = 23 + index * 52;
    const accent = entry.release ? t.purple : t.accent;
    const repo = truncate(entry.repo, repoWidth);
    const date = entry.date.slice(0, 10);
    const dateX = dateRight - textWidth(date);
    const message = truncate(entry.label.replace(/[\u0000-\u001f\u007f]/g, ' '),
      dateX - messageX - columnGap);
    body += `<g class="entry" style="animation-delay:${index * 145}ms">`;
    body += rect(38, y + 3, 774, 46, t.woodDark) + rect(35, y, 774, 46, t.out)
      + rect(37, y + 2, 770, 42, t.panel) + rect(37, y + 2, 4, 42, accent)
      + rect(76, y + 10, 2, 26, accent, ' opacity=".36"')
      + sprite(entry.release ? RELEASE_ICON : COMMIT_ICON, { i: accent }, 50, y + 16, 2)
      + text(repo, repoX, y + 16, { fill: accent })
      + text(message, messageX, y + 16, { fill: t.text })
      + text(date, dateX, y + 16, { fill: t.muted })
      + rect(420, y - 2, 6, 5, t.out) + rect(420, y - 2, 4, 3, t.red) + '</g>';
  });

  if (!rows.length) {
    const empty = 'All quiet at the desk.';
    body += rect(244, 87, 362, 83, t.woodDark) + rect(240, 83, 362, 83, t.out)
      + rect(242, 85, 358, 79, t.panel)
      + rect(419, 80, 8, 7, t.out) + rect(419, 80, 5, 4, t.red)
      + text(empty, 423 - textWidth(empty) / 2, 118, { fill: t.text });
  }

  return svg({
    width: 846, height: 250, title: 'Recent GitHub activity',
    desc: rows.length ? rows.map(row =>
      `${row.date.slice(0, 10)} ${row.repo}: ${row.label}`).join('\n') : 'All quiet at the desk.',
    style: `@keyframes pin{from{transform:translateY(-3px)}}
.entry{animation:pin .35s ease-out both}`,
    body,
  });
}
