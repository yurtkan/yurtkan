import assert from 'node:assert/strict';
import test from 'node:test';
import { renderHeadings } from '../scripts/headings.mjs';
import { textWidth } from '../scripts/lib/pixel.mjs';

const WORK = 'Currently working on';
const specs = {
  'heading-work-dark.svg': { height: 84, title: WORK },
  'heading-work-light.svg': { height: 84, title: WORK },
};

function bounds(svg, id) {
  const group = svg.match(new RegExp(`<g id="${id}">([^]*?)</g>`));
  assert.ok(group, id);
  const runs = [...group[1].matchAll(/M(\d+) (\d+)h(\d+)v(\d+)h-\d+Z/g)];
  assert.ok(runs.length > 0, id);
  const cells = runs.map(match => match.slice(1).map(Number));
  return {
    left: Math.min(...cells.map(([x]) => x)),
    right: Math.max(...cells.map(([x, , width]) => x + width)),
    top: Math.min(...cells.map(([, y]) => y)),
    bottom: Math.max(...cells.map(([, y, , height]) => y + height)),
  };
}

test('emits the work heading in both themes as self-contained SVGs', () => {
  const headings = renderHeadings();
  assert.deepEqual(Object.keys(headings).sort(), Object.keys(specs).sort());
  for (const [file, { height, title }] of Object.entries(specs)) {
    const svg = headings[file];
    assert.match(svg, new RegExp(`viewBox="0 0 846 ${height}"`), file);
    assert.match(svg, new RegExp(`<title>${title}</title>`), file);
    assert.match(svg, new RegExp(`<rect x="0" y="0" width="846" height="${height}" fill="#[0-9a-f]{6}"/>`), file);
    assert.doesNotMatch(svg, /<(?:script|foreignObject|text|animate\w*|set|discard)\b|\bhref="(?!#)|url\((?!#)|data:/i, file);
    assert.match(svg, /prefers-reduced-motion:reduce/, file);
    assert.ok(Buffer.byteLength(svg) < 20_000, file);
  }
});

test('bitmap text fits inside the panel and leaves space before the end decoration', () => {
  const headings = renderHeadings();
  for (const [file, { height, title }] of Object.entries(specs)) {
    const svg = headings[file];
    const label = bounds(svg, 'heading-label');
    assert.equal(label.right - label.left, textWidth(title, { cell: 4 }), file);
    assert.ok(label.left >= 96 && label.right < 764, file);
    assert.ok(label.top >= 16 && label.bottom < height - 16, file);

  }
});
