// Where keys are kept: one test key and one live key, in a file only your user can read
import { chmodSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import process from 'node:process';
export const FILE = process.env.KROWS_CONFIG ?? join(process.env.XDG_CONFIG_HOME ?? (process.platform === 'win32' ? process.env.APPDATA : undefined) ?? join(homedir(), '.config'), 'krows', 'config.json');
export function read() { try { return JSON.parse(readFileSync(FILE, 'utf8')); } catch { return {}; } }
export function save(change) {
  const c = { ...read(), ...change };
  for (const k of Object.keys(c)) if (c[k] === null) delete c[k];
  mkdirSync(dirname(FILE), { recursive: true, mode: 0o700 });
  const t = `${FILE}.${process.pid}`;
  writeFileSync(t, JSON.stringify(c, null, 2) + '\n', { mode: 0o600 }); chmodSync(t, 0o600); renameSync(t, FILE);
}
