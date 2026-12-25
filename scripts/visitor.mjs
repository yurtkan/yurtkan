export const MODES = ['coffee', 'cats', 'party', 'lights'];

const DAY_MS = 24 * 60 * 60 * 1000;
const commandPattern = new RegExp(`^office: (${MODES.join('|')})$`, 'i');

export function parseCommand(title) {
  if (typeof title !== 'string') return null;
  const match = commandPattern.exec(title);
  return match?.[0] === title ? match[1].toLowerCase() : null;
}

export function activeMode(state, now) {
  if (!MODES.includes(state?.mode) || typeof state.until !== 'string') return null;
  const expiry = Date.parse(state.until);
  if (!(expiry > Number(now))) return null;
  return new Date(expiry).toISOString() === state.until ? state.mode : null;
}

export function nextState(prev, mode, now) {
  if (MODES.includes(mode)) {
    return { mode, until: new Date(Number(now) + DAY_MS).toISOString() };
  }
  const active = activeMode(prev, now);
  return { mode: active, until: active ? prev.until : null };
}
