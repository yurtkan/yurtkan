// Shared room of the desk scene: 212 x 100 cells of 4 px, drawn once and cut at cell 106.
import { THEMES } from './lib/pixel.mjs';
import { renderPaddock } from './desk-paddock.mjs';
import { renderGlasir } from './desk-glasir.mjs';

const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

// Local cell coordinates 0..105 for each half; the caller wraps it in scale(4).
function room(theme, half) {
  const t = THEMES[theme], dark = theme === 'dark', from = half === 'right' ? 106 : 0;
  const cut = (x, y, w, h, fill) => {
    const a = Math.max(x, from), b = Math.min(x + w, from + 106);
    return b > a ? rect(a - from, y, b - a, h, fill) : '';
  };
  let art = cut(0, 0, 212, 100, dark ? '#1c2336' : '#ead2ad');
  for (let x = 10; x < 212; x += 16) art += cut(x, 0, 8, 75, dark ? '#202940' : '#f0dbba');
  art += cut(0, 74, 212, 2, dark ? '#151a2a' : '#ba8e68') + cut(0, 76, 212, 24, t.out);
  art += cut(0, 77, 212, 13, dark ? '#795035' : '#cc9162') + cut(0, 77, 212, 1, dark ? '#956644' : '#dfae7d');
  art += cut(0, 90, 212, 1, dark ? '#ae7750' : '#ebbb87') + cut(0, 91, 212, 6, t.wood) + cut(0, 97, 212, 2, t.woodDark);
  for (const [x, y, w] of [[4, 80, 21], [70, 81, 16], [98, 86, 18], [118, 80, 9], [189, 86, 18], [194, 81, 13], [6, 94, 15], [60, 94, 20], [102, 95, 14], [196, 94, 12]]) {
    art += cut(x, y, w, 1, dark ? '#8b5e40' : '#d69d6d');
  }
  return art;
}

// Outer frame only; drawn last. No line on the seam.
function frame(theme, half) {
  const c = THEMES[theme].out;
  return rect(0, 0, 106, 1, c) + rect(0, 99, 106, 1, c) + rect(half === 'right' ? 105 : 0, 0, 1, 100, c);
}

export function renderDesk(theme) {
  return {
    left: renderPaddock(theme, room(theme, 'left'), frame(theme, 'left')),
    right: renderGlasir(theme, room(theme, 'right'), frame(theme, 'right')),
  };
}
