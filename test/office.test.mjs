import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { renderOffice } from '../scripts/office.mjs';

const themes = ['dark', 'light'];
const modes = [null, 'coffee', 'cats', 'party', 'lights'];
const hasXmlLint = spawnSync('xmllint', ['--version']).error?.code !== 'ENOENT';

for (const theme of themes) {
  for (const mode of modes) {
    const name = `${theme} / ${mode ?? 'normal'}`;
    test(`${name} stays within the SVG profile`, () => {
      const image = renderOffice(theme, mode);
      assert(Buffer.byteLength(image) <= 200_000);
      assert.match(image, /width="846" height="552" viewBox="0 0 846 552"/);
      assert.match(image, /role="img"/);
      assert.match(image, /<title>&lt;Get back to Code! \/&gt;<\/title>/);
      assert.match(image, /<desc>[^<]+<\/desc>/);
      assert.match(image, /@media \(prefers-reduced-motion:reduce\)/);
      assert.match(image, /\.blink,\.hand-rest,\.phase-bubble\{opacity:0\}/);
      assert.match(image, /\.approval-arm,\.human-pass,\.bubble-copilot\{opacity:1\}/);
      assert.doesNotMatch(image, /@keyframes (?:card|phase-\w+|active\d)\b|class="card"/);
      assert.doesNotMatch(image, /<(?:script|foreignObject|text|animate\w*|set)\b|\son\w+=/i);
      assert.doesNotMatch(image, /(?:href|src)="(?!#)|url\((?!#)|@import|data:/i);
    });

    test(`${name} parses as XML`, { skip: !hasXmlLint }, () => {
      const result = spawnSync('xmllint', ['--noout', '-'], { input: renderOffice(theme, mode), encoding: 'utf8' });
      assert.equal(result.status, 0, result.error?.message ?? result.stderr);
    });
  }
}

test('each visitor mode keeps the normal office and adds its own treatment', () => {
  for (const theme of themes) {
    const normal = renderOffice(theme, null);
    const coffee = renderOffice(theme, 'coffee');
    const cats = renderOffice(theme, 'cats');
    const party = renderOffice(theme, 'party');
    const lights = renderOffice(theme, 'lights');

    for (const image of [normal, coffee, cats, party, lights]) {
      assert.match(image, /id="sign"/);
      assert.match(image, /id="scr"/);
      assert.deepEqual([...image.matchAll(/class="phase-bubble bubble-(\w+)"/g)].map(match => match[1]),
        ['claude', 'codex', 'gemini', 'copilot']);
    }
    const steamMugs = image => (image.match(/class="steam-(?:one|two)"/g) ?? []).length;
    assert.equal(steamMugs(normal), 2);
    assert.equal(steamMugs(coffee), 6);
    assert.equal((cats.match(/class="visitor-tail-\d-a"/g) ?? []).length, 5);
    assert.match(party, /id="disco-clip"/);
    assert.match(party, /@keyframes disco-spin/);
    assert.match(party, /@keyframes confetti/);
    assert.match(lights, /mask="url\(#power-cut\)"/);
    assert.match(lights, /@keyframes candle/);
    assert.doesNotMatch(normal, /visitor-tail-|disco-|power-cut/);
  }
  assert.equal(renderOffice('dark'), renderOffice('dark', null));
  assert.throws(() => renderOffice('neon'), /Unknown office theme/);
  assert.throws(() => renderOffice('dark', 'flash'), /Unknown office mode/);
});

test('the icon bubbles take turns and Claude is visible on the first frame', () => {
  const image = renderOffice('dark');
  const phases = ['claude', 'codex', 'gemini', 'copilot'];
  const stops = phases.map(phase => {
    const frames = image.match(new RegExp(`@keyframes bubble-${phase}\\{([^\\n]+)\\}`))[1];
    return [...frames.matchAll(/([\d.]+)%\{opacity:([01]);/g)].map(([, pct, opacity]) => [+pct, +opacity]);
  });

  for (const time of [0, 24, 24.9, 25, 49.9, 50, 74.9, 75, 99.9]) {
    const visible = phases.filter((_, i) => stops[i].findLast(([pct]) => pct <= time)[1]);
    assert.deepEqual(visible, [phases[Math.floor(time / 25)]], `visible at ${time}%`);
  }
  assert.match(image, /@keyframes bubble-claude\{0%\{opacity:1;transform:translate\(0px,0px\)/);
});

test('the sign measures the marker gaps independently of the words', () => {
  for (const theme of themes) {
    const image = renderOffice(theme);
    const sign = image.match(/<g id="sign">(.+?)<\/g>/)[1];
    const bounds = [...sign.matchAll(/d="([^"]+)"/g)].map(([, path]) => {
      const runs = [...path.matchAll(/M(\d+) \d+h(\d+)v4/g)];
      return {
        left: Math.min(...runs.map(([, x]) => +x)),
        right: Math.max(...runs.map(([, x, width]) => +x + +width)),
      };
    });
    assert.equal(bounds.length, 6);
    assert.deepEqual(bounds.slice(1).map(({ left }, i) => left - bounds[i].right), [8, 16, 16, 16, 16]);
    if (theme === 'dark') {
      assert.match(image, /filter="url\(#sign-halo\)"[^>]*><rect [^>]+stroke="#22d3ee" stroke-width="4"/);
    }
  }
});
