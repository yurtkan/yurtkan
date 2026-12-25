import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const buildPath = fileURLToPath(new URL('../scripts/build.mjs', import.meta.url));
const workflowPath = new URL('../.github/workflows/profile.yml', import.meta.url);

test('the CLI publishes complete fixture builds and keeps the previous output on failure', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'office-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const out = join(root, 'dist');
  const data = join(root, 'fixture.json');
  const stateFile = join(out, 'state.json');
  const run = (...args) => spawnSync(process.execPath, [buildPath, '--out', out, '--data', data, ...args], {
    encoding: 'utf8',
  });
  await writeFile(data, JSON.stringify({
    days: Array.from({ length: 53 }, () => Array(7).fill(0)),
    commits: [],
    releases: [],
  }));

  const fresh = run('--state', join(root, 'missing.json'));
  assert.equal(fresh.status, 0, fresh.stderr);
  assert.deepEqual(JSON.parse(await readFile(stateFile, 'utf8')), { mode: null, until: null });

  await writeFile(stateFile, '{ corrupt');
  const repaired = run('--state', stateFile);
  assert.equal(repaired.status, 0, repaired.stderr);
  assert.deepEqual(JSON.parse(await readFile(stateFile, 'utf8')), { mode: null, until: null });

  const started = Date.now();
  const changed = run('--state', stateFile, '--command', 'office: cats');
  assert.equal(changed.status, 0, changed.stderr);
  const saved = await readFile(stateFile, 'utf8');
  const state = JSON.parse(saved);
  assert.deepEqual(Object.keys(state).sort(), ['mode', 'until']);
  assert.equal(state.mode, 'cats');
  const activated = Date.parse(state.until) - 24 * 60 * 60 * 1000;
  assert.ok(activated >= started && activated <= Date.now());

  const assets = [
    'activity', 'city', 'office',
    'desk-paddock', 'desk-glasir', 'heading-work', 'road',
    'button-cats', 'button-coffee', 'button-lights', 'button-party',
    'card-agent-paddock', 'card-ecampus', 'card-glasir', 'card-nyan-cat', 'card-wind',
  ].flatMap((name) => ['dark', 'light'].map((theme) => name + '-' + theme + '.svg'));
  assert.deepEqual((await readdir(out)).sort(), [...assets, 'state.json'].sort());
  for (const name of assets) assert.match(await readFile(join(out, name), 'utf8'), /<svg\b/);

  const unchanged = run('--state', stateFile, '--command=office: cats; echo invalid');
  assert.equal(unchanged.status, 0, unchanged.stderr);
  assert.equal(await readFile(stateFile, 'utf8'), saved);

  const beforeFailure = await Promise.all(assets.map((name) => readFile(join(out, name), 'utf8')));
  await writeFile(data, '{ invalid JSON');
  const failed = run('--state', stateFile, '--command', 'office: coffee');
  assert.ok(failed.status > 0, failed.stderr);
  assert.equal(await readFile(stateFile, 'utf8'), saved);
  assert.deepEqual(await Promise.all(assets.map((name) => readFile(join(out, name), 'utf8'))), beforeFailure);
});

test('workflow shell commands contain no GitHub expression interpolation', async () => {
  const workflow = await readFile(workflowPath, 'utf8');
  let blockIndent = null;
  let runSteps = 0;
  for (const line of workflow.split('\n')) {
    if (!line.trim()) continue;
    const indent = line.length - line.trimStart().length;
    if (blockIndent !== null && indent > blockIndent) {
      assert.doesNotMatch(line, /\x24\{\{/);
      continue;
    }
    blockIndent = null;
    const run = /^\s*(?:-\s+)?run:\s*(.*)$/.exec(line);
    if (!run) continue;
    runSteps += 1;
    assert.doesNotMatch(run[1], /\x24\{\{/);
    if (/^[|>]/.test(run[1])) blockIndent = line.indexOf('run:');
  }
  assert.ok(runSteps > 0);
});

test('workflow queues only the rebuild job and closes requests after a successful publish', async () => {
  const workflow = await readFile(workflowPath, 'utf8');
  assert.doesNotMatch(workflow, /^concurrency:/m);
  assert.match(workflow, /^    concurrency:\n      group: profile\n      cancel-in-progress: false$/m);
  assert.match(workflow, /cron: '23 \*\/6 \* \* \*'/);
  assert.match(workflow, /actions\/setup-node@[a-f0-9]{40} # v7\.2\.0\n +with:\n +node-version: 24\n +package-manager-cache: false/);
  assert.match(workflow, /name: Respond to the visitor\n +if: vars\.OFFICE_VISITORS == 'on' && success\(\) && steps\.publish\.outcome == 'success'/);
  assert.match(workflow, /name: Close outstanding office requests\n +if: vars\.OFFICE_VISITORS == 'on' && success\(\)$/m);
  assert.match(workflow, /name: Find pending office requests\n +id: requests\n +if: vars\.OFFICE_VISITORS == 'on'$/m);
  assert.match(workflow, /github\.event_name != 'issues' \|\| \(vars\.OFFICE_VISITORS == 'on' && startsWith/);
  assert.doesNotMatch(workflow, /GITHUB_ENV|node:readline/);
});

test('workflow selects the newest pending command and closes only older valid requests', async (t) => {
  const jq = spawnSync('jq', ['--version'], { encoding: 'utf8' });
  if (jq.error?.code === 'ENOENT') return t.skip('jq is needed to mock the gh API filter');
  assert.equal(jq.status, 0, jq.stderr);

  const workflow = await readFile(workflowPath, 'utf8');
  const shellStep = (name) => {
    const step = workflow.split('      - name: ' + name + '\n')[1].split('\n      - ')[0];
    return step.split('        run: |\n')[1].replace(/^ {10}/gm, '');
  };
  const root = await mkdtemp(join(tmpdir(), 'office-workflow-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const output = join(root, 'outputs');
  const calls = join(root, 'calls');
  const issues = [
    { number: 20, title: 'office: cats\u2028office: coffee' },
    { number: 19, title: 'office: party\n' },
    { number: 18, title: 'office: lights', pull_request: {} },
    { number: 15, title: 'OFFICE: Cats', state: 'open' },
    { number: 8, title: 'office: coffee', state: 'open' },
    { number: 9, title: 'office: party', state: 'open' },
  ];
  const mock = `
    gh() {
      if [[ "$1 $2" == 'api --paginate' ]]; then
        jq -r "$5" <<< "$OFFICE_TEST_ISSUES"
      elif [[ "$1" == 'api' && "$3" == '--jq' ]]; then
        jq -r --argjson number "$(basename "$2")" '.[] | select(.number == $number)' \
          <<< "$OFFICE_TEST_ISSUES" | jq -r "$4"
      elif [[ "$1 $2" == 'issue close' ]]; then
        printf '%s|%s|%s\\n' "$3" "$6" "$7" >> "$OFFICE_TEST_CALLS"
      else
        return 1
      fi
    }
  `;
  const run = (step, number, pending = issues) => {
    const result = spawnSync('bash', ['-e', '-o', 'pipefail', '-c', mock + shellStep(step)], {
      encoding: 'utf8',
      env: {
        ...process.env,
        GITHUB_REPOSITORY: 'owner/repo',
        GITHUB_OUTPUT: output,
        ISSUE_NUMBER: number,
        OFFICE_TEST_ISSUES: JSON.stringify(pending),
        OFFICE_TEST_CALLS: calls,
        RUNNER_TEMP: root,
      },
    });
    assert.equal(result.status, 0, result.stderr);
  };

  run('Find pending office requests', '');
  assert.equal(await readFile(output, 'utf8'), 'number=15\ntitle=OFFICE: Cats\n');
  run('Close outstanding office requests', '15');
  assert.equal(await readFile(calls, 'utf8'),
    '9|--comment|A newer request reached the office first.\n' +
    '8|--comment|A newer request reached the office first.\n');

  await writeFile(output, '');
  await writeFile(calls, '');
  run('Find pending office requests', '9');
  assert.equal(await readFile(output, 'utf8'), '');
  run('Close outstanding office requests', '9');
  assert.equal(await readFile(calls, 'utf8'), '8|--comment|A newer request reached the office first.\n');

  run('Find pending office requests', '', []);
  run('Close outstanding office requests', '');
  assert.equal(await readFile(output, 'utf8'), '');
});
