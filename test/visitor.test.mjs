import assert from 'node:assert/strict';
import test from 'node:test';
import { activeMode, MODES, nextState, parseCommand } from '../scripts/visitor.mjs';

test('only a complete office command is accepted', () => {
  for (const mode of MODES) assert.equal(parseCommand('office: ' + mode), mode);
  assert.equal(parseCommand('OFFICE: Cats'), 'cats');

  const invalid = [
    'office: coffee; touch marker',
    'office: $(touch marker)',
    'office: coffee && whoami',
    'office: coffee\n',
    'office: coffee\r\n',
    'office: coffee\nextra',
    'office: coffee please',
    ' office: cats',
    'office: cats ',
    'office:  cats',
    'office:cats',
    'office: tea',
    '',
    null,
    undefined,
    ['office: coffee'],
  ];
  for (const title of invalid) assert.equal(parseCommand(title), null);
});

test('a mode lasts exactly 24 hours and valid commands restart the timer', () => {
  const now = new Date('2026-01-02T10:00:00.000Z');
  const state = nextState(null, 'coffee', now);
  assert.deepEqual(state, { mode: 'coffee', until: '2026-01-03T10:00:00.000Z' });
  const expiry = Date.parse(state.until);
  assert.equal(activeMode(state, expiry - 1), 'coffee');
  assert.equal(activeMode(state, expiry), null);
  assert.deepEqual(nextState(state, null, expiry), { mode: null, until: null });
  assert.deepEqual(nextState(state, 'party', expiry - 1), {
    mode: 'party',
    until: '2026-01-04T09:59:59.999Z',
  });
});

test('corrupt state expires and an active state retains only the public fields', () => {
  const now = Date.parse('2026-01-02T10:00:00.000Z');
  const until = '2026-01-03T10:00:00.000Z';
  for (const state of [
    null,
    undefined,
    [],
    {},
    { mode: 'other', until },
    { mode: 'cats', until: 'invalid' },
    { mode: 'cats', until: '2026-02-30T10:00:00.000Z' },
    { mode: 'cats', until: Date.parse(until) },
  ]) {
    assert.deepEqual(nextState(state, null, now), { mode: null, until: null });
  }
  assert.deepEqual(nextState({ mode: 'cats', until, extra: 'discard' }, null, now), {
    mode: 'cats',
    until,
  });
});
