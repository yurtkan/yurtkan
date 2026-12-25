import assert from 'node:assert/strict';
import test from 'node:test';
import { renderRoad } from '../scripts/road.mjs';

const LANES = ['outbound', 'returning'];
const THEMES = ['dark', 'light'];

function timeline(svg, lane) {
  const [, seconds] = svg.match(new RegExp(`\\.${lane}\\{animation:${lane} (\\d+)s linear infinite\\}`));
  const duration = Number(seconds);
  const keyframes = svg.split(`@keyframes ${lane}{`)[1].split('\n}')[0];
  const frames = [...keyframes.matchAll(/([\d.,%]+)\{transform:translateX\((\d+)px\)(;animation-timing-function:step-end)?\}/g)]
    .flatMap(([, percentages, x, hold]) => percentages.split(',').map(percent => ({
      time: parseFloat(percent) * duration / 100,
      x: Number(x),
      hold: Boolean(hold),
    })));
  const agents = [...svg.matchAll(new RegExp(`class="${lane}" transform="translate\\(([\\d.]+) 0\\)" style="animation-delay:-(\\d+)s"[^]*?<use href="#(\\w+)"`, 'g'))]
    .map(([, still, phase, name]) => ({ still: Number(still), phase: Number(phase), name }));
  return { agents, duration, frames };
}

function position(frames, time) {
  const next = frames.findIndex(frame => frame.time > time);
  if (next < 0) return frames.at(-1).x;
  const a = frames[next - 1];
  const b = frames[next];
  return a.hold ? a.x : a.x + (b.x - a.x) * (time - a.time) / (b.time - a.time);
}

test('road SVG is transparent, self-contained and supports reduced motion', () => {
  for (const theme of THEMES) {
    const svg = renderRoad(theme);
    assert.match(svg, /viewBox="0 0 846 96"/);
    assert.match(svg, /<title>[^<]+<\/title>\s*<desc>[^<]+<\/desc>/);
    assert.match(svg, /prefers-reduced-motion:reduce/);
    assert.doesNotMatch(svg, /<(?:script|foreignObject|text|animate\w*|set|discard)\b|\bhref="(?!#)|url\((?!#)|data:/i);
    assert.doesNotMatch(svg, /<rect x="0" y="0" width="846" height="96"/);
    assert.ok(Buffer.byteLength(svg) < 60_000);
  }
});

test('over a full loop, all four agents travel both ways with space between them', () => {
  for (const theme of THEMES) {
    const svg = renderRoad(theme);
    const [, clipX, clipWidth] = svg.match(/<clipPath id="through-doors"><rect x="(\d+)" y="0" width="(\d+)"/);
    const left = Number(clipX);
    const right = left + Number(clipWidth);
    const halfWidth = 42; // Includes feet and cargo in either direction.
    const visible = x => x + halfWidth > left && x - halfWidth < right;
    const full = x => x - halfWidth >= left && x + halfWidth <= right;
    const lanes = LANES.map(name => timeline(svg, name));
    const stillCenters = lanes.map(({ agents }) => agents.find(agent => full(agent.still))?.still);
    assert.ok(stillCenters.every(Number.isFinite) && Math.abs(stillCenters[0] - stillCenters[1]) >= 2 * halfWidth - 6);
    for (const { agents, duration, frames } of lanes) {
      assert.equal(duration, 32);
      assert.deepEqual(agents.map(agent => agent.name).sort(), ['claude', 'codex', 'copilot', 'gemini']);
      assert.equal(position(frames, 0), position(frames, duration));
      assert.ok(agents.some(agent => full(agent.still)));
      for (const agent of agents) {
        assert.equal(position(frames, agent.phase), agent.still);
        assert.ok(Array.from({ length: 320 }, (_, i) => i / 10)
          .some(t => full(position(frames, (t + agent.phase) % duration))));
      }
    }
    for (let tick = 0; tick <= 320; tick++) {
      const t = tick / 10;
      let occupied = 0;
      for (const { agents, duration, frames } of lanes) {
        const onRoad = agents.map(agent => position(frames, (t + agent.phase) % duration))
          .filter(visible).sort((a, b) => a - b);
        occupied += onRoad.length;
        for (let i = 1; i < onRoad.length; i++) {
          assert.ok(onRoad[i] - onRoad[i - 1] - halfWidth * 2 >= 12, `${theme} at ${t}s`);
        }
      }
      assert.ok(occupied >= 1 && occupied <= 3, `${theme} at ${t}s: ${occupied} travelers`);
    }
  }
});
