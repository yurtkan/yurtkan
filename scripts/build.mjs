import { lstat, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { renderCards } from './cards.mjs';
import { renderDesk } from './desk.mjs';
import { renderHeadings } from './headings.mjs';
import { fetchData, renderActivity, renderCity } from './live.mjs';
import { renderOffice } from './office.mjs';
import { renderRoad } from './road.mjs';
import { nextState, parseCommand } from './visitor.mjs';

async function readState(path) {
  if (!path) return null;
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT' || error instanceof SyntaxError) return null;
    throw error;
  }
}

async function publishDirectory(out, files) {
  await mkdir(dirname(out), { recursive: true });
  const staging = await mkdtemp(join(dirname(out), '.office-build-'));
  const next = join(staging, 'next');
  const previous = join(staging, 'previous');
  let hasBackup = false;
  let preserveBackup = false;

  try {
    await mkdir(next);
    for (const [filename, content] of Object.entries(files)) {
      await writeFile(join(next, filename), content, { flag: 'wx' });
    }

    const existing = await lstat(out).catch((error) => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (existing) {
      if (!existing.isDirectory()) throw new Error('Output path must be a directory.');
      await rename(out, previous);
      hasBackup = true;
    }

    try {
      await rename(next, out);
    } catch (error) {
      if (hasBackup) {
        preserveBackup = true;
        await rename(previous, out);
        preserveBackup = false;
      }
      throw error;
    }
  } finally {
    if (!preserveBackup) await rm(staging, { recursive: true, force: true });
  }
}

async function build() {
  const { values } = parseArgs({
    options: {
      out: { type: 'string' },
      state: { type: 'string' },
      command: { type: 'string' },
      data: { type: 'string' },
    },
  });
  if (!values.out) throw new Error('Usage: node scripts/build.mjs --out <directory>');

  const prev = await readState(values.state);
  const data = values.data
    ? JSON.parse(await readFile(values.data, 'utf8'))
    : await fetchData({ token: process.env.GITHUB_TOKEN });
  const state = nextState(prev, parseCommand(values.command), Date.now());
  const files = {
    ...renderCards(),
    ...renderHeadings(),
    'state.json': `${JSON.stringify(state)}\n`,
  };
  for (const theme of ['dark', 'light']) {
    const desk = renderDesk(theme);
    files[`desk-paddock-${theme}.svg`] = desk.left;
    files[`desk-glasir-${theme}.svg`] = desk.right;
    files[`office-${theme}.svg`] = renderOffice(theme, state.mode);
    files[`road-${theme}.svg`] = renderRoad(theme);
    files[`city-${theme}.svg`] = renderCity(theme, data);
    files[`activity-${theme}.svg`] = renderActivity(theme, data);
  }
  await publishDirectory(resolve(values.out), files);
}

try {
  await build();
} catch (error) {
  console.error(`Office build failed: ${error.message}`);
  process.exitCode = 1;
}
