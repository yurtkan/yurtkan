import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { fetchData, renderActivity, renderCity } from '../scripts/live.mjs';
import { THEMES, text } from '../scripts/lib/pixel.mjs';

const fixture = JSON.parse(await readFile(new URL('./fixtures/live.json', import.meta.url), 'utf8'));
const empty = { days: [], commits: [], releases: [] };
const token = 'mock-token';
const repo = (name, extra = {}) => ({
  id: name, name, isPrivate: false, isFork: false, owner: { login: 'yurtkan' }, ...extra,
});
const profile = (repos = []) => ({
  user: {
    contributionsCollection: {
      contributionCalendar: {
        weeks: [{ contributionDays: [{ date: '2026-12-24', contributionCount: 3 }] }],
      },
    },
    repositories: { nodes: repos },
  },
});
const commit = (messageHeadline, totalCount = 1) => ({
  messageHeadline, committedDate: '2026-12-24T18:42:00Z', parents: { totalCount },
});
const page = (nodes, endCursor = null) => ({
  nodes, pageInfo: { endCursor, hasNextPage: endCursor !== null },
});

test('fetchData requests public repositories and pages past merge commits', async () => {
  const ids = ['one', 'two', 'three', 'four', 'five', 'six'];
  const release = { tagName: 'v1.0.0', publishedAt: '2026-12-23T00:00:00Z' };
  const queries = [];
  const result = await fetchData({
    token,
    fetchImpl: async (url, options) => {
      assert.equal(url, 'https://api.github.com/graphql');
      assert.equal(options.headers.authorization, `Bearer ${token}`);
      assert.equal(options.redirect, 'error');
      const { query, variables } = JSON.parse(options.body);
      queries.push(query);
      assert.doesNotMatch(query, /\b(?:author|email)\b/);
      let data;
      if (query.includes('ProfileActivity')) {
        assert.match(query, /privacy: PUBLIC, isFork: false, ownerAffiliations: \[OWNER\]/);
        assert.match(query, /field: PUSHED_AT, direction: DESC/);
        assert.doesNotMatch(query, /restrictedContributionsCount/);
        data = profile([repo('yurtkan'), ...ids.map(id => repo(id))]);
      } else if (query.includes('RepositoryActivity')) {
        assert.deepEqual(variables.ids, ids);
        data = { nodes: ids.map((id, index) => ({
          id, isPrivate: false, latestRelease: index ? null : release,
          defaultBranchRef: index ? null : {
            target: { id: 'head', history: page([commit('Merge one', 2), commit('First')], 'after') },
          },
        })) };
      } else {
        assert.deepEqual(variables, { id: 'head', cursor: 'after' });
        data = { node: {
          repository: { isPrivate: false },
          history: page([commit('Merge two', 2), commit('Second'), commit('Root', 0), commit('Older')]),
        } };
      }
      return { ok: true, json: async () => ({ data }) };
    },
  });
  assert.equal(queries.length, 3);
  assert.equal(result.days.length, 53);
  assert.ok(result.days.every(week => week.length === 7));
  assert.deepEqual(result.days.at(-1), [0, 0, 0, 0, 3, 0, 0]);
  assert.deepEqual(result.commits.map(item => item.message), ['First', 'Second', 'Root']);
  assert.deepEqual(result.releases, [{ repo: 'one', tag: release.tagName, date: release.publishedAt }]);
});

test('fetchData handles an empty repo list and rejects incomplete or private responses', async () => {
  const mock = (data, other = {}) => async () => ({ ok: true, json: async () => ({ data, ...other }) });
  const result = await fetchData({ token, fetchImpl: mock(profile()) });
  assert.deepEqual(result.commits, []);
  assert.deepEqual(result.releases, []);
  await assert.rejects(fetchData(), /GITHUB_TOKEN is required/);
  await assert.rejects(fetchData({ token, fetchImpl: mock({ user: null }) }), /contribution weeks/);
  await assert.rejects(fetchData({
    token,
    fetchImpl: async () => ({
      ok: true,
      headers: new Headers({ 'x-oauth-scopes': 'public_repo, repo' }),
      json: async () => ({ data: profile() }),
    }),
  }), /scoped to public contribution data/);
  await assert.rejects(fetchData({ token, fetchImpl: mock(profile([repo('private', { isPrivate: true })])) }),
    /public owned repositories/);
  await assert.rejects(fetchData({ token, fetchImpl: mock({}, { errors: [{ message: token }] }) }),
    { message: 'GitHub response is missing or invalid for GraphQL data.' });
  await assert.rejects(fetchData({ token, fetchImpl: async () => { throw new Error(token); } }),
    { message: 'GitHub GraphQL request failed or returned invalid JSON.' });
});

const xmllint = spawnSync('xmllint', ['--version']);
test('both themes render valid SVG for sparse, hostile, and empty data', {
  skip: xmllint.error?.code === 'ENOENT' && 'xmllint is unavailable',
}, () => {
  for (const theme of ['dark', 'light']) {
    for (const data of [fixture, empty]) {
      const city = renderCity(theme, data);
      const desk = renderActivity(theme, data);
      assert.match(city, /viewBox="0 0 846 260"/);
      assert.match(desk, /viewBox="0 0 846 250"/);
      for (const image of [city, desk]) {
        assert.doesNotMatch(image, /<(?:script|foreignObject|text|animate)\b|\u0001|data:/i);
        const parsed = spawnSync('xmllint', ['--nonet', '--noout', '-'], { input: image, encoding: 'utf8' });
        assert.equal(parsed.status, 0, parsed.stderr);
      }
      if (data === empty) {
        assert.match(desk, /All quiet at the desk\./);
        assert.doesNotMatch(city, /class="lit-window"/);
      } else {
        assert.match(desk, /&lt;script&gt; &amp;/);
        assert.match(desk, /🦀/);
        assert.match(city, /class="lit-window"/);
        assert.equal((desk.match(/class="entry"/g) ?? []).length, 4);
        assert.ok(desk.indexOf('2026-12-24 pixel-garden: Fix') < desk.indexOf('2026-12-24 pixel-garden: v1.4.0'));
        assert.doesNotMatch(desk, /Draw the winter skyline/);
      }
    }
  }
});

test('the first frame shows activity rows, contribution lights, and the crab in both themes', () => {
  const litDays = fixture.days.flat().filter(count => count > 0).length;
  for (const theme of ['dark', 'light']) {
    const city = renderCity(theme, fixture);
    const desk = renderActivity(theme, fixture);
    for (const image of [city, desk]) {
      assert.doesNotMatch(image, /opacity\s*[:=]\s*"?0(?:\.0+)?(?=[\s;"}])|visibility\s*:\s*hidden/);
    }
    assert.equal((city.match(/<rect [^>]* class="lit-window"\/>/g) ?? []).length, litDays);
    assert.equal((city.match(/class="window-glow" style="animation-delay:-[\d.]+s"/g) ?? []).length, litDays);
    assert.match(city, /0%,100%\{transform:translateX\(7px\)\}/);
    assert.match(city, /class="walker" transform="translate\(7 0\)"><g transform="scale\(1\.6\)"/);
    assert.equal((desk.match(/class="entry"/g) ?? []).length, 4);
    assert.match(desk, /@keyframes pin\{from\{transform:translateY\(-3px\)\}\}/);
  }
});

test('activity text keeps a 16 px gap before the date and a fixed message column', () => {
  const commits = [
    { repo: 'utaa_ecampus_backend', date: '2026-11-11T00:00:00Z' },
    { repo: 'a_repository_name_that_exceeds_the_column', date: '2026-08-28T00:00:00Z' },
  ].map(entry => ({ ...entry, message: 'A long commit message '.repeat(12) }));
  for (const theme of ['dark', 'light']) {
    const svg = renderActivity(theme, { commits });
    const rows = [...svg.matchAll(/<g class="entry"[^>]*>([\s\S]*?)<\/g>/g)];
    assert.equal(rows.length, commits.length);
    assert.ok(rows[0][1].includes(text(commits[0].repo, 88, 39, { fill: THEMES[theme].accent })));

    const bounds = path => {
      const runs = [...path.matchAll(/M(\d+) \d+h(\d+)v/g)];
      assert.ok(runs.length > 0);
      return {
        left: Math.min(...runs.map(run => Number(run[1]))),
        right: Math.max(...runs.map(run => Number(run[1]) + Number(run[2]))),
      };
    };
    const dateStarts = [];
    for (const [, row] of rows) {
      const [repo, message, date] = [...row.matchAll(/<path [^>]*d="([^"]+)"\/>/g)]
        .map(([, path]) => bounds(path));
      assert.equal(message.left, 340);
      assert.ok(message.left - repo.right >= 16);
      assert.ok(date.left - message.right >= 16);
      assert.equal(date.right, 788);
      dateStarts.push(date.left);
    }
    assert.notEqual(...dateStarts);
  }
});

const crabPath = fileURLToPath(new URL('../scripts/crab-stl.mjs', import.meta.url));

test('the offline STL CLI emits a closed outward-facing mesh and updates only the marked block', async t => {
  const root = await mkdtemp(join(tmpdir(), 'crab-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const permission = process.allowedNodeEnvironmentFlags.has('--permission')
    ? '--permission' : '--experimental-permission';
  const run = (...args) => spawnSync(process.execPath, [
    permission, '--allow-fs-read=*', `--allow-fs-write=${root}/*`, crabPath, ...args,
  ], { encoding: 'utf8' });

  const rendered = run();
  assert.equal(rendered.status, 0, rendered.stderr);
  const stl = rendered.stdout;
  assert.match(stl, /^solid pixel_crab\n[\s\S]+\nendsolid pixel_crab\n$/);
  assert.ok(Buffer.byteLength(stl) < 40_000);
  const edges = new Map();
  let volume = 0;
  for (const facet of stl.matchAll(/facet normal ([^\n]+)\nouter loop\n((?:vertex [^\n]+\n){3})endloop\nendfacet/g)) {
    const normal = facet[1].split(' ').map(Number);
    const vertices = Array.from(facet[2].matchAll(/vertex ([^\n]+)/g), match => match[1].split(' ').map(Number));
    const [a, b, c] = vertices;
    const [u, v, w] = b.map((n, i) => n - a[i]);
    const [x, y, z] = c.map((n, i) => n - a[i]);
    const cross = [v * z - w * y, w * x - u * z, u * y - v * x];
    assert.deepEqual(cross.map(n => Math.sign(n) || 0), normal);
    volume += a.reduce((sum, coordinate, axis) => sum + coordinate * cross[axis], 0) / 6;
    for (let i = 0; i < 3; i++) {
      const start = vertices[i].join(',');
      const end = vertices[(i + 1) % 3].join(',');
      const key = [start, end].sort().join('|');
      const edge = edges.get(key) ?? { count: 0, balance: 0 };
      edge.count++;
      edge.balance += start < end ? 1 : -1;
      edges.set(key, edge);
    }
  }
  assert.ok(volume > 0 && edges.size > 0);
  assert.ok([...edges.values()].every(edge => edge.count === 2 && edge.balance === 0));

  const path = join(root, 'README.md');
  const original = 'before\n<!-- crab:start -->\nold\n<!-- crab:end -->\nafter\n';
  await writeFile(path, original);
  const write = run('--write', path);
  assert.equal(write.status, 0, write.stderr);
  assert.equal(await readFile(path, 'utf8'), original.replace('old', `\n\`\`\`stl\n${stl}\`\`\`\n`));
  await writeFile(path, 'missing markers');
  assert.equal(run('--write', path).status, 1);
  assert.equal(await readFile(path, 'utf8'), 'missing markers');
});
