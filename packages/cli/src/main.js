import process from 'node:process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { spawn } from 'node:child_process';
import { randomBytes, createHmac } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import Krows, { KrowsError } from '@krows/sdk';
import { FIELDS, ROUTES } from './commands.js';
import { FILE, read, save } from './config.js';
import { blue, bold, clean, columnsFor, dim, green, json, out, red, say, table, tty, yellow } from './screen.js';

const VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const DOCS = 'https://developers.krows.app', APP = 'https://app.krows.app';
class Stop extends Error {}
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const camel = (s) => s.replace(/[-_](\w)/g, (_, c) => c.toUpperCase());
const RES = {};
for (const [r, fn, method, path, flags] of ROUTES) (RES[r] ??= {})[fn] = { method, path, flags, ids: (path.match(/\{(\w+)\}/g) ?? []).map((x) => x.slice(1, -1)), ...FIELDS[`${r}.${fn}`] };
const RISKY = /^(delete|issue|send|mark|credit|cancel|offboard|close|hire|publish|reset|expire|decline|reject|approve|invite)/;

const HELP = `${bold('krows')} ${VERSION}. Your company from the terminal.

${bold('Start')}
  krows login                        save your key. It asks for it, you don't type it in the command
  krows whoami                       which company and key you are using
  krows logout                       forget the keys on this computer

${bold('Data')}
  krows <resource>                   what you can do with it, like krows invoices
  krows invoices list --status open
  krows customers create -d name="Bar Pepe" -d email=pepe@bar.es
  krows invoices pdf inv_… -o invoice.pdf
  krows expenses upload receipt.pdf
  krows get /invoices?limit=5        any route of the API: get, post, patch, delete

${bold('Webhooks')}
  krows listen --forward-to localhost:3000/webhooks
  krows trigger invoice.paid         make it happen in the sandbox

${bold('Resources')}
  ${Object.keys(RES).filter((x) => !x.includes('.')).map(kebab).join(', ')}
  ${Object.keys(RES).filter((x) => x.includes('.')).map((x) => x.split('.').map(kebab).join(' ')).join(', ')}

${bold('Options')}
  -d, --data key=value               a field. For fields inside others: -d "lines[0][unit_price]=60". Also a whole JSON
  -f, --file data.json               the body from a file, or - to read it from a pipe
  --json                             the full answer as JSON. It is the default when you pipe it
  --live                             use your live key. Without it, always the test one
  --key sk_test_…                    use this key once. Also KROWS_KEY in the environment
  --account acct_…                   with a developer key, which account it is for. Also KROWS_ACCOUNT
  --all                              every page of a list, not just the first one
  -y, --yes                          don't ask before changing things in live
  -h, --help                         help for any command

${dim(`${DOCS}/cli/`)}`;

// ---------------------------------------------------------------- What was typed
function parse(argv) {
  const o = { args: [], data: [], opt: {} }, take = (i, name) => { const v = argv[i + 1]; if (v === undefined) throw new Stop(`${name} needs a value.`); return v; };
  const SHORT = { d: 'data', f: 'file', o: 'output', y: 'yes', h: 'help', v: 'version' }, FLAGS = new Set(['json', 'live', 'yes', 'help', 'version', 'all', 'skip-verify', 'no-color']);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--') { o.args.push(...argv.slice(i + 1)); break; }
    if (!/^-\w|^--\w/.test(a)) { o.args.push(a); continue; }
    let name, value; const eq = a.startsWith('--') ? a.indexOf('=') : -1;
    if (a.startsWith('--')) { name = eq > 0 ? a.slice(2, eq) : a.slice(2); value = eq > 0 ? a.slice(eq + 1) : undefined; } else { name = SHORT[a[1]]; if (!name) throw new Stop(`I don't know the option ${a}. See krows --help.`); if (a.length > 2) value = a.slice(2).replace(/^=/, ''); }
    if (FLAGS.has(name)) { o.opt[name] = value === undefined ? true : value !== 'false'; continue; }
    value ??= take(i++, a);
    if (name === 'data') o.data.push(value); else o.opt[name] = value;
  }
  return o;
}
// Text to what the API expects, looking at what kind of field it is
function cast(v, f, name) {
  if (v === 'null') return null;
  if (f?.t === 'boolean') { if (!/^(true|false)$/.test(v)) throw new Stop(`${name} must be true or false.`); return v === 'true'; }
  if (f?.t === 'number' || f?.t === 'integer') { if (v.trim() === '' || !Number.isFinite(Number(v))) throw new Stop(`${name} must be a number.`); return Number(v); }
  if (f?.t === 'array' && !f.in) return v.split(',').map((x) => x.trim()).filter(Boolean);
  if (!f && /^(true|false|-?\d+(\.\d+)?)$/.test(v)) return JSON.parse(v);
  return v;
}
function body(o, fields) {
  let b = {};
  if (o.opt.file) { const s = readFileSync(o.opt.file === '-' ? 0 : o.opt.file, 'utf8'); try { b = JSON.parse(s); } catch (e) { throw new Stop(`${o.opt.file} is not valid JSON: ${e.message}`); } }
  for (const d of o.data) {
    if (/^\s*[{[]/.test(d)) { try { Object.assign(b, JSON.parse(d)); } catch (e) { throw new Stop(`That JSON is not valid: ${e.message}`); } continue; }
    const i = d.indexOf('='); if (i < 1) throw new Stop(`Write it as key=value: ${d}`);
    const path = d.slice(0, i).replace(/\]/g, '').split('['), v = d.slice(i + 1);
    if (path.some((k) => ['__proto__', 'constructor', 'prototype'].includes(k))) throw new Stop(`${path[0]} is not a field.`);
    let t = b, f = { in: fields };
    path.forEach((k, n) => {
      if (Array.isArray(t)) { if (k === '') k = t.length; else if (!/^\d+$/.test(k) || k > t.length) throw new Stop(`${d.slice(0, i)}: positions in a list start at 0 and go one by one.`); } else f = f?.in?.[k] ?? (n ? undefined : fields?.[k]);
      if (n === path.length - 1) t[k] = cast(v, f, d.slice(0, i)); else t = t[k] ??= /^\d*$/.test(path[n + 1]) ? [] : {};
    });
  }
  return b;
}
const EXTRA = new Set(['json', 'live', 'key', 'account', 'yes', 'all', 'output', 'file', 'help', 'idempotency-key', 'no-color']);
function queryOf(o, fields = {}) {
  const q = {};
  for (const [k, v] of Object.entries(o.opt)) if (!EXTRA.has(k)) { const n = k.replace(/-/g, '_'); if (!(n in fields) && !['limit', 'starting_after'].includes(n)) throw new Stop(`This list has no --${k}. It has: ${[...Object.keys(fields)].map((x) => '--' + x.replace(/_/g, '-')).join(', ') || 'no filters'}.`); q[n] = v; }
  return q;
}

// ---------------------------------------------------------------- Keys
const modeOf = (k) => (/_live_/.test(k) ? 'live' : 'test');
function client(o) {
  const c = read(), given = o.opt.key ?? process.env.KROWS_KEY, want = o.opt.live ? 'live' : 'test';
  if (given && o.opt.live && modeOf(given) !== 'live') throw new Stop('--live needs a live key, and the one you gave is a test key.');
  if (given && !o.opt.live && modeOf(given) === 'live') throw new Stop('That is a live key. Add --live to use it: from here on it is your real company.');
  const key = given ?? c[want];
  if (!key) throw new Stop(want === 'live' ? 'There is no live key on this computer. Create one in Krows and save it with krows login.' : 'There is no key yet. Run krows login.');
  const k = new Krows(key, o.opt.account ? { account: o.opt.account } : {}); k.mode = modeOf(key); return k;
}
async function ask(q, hidden = false) {
  if (!process.stdin.isTTY) return null;
  if (!hidden) { const r = createInterface({ input: process.stdin, output: process.stderr }); try { return (await r.question(q)).trim(); } finally { r.close(); } }
  process.stderr.write(q); process.stdin.setRawMode(true); process.stdin.resume(); process.stdin.setEncoding('utf8');
  try {
    let s = '';
    for await (const x of process.stdin) for (const ch of x) {
      if (ch === '\r' || ch === '\n') return s.trim();
      if (ch === '\u0003' || ch === '\u0004') throw new Stop('Canceled.');
      if (ch === '\u007f' || ch === '\b') s = s.slice(0, -1); else if (ch >= ' ') s += ch;
    }
    return s.trim();
  } finally { process.stdin.setRawMode(false); process.stdin.pause(); process.stderr.write('\n'); }
}
const openUrl = (u) => { try { const [c, ...a] = process.platform === 'darwin' ? ['open', u] : process.platform === 'win32' ? ['cmd', '/c', 'start', '', u.replace(/&/g, '^&')] : ['xdg-open', u]; const p = spawn(c, a, { stdio: 'ignore', detached: true }); p.on('error', () => {}); p.unref(); } catch { /* the address is on screen */ } };
async function stdin() { let s = ''; for await (const x of process.stdin) s += x; return s.trim(); }

async function login(o) {
  let key = o.opt.key;
  if (!key && process.stdin.isTTY) {
    const u = `${APP}/?devs=api`;
    say(`Create a key in Krows and paste it here. Start with a test one: it only touches sample data.\n${blue(u)}\n`);
    openUrl(u);
    key = await ask('Key: ', true);
  } else key ??= await stdin();
  if (!key) throw new Stop('No key, nothing saved.');
  const m = modeOf(key), a = await new Krows(key).account.get().catch((e) => { if (e.code === 'account_required') return null; throw e; });
  save({ [m]: key, [`${m}_company`]: a?.name ?? 'Developer account' });
  if (!a) {
    say(`${green('Done.')} ${bold('Developer account')}, ${m === 'live' ? red('live') : 'test'} key. Saved in ${FILE}, readable only by you.`);
    say(dim('Try krows accounts list, and add --account acct_… to work with one of them.'));
    return 0;
  }
  say(`${green('Done.')} ${bold(clean(a.name))}, ${m === 'live' ? red('live') : 'test'} key. Saved in ${FILE}, readable only by you.`);
  say(m === 'live' ? dim('Add --live to each command that should use it.') : dim('Try krows invoices list'));
  return 0;
}
async function whoami(o) {
  const k = client(o), a = await k.account.get().catch((e) => { if (e.code === 'account_required') return null; throw e; });
  if (!a) {
    const { data, has_more } = await k.accounts.list({ limit: 100 });
    if (o.opt.json || !tty) { out(json({ object: 'developer_account', mode: k.mode, accounts: data.length, has_more })); return 0; }
    out(`${bold('Developer account')}\n${k.mode === 'live' ? red('live') : 'test'}, ${data.length}${has_more ? '+' : ''} ${data.length === 1 ? 'account' : 'accounts'}. ${dim('Add --account acct_… to work with one of them.')}`);
    return 0;
  }
  if (o.opt.json || !tty) { out(json(a)); return 0; }
  out(`${bold(clean(a.name))}  ${dim(clean(a.tax_id ?? ''))}\n${a.mode === 'live' ? red('live') : 'test'}, ${a.api_key.type === 'full' ? 'full key' : 'restricted key: ' + Object.entries(a.api_key.permissions ?? {}).map(([r, n]) => `${r} ${n}`).join(', ')}`);
  return 0;
}

// ---------------------------------------------------------------- Resources
function show(x, o) {
  if (o.opt.json || !tty) return out(json(x));
  if (x?.object === 'list' && Array.isArray(x.data)) {
    if (!x.data.length) return say('Nothing here yet.');
    out(table(x.data, columnsFor(x.data)));
    if (x.has_more) say(dim(`\nThere are more. Add --all, or --starting-after ${clean(x.data.at(-1).id)}`));
    return;
  }
  out(json(x));
  for (const w of x?.warnings ?? []) say(yellow(clean(w.message)));
}
function helpFor(r, fn) {
  const word = r.split('.').map(kebab).join(' ');
  if (!fn) { out(`${bold(`krows ${word}`)}\n`); const w = Math.max(...Object.entries(RES[r]).map(([f, x]) => [kebab(f), ...x.ids.map((i) => `<${i}>`)].join(' ').length)); for (const [f, x] of Object.entries(RES[r])) out(`  ${[kebab(f), ...x.ids.map((i) => `<${i}>`)].join(' ').padEnd(w)}  ${dim(x.d ?? '')}`); out(`\n${dim(`Add --help after any of them to see its fields, like krows ${word} ${kebab(Object.keys(RES[r])[0])} --help`)}`); return 0; }
  const x = RES[r][fn], list = (fs, pre, pad = '') => { const w = Math.max(...Object.keys(fs).map((k) => k.length)) + pre.length; for (const [k, f] of Object.entries(fs)) { out(`  ${pad}${(pre + (pre === '--' ? k.replace(/_/g, '-') : k)).padEnd(w)}  ${f.req ? yellow('required ') : ''}${dim(f.of ? `${f.of.join(', ')}. ` : f.t === 'string' ? '' : `${f.t}. `)}${f.d ?? ''}`); if (f.in) list(f.in, '', pad + '    '); } };
  out(`${bold(['krows', word, kebab(fn), ...x.ids.map((i) => `<${i}>`)].join(' '))}\n${x.d ?? ''}\n`);
  if (x.body) { out('Fields, with -d key=value:'); list(x.body, ''); }
  if (x.flags.includes('l')) { out('Filters:'); list(x.query ?? { limit: { t: 'integer', d: 'Up to 100. Defaults to 20.' } }, '--'); }
  if (x.flags.includes('b')) out('  -o, --output file   where to save it');
  return 0;
}
async function sure(k, o, what) {
  if (k.mode !== 'live' || o.opt.yes) return;
  const r = await ask(`${red('Live.')} ${what}. Go ahead? (y/N) `);
  if (r === null) throw new Stop('This changes your real company. Add --yes to do it without asking.');
  if (!/^(y|yes|s|si|sí)$/i.test(r)) throw new Stop('Nothing was done.');
}
async function download(bytes, o, name) {
  const to = o.opt.output ?? (tty ? name : '-');
  if (to === '-') { process.stdout.write(bytes); return 0; }
  if (existsSync(to) && !o.opt.yes) { const r = await ask(`${to} already exists. Replace it? (y/N) `); if (!/^(y|yes|s|si|sí)$/i.test(r ?? '')) throw new Stop(`${to} already exists. Choose another name with -o, or add --yes.`); }
  writeFileSync(to, bytes); say(`${green('Saved')} ${to}`); return 0;
}
const EXT = (b) => (b[0] === 0x25 ? 'pdf' : b[0] === 0xff ? 'jpg' : b[0] === 0x89 ? 'png' : b[8] === 0x57 ? 'webp' : 'bin');
async function resource(r, o) {
  const depth = r.split('.').length, word = o.args[depth], fns = RES[r];
  if (!word) { if (Object.keys(fns).length === 1 && fns.get && !o.opt.help) o.args[depth] = 'get'; else return helpFor(r); }
  let fn = camel(o.args[depth]);
  if (r === 'expenses' && fn === 'upload') return await upload(o);
  if (!fns[fn]) fn = { ls: 'list', new: 'create', show: 'get', retrieve: 'get', edit: 'update', rm: 'delete' }[fn] ?? fn;
  if (!fns[fn]) throw new Stop(`${kebab(r)} has no "${word}". It has: ${Object.keys(fns).map(kebab).join(', ')}.`);
  if (o.opt.help) return helpFor(r, fn);
  const x = fns[fn], ids = o.args.slice(depth + 1, depth + 1 + x.ids.length);
  if (ids.length < x.ids.length) throw new Stop(`Say which one: krows ${[...o.args.slice(0, depth), kebab(fn), ...x.ids.map((i) => `<${i}>`)].join(' ')}`);
  if (o.args.length > depth + 1 + x.ids.length) throw new Stop(`"${o.args[depth + 1 + x.ids.length]}" is left over. Fields go with -d, like -d name="Bar Pepe".`);
  const k = client(o), f = r.split('.').reduce((a, b) => a[b], k)[fn], options = o.opt['idempotency-key'] ? { idempotencyKey: o.opt['idempotency-key'] } : {};
  if (x.method === 'GET') {
    const q = queryOf(o, x.query);
    if (x.flags.includes('b')) { const b = await f(...ids, undefined, options); return await download(b, o, `${ids[0]}.${EXT(b)}`); }
    if (x.flags.includes('l') && o.opt.all) { const data = []; for await (const y of f({ limit: 100, ...q }, options)) data.push(y); show({ object: 'list', data, has_more: false }, o); return 0; }
    show(await f(...ids, q, options), o); return 0;
  }
  const b = body(o, x.body);
  queryOf(o, {});
  if (RISKY.test(fn) || b.issue || b.send) await sure(k, o, `${x.d ?? fn}${ids.length ? ` ${ids.join(' ')}` : ''}`);
  show(await f(...ids, Object.keys(b).length ? b : undefined, options), o); return 0;
}
async function upload(o) {
  const files = o.args.slice(2);
  if (o.opt.help || !files.length) { out(`${bold('krows expenses upload <file> …')}\nPDF, JPG, PNG, WebP or HEIC, up to 15 MB each. Krows reads them and fills in the expense.`); return o.opt.help ? 0 : 1; }
  const k = client(o), extra = body(o, { external_id: { t: 'string' } }); let bad = 0;
  if (extra.external_id && files.length > 1) throw new Stop('external_id is for one file at a time.');
  const done = [];
  for (const p of files) {
    let b; try { b = readFileSync(p); } catch { say(`${red('Could not open')} ${p}`); bad++; continue; }
    try { const e = await k.expenses.create({ file: b, filename: basename(p), ...extra }); done.push(e); if (tty && !o.opt.json) out(`${green('Sent')} ${p}  ${dim(e.id)}`); } catch (e) { if (!(e instanceof KrowsError)) throw e; say(`${red(p)}: ${clean(e.message)}`); bad++; }
  }
  if (o.opt.json || !tty) out(json(files.length === 1 && done.length ? done[0] : { object: 'list', data: done, has_more: false }));
  else if (done.length) say(dim('Reading takes a few seconds. See it with krows expenses get <id>'));
  return bad ? 1 : 0;
}
async function raw(method, o) {
  if (!o.args[1]) throw new Stop(`Say the route: krows ${method} /customers`);
  const k = client(o), b = method === 'get' ? undefined : body(o);
  if (method !== 'get') await sure(k, o, `${method.toUpperCase()} ${o.args[1]}`);
  show(await k.request(method, o.args[1], method === 'get' || !Object.keys(b).length ? undefined : b, o.opt['idempotency-key'] ? { idempotencyKey: o.opt['idempotency-key'] } : {}), o); return 0;
}

// ---------------------------------------------------------------- Webhooks on your computer
const sign = (secret, t, s) => `t=${t},v1=${createHmac('sha256', secret).update(`${t}.${s}`).digest('hex')}`;
async function listen(o) {
  if (o.opt.help) { out(`${bold('krows listen')}\nShows the events of your sandbox as they happen and sends them to your computer, signed like the real ones.\n\n  --forward-to localhost:3000/webhooks   where to send them\n  --events invoice.paid,expense.*        only these\n  --json                                 each event on one line of JSON`); return 0; }
  if (o.opt.live) throw new Stop('krows listen is for the sandbox. In live, create an endpoint with krows webhook-endpoints create.');
  const k = client(o), only = String(o.opt.events ?? '').split(',').map((x) => x.trim()).filter(Boolean), wants = (t) => !only.length || only.some((x) => x === '*' || x === t || (x.endsWith('.*') && t.startsWith(x.slice(0, -1))));
  let to = o.opt['forward-to'];
  if (to) { to = /^\d+(\/|$)/.test(to) ? `http://localhost:${to}` : /^https?:\/\//.test(to) ? to : `http://${to}`; try { new URL(to); } catch { throw new Stop(`${o.opt['forward-to']} is not an address. Try localhost:3000/webhooks`); } }
  let secret = read().listen_secret; if (!secret) { secret = `whsec_${randomBytes(24).toString('base64url')}`; save({ listen_secret: secret }); }
  const seen = new Set((await k.events.list({ limit: 100 })).data.map((e) => e.id)), stop = new AbortController();
  const end = () => stop.abort(new Stop('')); process.once('SIGINT', end); process.once('SIGTERM', end);
  say(`${green('Listening')} to your sandbox.${to ? ` Sending to ${bold(to)}` : ''}\nSecret to check the signature: ${bold(secret)}\n${dim('In another window, try krows trigger invoice.paid. Ctrl C to stop.')}\n`);
  let quiet = 0;
  try {
    for (;;) {
      let news = [], cursor;
      try {
        for (;;) { const p = await k.events.list({ limit: 100, ...(cursor ? { starting_after: cursor } : {}) }, { signal: stop.signal, maxRetries: 0 }); const fresh = p.data.filter((e) => !seen.has(e.id)); news.push(...fresh); if (!p.has_more || fresh.length < p.data.length) break; cursor = p.data.at(-1).id; }
        if (quiet) { say(green('Back online.')); quiet = 0; }
      } catch (e) {
        if (stop.signal.aborted) break;
        if (e.type === 'authentication_error') throw e;
        if (!quiet++) say(yellow(e.type === 'connection_error' ? 'No connection. I keep trying.' : clean(e.message)));
      }
      for (const e of news.reverse()) {
        seen.add(e.id); if (seen.size > 5000) seen.delete(seen.values().next().value);
        if (!wants(e.type)) continue;
        const line = `${dim(new Date().toTimeString().slice(0, 8))}  ${bold(clean(e.type))}  ${dim(clean(e.data?.id ?? ''))}`;
        if (!to) { out(o.opt.json ? JSON.stringify(e) : line); continue; }
        const s = JSON.stringify(e), t = Math.floor(Date.now() / 1000), from = Date.now();
        try { const r = await fetch(to, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Krows-Signature': sign(secret, t, s), 'User-Agent': 'Krows-Webhooks/1.0' }, body: s, redirect: 'manual', signal: AbortSignal.any([stop.signal, AbortSignal.timeout(10_000)]) }); await r.body?.cancel(); out(o.opt.json ? s : `${line}  ${(r.ok ? green : red)(r.status)} ${dim(`${Date.now() - from} ms`)}`); }
        catch { if (stop.signal.aborted) break; out(o.opt.json ? s : `${line}  ${red('your server did not answer')}`); }
      }
      await new Promise((ok) => { const t = setTimeout(ok, Math.min(1500 * 2 ** Math.min(quiet, 4), 20_000)); stop.signal.addEventListener('abort', () => { clearTimeout(t); ok(); }, { once: true }); });
      if (stop.signal.aborted) break;
    }
  } finally { process.off('SIGINT', end); process.off('SIGTERM', end); }
  return 0;
}
const n = () => randomBytes(3).toString('hex');
const customer = (k) => k.customers.create({ name: `Trigger ${n()}`, tax_id: 'B12345674', email: 'trigger@example.com' });
const invoice = async (k, x = {}) => k.invoices.create({ customer: (await customer(k)).id, lines: [{ description: 'Trigger', unit_price: 100 }], ...x });
const PDF = new TextEncoder().encode('%PDF-1.4\n% krows trigger\n%%EOF\n');
const TRIGGERS = {
  'customer.created': customer,
  'customer.updated': async (k) => k.customers.update((await customer(k)).id, { notes: 'Changed by krows trigger' }),
  'customer.archived': async (k) => k.customers.update((await customer(k)).id, { archived: true }),
  'product.created': (k) => k.products.create({ name: `Trigger ${n()}`, price: 10 }),
  'product.stock_updated': async (k) => k.products.adjustStock((await k.products.create({ name: `Trigger ${n()}`, price: 10, track_stock: true, stock: 5 })).id, { action: 'adjust', quantity: -1 }),
  'invoice.created': (k) => invoice(k),
  'invoice.updated': async (k) => k.invoices.update((await invoice(k)).id, { notes: 'Changed by krows trigger' }),
  'invoice.issued': (k) => invoice(k, { issue: true }),
  'invoice.sent': (k) => invoice(k, { issue: true, send: true }),
  'invoice.paid': async (k) => k.invoices.markPaid((await invoice(k, { issue: true })).id, { method: 'bank_transfer' }),
  'invoice.voided': async (k) => k.invoices.creditNote((await invoice(k, { issue: true })).id, { reason: 'krows trigger' }),
  'invoice.deleted': async (k) => k.invoices.delete((await invoice(k)).id),
  'payment_link.created': (k) => k.paymentLinks.create({ name: `Trigger ${n()}`, unit_price: 20 }),
  'subscription.created': async (k) => k.testHelpers.paymentLinks.pay((await k.paymentLinks.create({ name: `Trigger ${n()}`, unit_price: 20, type: 'subscription', interval: 'month' })).id),
  'subscription.canceled': async (k) => k.subscriptions.cancel((await TRIGGERS['subscription.created'](k)).subscription, { immediately: true }),
  'supplier.created': (k) => k.suppliers.create({ name: `Trigger ${n()}` }),
  'expense.created': (k) => k.expenses.create({ total: 12.1, description: 'krows trigger' }),
  'expense.processed': async (k) => { const e = await k.expenses.create({ file: PDF, filename: 'trigger.pdf' }); for (let i = 0; i < 12; i++) { await new Promise((ok) => setTimeout(ok, 700)); const x = await k.expenses.get(e.id); if (x.status !== 'processing') return x; } return e; },
  'expense.paid': async (k) => k.expenses.markPaid((await k.expenses.create({ total: 12.1, description: 'krows trigger' })).id, { method: 'card' }),
  'expense.deleted': async (k) => k.expenses.delete((await k.expenses.create({ total: 12.1 })).id),
};
async function trigger(o) {
  const e = o.args[1];
  if (o.opt.help || !e) { out(`${bold('krows trigger <event>')}\nDoes in the sandbox what makes the event happen, so you get it exactly as it will be.\n\n  ${Object.keys(TRIGGERS).join('\n  ')}`); return e || o.opt.help ? 0 : 1; }
  if (o.opt.live) throw new Stop('krows trigger only works in the sandbox.');
  if (!TRIGGERS[e]) throw new Stop(`I can't trigger "${e}". See the list with krows trigger.`);
  const x = await TRIGGERS[e](client(o));
  if (o.opt.json || !tty) out(json(x)); else out(`${green('Done.')} ${bold(e)}  ${dim(clean(x.id ?? x.payment ?? ''))}`);
  return 0;
}
const PAGES = { docs: DOCS, api: `${DOCS}/api/`, errors: `${DOCS}/errors/`, keys: `${APP}/?devs=api`, webhooks: `${APP}/?devs=webhooks`, logs: `${APP}/?devs=logs`, app: APP, github: 'https://github.com/krowsapps' };

function near(word, words) { // the closest word, for typos
  const dist = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p.at(-1); };
  const [d, w] = words.map((x) => [dist(word, x), x]).sort((a, b) => a[0] - b[0])[0]; return d <= 2 ? w : null;
}
export async function main(argv) {
  process.stdout.on('error', (e) => { if (e.code === 'EPIPE') process.exit(0); throw e; });
  try {
    const o = parse(argv), [a, b] = o.args;
    if (o.opt.version || a === 'version') { out(VERSION); return 0; }
    if (!a || a === 'help') { if (a && b) return await main([b, ...o.args.slice(2), '--help']); out(HELP); return 0; }
    if (a === 'login') return o.opt.help ? (out(HELP), 0) : await login(o);
    if (a === 'logout') { save({ test: null, live: null, test_company: null, live_company: null, listen_secret: null }); say('Keys forgotten on this computer. They still work: delete them in Krows if you no longer need them.'); return 0; }
    if (a === 'whoami') return await whoami(o);
    if (a === 'listen') return await listen(o);
    if (a === 'trigger') return await trigger(o);
    if (a === 'open') { const u = PAGES[b ?? 'docs']; if (!u) throw new Stop(`I can open: ${Object.keys(PAGES).join(', ')}.`); out(u); openUrl(u); return 0; }
    if (['get', 'post', 'patch', 'delete'].includes(a)) return await raw(a, o);
    const two = b && `${camel(a)}.${camel(b)}`, one = camel(a);
    if (two && RES[two]) return await resource(two, o);
    if (RES[one]) return await resource(one, o);
    const under = Object.keys(RES).filter((x) => x.startsWith(one + '.'));
    if (under.length) { out(`${bold(`krows ${a}`)}\n\n${under.map((x) => `  ${kebab(x.split('.')[1]).padEnd(16)}${dim(Object.keys(RES[x]).map(kebab).join(', '))}`).join('\n')}`); return b && !o.opt.help ? 1 : 0; }
    const s = near(a, ['login', 'logout', 'whoami', 'listen', 'trigger', 'open', ...Object.keys(RES).map((x) => kebab(x.split('.')[0]))]);
    throw new Stop(`I don't know "${a}".${s ? ` Did you mean ${s}?` : ''} See krows --help.`);
  } catch (e) {
    if (e instanceof Stop) { if (e.message) say(e.message); return e.message ? 1 : 0; }
    if (e instanceof KrowsError) { say(`${red(clean(e.message))}${e.requestId ? `\n${dim(`${clean(e.code)}, request ${clean(e.requestId)}`)}` : ''}${e.docUrl ? `\n${dim(clean(e.docUrl))}` : ''}`); return e.type === 'connection_error' ? 3 : 2; }
    if (['ENOENT', 'EACCES', 'EISDIR', 'EROFS', 'ENOSPC'].includes(e.code)) { say(red(e.message)); return 1; }
    throw e;
  }
}
