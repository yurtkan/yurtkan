import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { renderDesk } from '../scripts/desk.mjs';

const SECONDS = 18;
const EPSILON = 0.000001;
const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const plus = ([x, y], [dx, dy]) => [x + dx, y + dy];
const number = '-?[\\d.]+';
const still = [0, 0];
const missingXmlLint = spawnSync('xmllint', ['--version']).error?.code === 'ENOENT';

function keyframes(svg) {
  const result = new Map();
  for (const [, name, body] of svg.matchAll(/@keyframes ([\w-]+)\{((?:[^{}]+\{[^{}]*\})+)\}/g)) {
    const frames = [...body.matchAll(/([^{}]+)\{([^{}]+)\}/g)].flatMap(([, selectors, css]) => {
      const opacity = Number(css.match(/opacity:([\d.]+)/)?.[1] ?? 1);
      const translate = css.match(new RegExp(`transform:translate\\((${number})px,(${number})px\\)`));
      const offset = translate ? translate.slice(1).map(Number) : still;
      return selectors.split(',').map(value => ({
        percent: Number.parseFloat(value), opacity, offset,
      }));
    }).sort((a, b) => a.percent - b.percent);
    assert.equal(frames[0].percent, 0, name);
    assert.equal(frames.at(-1).percent, 100, name);
    result.set(name, frames);
  }
  return result;
}

function sample(frames, percent) {
  return frames.findLast(key => key.percent <= percent + EPSILON);
}

function readUses(fragment) {
  return [...fragment.matchAll(/<use href="#([^"]+)" x="([^"]+)" y="([^"]+)"\/>/g)]
    .map(([, id, x, y]) => ({ id, point: [Number(x), Number(y)] }));
}

function readPoses(svg) {
  return [...svg.matchAll(/<g id="(r-p\d+)" class="r-toggle r-pose"[^>]*>((?:<use [^>]+\/>)+)<\/g>/g)]
    .map(([, id, art]) => {
      const [first, second, claw, elbow, wrist, ...payload] = readUses(art);
      const clawParts = claw.id.match(/^r-c(-?\d+)_(-?\d+)_([01])$/);
      assert.ok(clawParts, id);
      const [, dx, dy, closed] = clawParts;
      const tip = plus(claw.point, [Number(dx) / 2, Number(dy) / 2]);
      assert.deepEqual(claw.point, wrist.point);
      assert.equal(elbow.id, 'r-elbow');
      assert.equal(wrist.id, 'r-joint');
      assert.equal(first.id, `r-l${elbow.point[0] - first.point[0]}_${elbow.point[1] - first.point[1]}`);
      assert.deepEqual(second.point, elbow.point);
      assert.equal(second.id, `r-l${wrist.point[0] - second.point[0]}_${wrist.point[1] - second.point[1]}`);
      const bird = payload.at(-1);
      assert.match(bird.id, /^r-blue(?:-wing)?$/);
      const birdArt = svg.match(new RegExp(`<g id="${bird.id}">([^]*?)</g>`))[1];
      const foot = birdArt.match(/M(0) (-4)h1v1H0Z/);
      assert.ok(foot);
      const footBottom = plus(bird.point, [Number(foot[1]), Number(foot[2]) + 1]);
      const bearing = svg.match(/<g id="r-joint"><path d="M(-?\d+) (-?\d+)/);
      assert.deepEqual(footBottom, plus(wrist.point, [0, Number(bearing[2])]), id);
      const leaf = closed === '1' ? payload[0] : undefined;
      assert.equal(payload.length, leaf ? 2 : 1);
      if (leaf) {
        assert.equal(leaf.id, 'r-leaf');
        assert.ok(length(tip, leaf.point) <= 1, id);
      }
      return { id, base: first.point, elbow: elbow.point, wrist: wrist.point, tip, leaf };
    });
}

function readLayers(svg) {
  const place = new Map();
  for (const [, x, y, id, art] of svg.matchAll(/(?:<g transform="translate\(([-\d.]+) ([-\d.]+)\)">)?<g id="(r-(?:seat|fall|stock)\d+)" class="r-toggle[^"]*"[^>]*>(<use [^>]+\/>)/g)) {
    const [leaf] = readUses(art);
    place.set(id, x === undefined ? leaf.point : plus(leaf.point, [Number(x), Number(y)]));
  }
  return place;
}

function visiblePose(poses, keys, percent) {
  const visible = poses.filter(pose => sample(keys.get(pose.id), percent).opacity === 1);
  assert.equal(visible.length, 1, `Visible arm frames at ${percent}%`);
  return visible[0];
}

function checkLeafLayers(svg, keys, layers) {
  for (const [id, point] of layers) {
    const frames = keys.get(id);
    assert.ok(frames, id);
    for (const state of frames) {
      const [x, y] = plus(point, state.offset);
      assert.ok(x - 2 >= 1 && x + 2 <= 105 && y - 1.5 >= 2 && y + 1.5 <= 99, id);
    }
    const fallbackVisible = svg.match(new RegExp(`<g id="${id}"[^>]*>`))[0].includes('opacity="1"');
    assert.equal(fallbackVisible, frames[0].opacity === 1, id);
  }
}

function checkSlotStems(svg, layers, inCanopy) {
  const polyline = id => {
    const points = svg.match(new RegExp(`<polyline id="${id}" points="([^"]+)"`));
    assert.ok(points, `Missing ${id}`);
    return points[1].split(' ').map(point => point.split(',').map(Number));
  };
  const branch = polyline('r-twig');
  assert.ok(inCanopy(branch[0]), 'The twig must start inside the canopy');
  for (let i = 0; i < 4; i++) {
    const [root, ...stem] = polyline(`r-stem${i}`);
    assert.ok(stem.length, `Slot ${i} has no stem`);
    assert.ok(branch.slice(1).some((end, segment) => {
      const start = branch[segment];
      return length(start, root) + length(root, end) <= length(start, end) + EPSILON;
    }), `Slot ${i} stem does not touch the twig`);
    assert.deepEqual(stem.at(-1), plus(layers.get(`r-seat${i}`), [-2, 1.5]),
      `Slot ${i} stem does not touch the leaf tip`);
  }
  assert.ok(svg.indexOf('id="r-twig"') < svg.indexOf('id="r-p0"'), 'The twig belongs behind the arm');
}

function verifyArm(svg) {
  assert.match(svg, /animation-duration:18s/);
  assert.match(svg, /animation-timing-function:step-end/);
  assert.match(svg, /prefers-reduced-motion:reduce\)\{\.r-toggle\{animation:none/);
  assert.doesNotMatch(svg, /<(?:script|foreignObject|text|animate\w*|desc|set)\b|\bhref="(?!#)|\bdata:|rotate\(/i);

  const keys = keyframes(svg);
  const poses = readPoses(svg);
  const layers = readLayers(svg);
  assert.ok(poses.length > 50);
  assert.equal(layers.size, 12);
  const at = percent => visiblePose(poses, keys, percent);
  const base = [93, 74];
  const foliage = svg.match(/<clipPath id="r-canopy">([^]*?)<\/clipPath>/)[1];
  const crownRows = [...foliage.matchAll(/M(\d+) (\d+)h(\d+)v1H\d+Z/g)]
    .map(match => match.slice(1).map(Number));
  assert.ok(crownRows.length > 0);
  const inCanopy = ([x, y]) => crownRows.some(([left, top, wide]) =>
    x >= left && x < left + wide && y >= top && y < top + 1);
  checkSlotStems(svg, layers, inCanopy);
  assert.match(svg, /<use href="#r-joint" x="93" y="74"\/>/);
  for (const { id, base: anchor, elbow, wrist, tip, leaf } of poses) {
    assert.deepEqual(anchor, base, id);
    assert.ok(Math.abs(length(base, elbow) - Math.hypot(3, 30)) <= .75, id);
    assert.ok(Math.abs(length(elbow, wrist) - Math.hypot(6, 19)) <= .75, id);
    assert.ok(elbow[0] > wrist[0] && elbow[0] <= 102, id);
    assert.ok(wrist[0] - 4 >= 1 && wrist[0] + 4 <= 104 && wrist[1] - 9 >= 2 && wrist[1] + 3 <= 98, id);
    assert.ok(tip[0] - 4 >= 1 && tip[0] + 4 <= 104 && tip[1] - 4 >= 2 && tip[1] + 4 <= 98, id);
    assert.equal(inCanopy(tip), false, `Claw crosses the canopy in ${id}`);
    assert.equal(inCanopy(wrist), false, `Wrist crosses the canopy in ${id}`);
    if (leaf) assert.deepEqual(leaf.point, tip, id);
  }

  for (let step = 0; step <= SECONDS * 20; step++) at(step * 100 / (SECONDS * 20));
  const changes = [...new Set(poses.flatMap(({ id }) => keys.get(id).map(key => key.percent)))].sort((a, b) => a - b);
  for (const [i, percent] of changes.entries()) {
    const pose = at(percent);
    if (i === 0) continue;
    const previous = at(changes[i - 1]);
    assert.ok(length(pose.wrist, previous.wrist) <= 5, `Wrist jump ${previous.id} → ${pose.id} at ${percent}%`);
    assert.ok(length(pose.elbow, previous.elbow) <= 5, `Elbow jump ${previous.id} → ${pose.id} at ${percent}%`);
    assert.ok(length(pose.tip, previous.tip) <= 5.75, `Grip jump ${previous.id} → ${pose.id} at ${percent}%`);
  }

  const fallback = poses.filter(({ id }) =>
    svg.match(new RegExp(`<g id="${id}"[^>]*>`))[0].includes('opacity="1"'));
  assert.deepEqual(fallback, [at(0)]);
  assert.deepEqual(at(0), at(100));
  assert.equal([...keys.values()].every(frames =>
    frames[0].opacity === frames.at(-1).opacity
      && length(frames[0].offset, frames.at(-1).offset) === 0), true);
  checkLeafLayers(svg, keys, layers);

  const stock = [...layers.keys()].filter(id => id.startsWith('r-stock'));
  const residents = percent => stock.filter(id => sample(keys.get(id), percent).opacity > 0);
  let installs = 0;
  let pickups = 0;
  let resting;
  for (const [i, percent] of changes.entries()) {
    if (i === 0) continue;
    const current = at(percent);
    const before = at(changes[i - 1]);
    if (Boolean(current.leaf) === Boolean(before.leaf)) continue;
    if (current.leaf) {
      pickups++;
      const previousStock = residents(percent - 10 * EPSILON);
      const remaining = residents(percent);
      assert.equal(remaining.length, previousStock.length - 1);
      const removed = previousStock.filter(id => !remaining.includes(id));
      assert.equal(removed.length, 1);
      const location = plus(layers.get(removed[0]), sample(keys.get(removed[0]), percent - 10 * EPSILON).offset);
      assert.deepEqual(current.tip, location);
      assert.deepEqual(before.tip, location);
    } else {
      const slot = `r-seat${installs}`;
      assert.deepEqual(current.tip, layers.get(slot));
      assert.deepEqual(before.tip, layers.get(slot));
      const [, filled, emptied] = keys.get(slot);
      assert.equal(filled.percent, percent);
      const empty = keys.get(`r-empty${installs}`);
      assert.equal(sample(empty, percent).opacity, 0);
      assert.equal(sample(empty, emptied.percent).opacity, 1);
      const fall = `r-fall${installs}`;
      const start = keys.get(fall).find(key => key.opacity > 0);
      assert.equal(emptied.percent, start.percent);
      assert.deepEqual(plus(layers.get(fall), start.offset), layers.get(slot));
      resting ??= at(start.percent);
      assert.equal(resting.leaf, undefined);
      for (const state of keys.get(fall).filter(key => key.opacity > 0)) {
        assert.equal(at(state.percent), resting);
      }
      installs++;
    }
  }
  assert.equal(installs, 4);
  assert.equal(pickups, 4);
}

for (const theme of ['dark', 'light']) {
  const scenes = renderDesk(theme);
  for (const [side, svg] of Object.entries(scenes)) {
    test(`${theme} ${side} uses standalone, bounded SVG markup`, () => {
      assert.match(svg, /<svg\b[^>]*\bviewBox="0 0 424 400"/);
      assert.match(svg, /<title>[^<]+<\/title>/);
      assert.ok(Buffer.byteLength(svg) < 110_000);
      assert.match(svg, /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/);
      assert.doesNotMatch(svg, /<(?:script|foreignObject|text|animate\w*|image|set)\b|\bdata:/i);
      for (const [, , href] of svg.matchAll(/\bhref\s*=\s*(["'])(.*?)\1/gi)) {
        assert.match(href, /^#[\w-]+$/);
      }
    });

    test(`${theme} ${side} is well-formed XML`, { skip: missingXmlLint && 'xmllint is not installed' }, () => {
      const xml = spawnSync('xmllint', ['--nonet', '--noout', '-'], { input: svg, encoding: 'utf8' });
      assert.ifError(xml.error);
      assert.equal(xml.status, 0, xml.stderr);
    });
  }

  test(`${theme} robot arm preserves its joints, leaf handoffs and seamless loop`, () => {
    verifyArm(scenes.right);
  });
}
