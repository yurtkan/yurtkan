import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

// Each box lists opposite corners in millimeters. The face points toward -Y.
const BOXES = [
  [[-12, -4, 4], [12, 4, 12]],   // shell
  [[-9, -4, 0], [-6, 4, 4]],    // feet
  [[-4, -4, 0], [-1, 4, 4]],
  [[1, -4, 0], [4, 4, 4]],
  [[6, -4, 0], [9, 4, 4]],
  [[-15, -4, 6], [-12, 4, 10]], // arms
  [[12, -4, 6], [15, 4, 10]],
  [[-18, -4, 6], [-15, 4, 12]], // claws
  [[15, -4, 6], [18, 4, 12]],
  [[-6, -6, 8], [-4, -4, 11]],  // raised eyes
  [[4, -6, 8], [6, -4, 11]],
];

export function renderCrabSTL() {
  const axes = [0, 1, 2].map(axis =>
    [...new Set(BOXES.flatMap(box => box.map(corner => corner[axis])))].sort((a, b) => a - b));
  const cells = new Map();
  for (const [min, max] of BOXES) {
    const first = min.map((value, axis) => axes[axis].indexOf(value));
    const last = max.map((value, axis) => axes[axis].indexOf(value));
    for (let x = first[0]; x < last[0]; x++) {
      for (let y = first[1]; y < last[1]; y++) {
        for (let z = first[2]; z < last[2]; z++) {
          const cell = [x, y, z];
          cells.set(cell.join(','), cell);
        }
      }
    }
  }

  // Emit only exposed faces, with shared vertex positions across adjacent boxes.
  const lines = ['solid pixel_crab'];
  for (const cell of cells.values()) {
    for (const axis of [0, 1, 2]) {
      const u = (axis + 1) % 3;
      const v = (axis + 2) % 3;
      for (const direction of [-1, 1]) {
        const neighbor = [...cell];
        neighbor[axis] += direction;
        if (cells.has(neighbor.join(','))) continue;

        const normal = [0, 0, 0];
        normal[axis] = direction;
        const corners = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([du, dv]) => {
          const corner = [...cell];
          corner[axis] += Number(direction > 0);
          corner[u] += du;
          corner[v] += dv;
          return corner.map((index, dimension) => axes[dimension][index]).join(' ');
        });
        if (direction < 0) corners.reverse();
        for (const triangle of [[0, 1, 2], [0, 2, 3]]) {
          lines.push(`facet normal ${normal.join(' ')}`, 'outer loop',
            ...triangle.map(index => `vertex ${corners[index]}`), 'endloop', 'endfacet');
        }
      }
    }
  }
  lines.push('endsolid pixel_crab', '');
  return lines.join('\n');
}

async function main() {
  const { values } = parseArgs({ options: { write: { type: 'string' } } });
  const stl = renderCrabSTL();
  if (values.write === undefined) {
    process.stdout.write(stl);
    return;
  }

  const source = await readFile(values.write, 'utf8');
  const start = '<!-- crab:start -->';
  const end = '<!-- crab:end -->';
  const from = source.indexOf(start);
  const to = source.indexOf(end);
  if (from < 0 || to < from + start.length || source.lastIndexOf(start) !== from
    || source.lastIndexOf(end) !== to) {
    throw new Error('Expected one ordered pair of crab markers.');
  }
  const newline = source.includes('\r\n') ? '\r\n' : '\n';
  const block = ['','', '```stl', stl.trimEnd(), '```', '', ''].join('\n').replaceAll('\n', newline);
  await writeFile(values.write, source.slice(0, from + start.length) + block + source.slice(to));
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    await main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
