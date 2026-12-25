import assert from 'node:assert/strict';
import test from 'node:test';
import { esc, sprite, svg, text, textWidth, THEMES, truncate } from '../scripts/lib/pixel.mjs';

test('bitmap covers printable ASCII and Turkish letters', () => {
  const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(i + 32));
  const options = { fill: '#fff' };
  const fallback = text('?', 0, 0, options);
  for (const char of [...ascii, ...'ÇçĞğİıÖöŞşÜü']) {
    assert(textWidth(char) > 0, char);
    if (char !== '?') assert.notEqual(text(char, 0, 0, options), fallback, char);
    if (char !== ' ') assert.match(text(char, 0, 0, options), /d="M/, char);
  }
  assert.equal(text('🙂', 0, 0, options), fallback);
  assert.equal(text('G\u0306', 0, 0, options), text('Ğ', 0, 0, options));
  assert(textWidth('WWW') > textWidth('III'));
  assert.equal(textWidth('ABC', { cell: 4 }), textWidth('ABC') * 2);
  assert.equal(textWidth(''), 0);
});

test('XML escape preserves legal Unicode and drops forbidden code points', () => {
  assert.equal(esc('<&>"\'\n\t\r\u0000\u000b\ufffe\ud800🌱'), '&lt;&amp;&gt;&quot;&apos;\n\t\r🌱');
  const output = svg({ width: 32, height: 24, title: '<script>', desc: 'A & B', body: '' });
  assert.match(output, /role="img"/);
  assert.match(output, /<title>&lt;script&gt;<\/title>/);
  assert.match(output, /<desc>A &amp; B<\/desc>/);
  assert.match(output, /prefers-reduced-motion/);
});

test('truncate fits the width by bitmap cells, with a complete suffix', () => {
  assert.equal(truncate('Hello', textWidth('Hello')), 'Hello');
  assert.equal(truncate('Hello office', textWidth('Hell...')), 'Hell...');
  assert.equal(truncate('WIDE', textWidth('...')), '...');
  assert.equal(truncate('WIDE', textWidth('...') - 1), '');
  const options = { cell: 3 };
  const bound = textWidth('İş...', options);
  assert.equal(truncate('İş görüşmesi', bound, options), 'İş...');
  assert(textWidth(truncate('🙂 hello everyone', 24), {}) <= 24);
});

test('sprite merges horizontal runs and supports offsets and cell sizes', () => {
  assert.equal(sprite(['.aa', 'a.b'], { a: '#123', b: '#456' }, 2, 4, 2),
    '<rect x="4" y="4" width="4" height="2" fill="#123"/>' +
    '<rect x="2" y="6" width="2" height="2" fill="#123"/>' +
    '<rect x="6" y="6" width="2" height="2" fill="#456"/>');
  assert.throws(() => sprite(['a'], {}), /Unknown sprite color/);
  for (const theme of Object.values(THEMES)) {
    for (const key of ['bg', 'panel', 'out', 'wall', 'text', 'muted', 'accent', 'warm', 'wood', 'woodDark', 'green', 'red', 'blue', 'purple']) {
      assert.match(theme[key], /^#[\da-f]{6}$/i);
    }
  }
});
