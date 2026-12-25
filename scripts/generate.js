// Builds packages/sdk/src/{routes.js,index.d.ts} and packages/cli/src/commands.js from openapi.json, so the library, its types and the command line
// always say the same as the API. Run `npm run generate` after updating openapi.json.
import { readFileSync, writeFileSync } from 'node:fs';

const spec = JSON.parse(readFileSync(new URL('../openapi.json', import.meta.url), 'utf8'));
const camel = (s) => s.replace(/[-_](\w)/g, (_, c) => c.toUpperCase());
const pascal = (s) => camel(s).replace(/^\w/, (c) => c.toUpperCase());
const GROUPS = new Set(['team', 'test_helpers', 'checkout']);
const SINGLE = new Set(['/account', '/round', '/team/performance', '/team/surveys', '/team/trainings', '/team/metrics', '/team/reports']);

// Path and method to resource and function: /invoices/{id}/issue is invoices.issue(id)
function name(method, path) {
  const parts = path.split('/').filter(Boolean), depth = GROUPS.has(parts[0]) && parts.length > 2 || GROUPS.has(parts[0]) && !(parts[0] === 'test_helpers') ? 2 : 1;
  const resource = parts.slice(0, depth).map(camel), rest = parts.slice(depth), last = rest.at(-1);
  if (!rest.length) return [resource, { get: SINGLE.has(path) ? 'get' : 'list', post: 'create', delete: 'delete' }[method]];
  if (last.startsWith('{')) return [resource, { get: 'get', patch: 'update', delete: 'delete' }[method]];
  if (last === 'stock' && method === 'post') return [resource, 'adjustStock'];
  return [resource, camel(last)];
}

const routes = [], fields = {};
for (const [path, ops] of Object.entries(spec.paths)) {
  for (const [method, op] of Object.entries(ops)) {
    const [resource, fn] = name(method, path), content = op.requestBody?.content ?? {}, ok = Object.entries(op.responses).find(([k]) => /^2/.test(k))[1];
    const reply = Object.entries(ok.content ?? {})[0], query = op.parameters.filter((p) => p.in === 'query');
    routes.push({ method: method.toUpperCase(), path, resource, fn, op, query, body: content['application/json']?.schema, upload: !!content['multipart/form-data'], binary: reply?.[1].schema?.format === 'binary', list: fn === 'list', reply: reply?.[1].schema, replies: Object.keys(op.responses) });
  }
}

// ---- packages/sdk/src/routes.js
const flags = (r) => (r.binary ? 'b' : '') + (r.upload ? 'u' : '') + (r.list ? 'l' : '');
const table = routes.map((r) => `  ['${r.resource.join('.')}', '${r.fn}', '${r.method}', '${r.path}', '${flags(r)}'],`).join('\n');
writeFileSync(new URL('../packages/sdk/src/routes.js', import.meta.url), `// Generated from openapi.json by scripts/generate.js. Do not edit.
// [resource, function, HTTP method, path, flags]: l = list, b = returns a file, u = accepts a file
export const VERSION_API = '${spec.info.version}';
export const ROUTES = [
${table}
];
`);

// ---- packages/sdk/src/index.d.ts
const doc = (s, pad) => (s ? `${pad}/** ${s.replace(/\*\//g, '* /')} */\n` : '');
function type(s, pad = '') {
  if (!s || !Object.keys(s).length) return 'unknown';
  if (s.$ref) return pascal(s.$ref.split('/').at(-1));
  if ('const' in s) return JSON.stringify(s.const);
  if (s.enum) return s.enum.map((x) => JSON.stringify(x)).join(' | ');
  const ts = [s.type].flat().map((t) => {
    if (t === 'integer' || t === 'number') return 'number';
    if (t === 'array') { const x = type(s.items, pad); return /[|{]/.test(x) ? `Array<${x}>` : `${x}[]`; }
    if (t !== 'object') return t ?? 'unknown';
    if (s.properties) return object(s, pad);
    const x = typeof s.additionalProperties === 'object' ? type(s.additionalProperties, pad) : 'any';
    return `Record<string, ${x}>`;
  });
  return ts.join(' | ');
}
function object(s, pad, input = false) {
  const req = new Set(s.required ?? []);
  return `{\n${Object.entries(s.properties).map(([k, v]) => `${doc(v.description, pad + '  ')}${pad}  ${/^[a-z_]\w*$/i.test(k) ? k : JSON.stringify(k)}${(input || 'additionalProperties' in s) && !req.has(k) || k === 'warnings' || k === 'secret' ? '?' : ''}: ${type(v, pad + '  ')};`).join('\n')}\n${pad}}`;
}
const tree = {};
let inputs = '';
for (const r of routes) {
  const base = pascal(r.resource.join('_')) + pascal(r.fn), args = (r.path.match(/\{(\w+)\}/g) ?? []).map((x) => `${x.slice(1, -1)}: string`);
  if (r.body) {
    const loose = !r.body.properties, needed = !!r.body.required?.length;
    inputs += loose ? '' : `export interface ${base}Params ${object(r.body, '', true)}\n\n`;
    args.push(`params${needed ? '' : '?'}: ${loose ? 'Record<string, any>' : base + 'Params'}${r.upload ? ' | FileParams' : ''}`);
  } else if (r.query.length || r.list) {
    if (r.query.length) inputs += `export interface ${base}Params ${object({ properties: Object.fromEntries(r.query.map((p) => [p.name, { ...p.schema, description: p.description }])) }, '', true)}\n\n`;
    args.push(`params?: ${r.query.length ? base + 'Params' : '{ limit?: number; starting_after?: string }'}`);
  }
  args.push('options?: RequestOptions');
  const back = r.binary ? 'Promise<Uint8Array>' : r.list ? `ListPromise<${type(r.reply?.properties?.data?.items ?? {}) === 'unknown' ? 'any' : type(r.reply.properties.data.items)}>` : `Promise<${r.reply && Object.keys(r.reply).length ? type(r.reply, '    ') : 'any'}>`;
  let t = tree; for (const x of r.resource) t = t[x] ??= {};
  (t.$ ??= []).push(`${doc([r.op.summary, r.op.description].filter(Boolean).join('. ').replace(/\.\. /g, '. '), '    ')}    ${r.fn}(${args.join(', ')}): ${back};`);
}
const branch = (t, pad) => Object.entries(t).filter(([k]) => k !== '$').map(([k, v]) => `${pad}readonly ${k}: {\n${[...(v.$ ?? []).map((x) => x.replace(/^ {4}/gm, pad + '  ')), branch(v, pad + '  ')].filter(Boolean).join('\n')}\n${pad}};`).join('\n');
const objects = Object.entries(spec.components.schemas).filter(([k]) => k !== 'error').map(([k, s]) => `export interface ${pascal(k)} ${object(s, '')}`).join('\n\n');
writeFileSync(new URL('../packages/sdk/src/index.d.ts', import.meta.url), `${readFileSync(new URL('./types.d.ts', import.meta.url), 'utf8').replace('/* RESOURCES */', branch(tree, '  ').trimStart())}
// ---------------------------------------------------------------- Objects
${objects}

// ---------------------------------------------------------------- Parameters
${inputs.trimEnd()}
`);

// ---- packages/cli/src/commands.js: the commands and what each one accepts, to help and to turn text into numbers or booleans
const short = (s) => s?.replace(/`/g, '').split(/(?<=\.) /)[0] ?? '';
const compact = (s) => Object.fromEntries(Object.entries(s.properties).map(([k, v]) => [k, { t: [v.type].flat().find((x) => x !== 'null') ?? 'string', ...(v.enum ? { of: v.enum.filter((x) => x !== null) } : {}), ...(s.required?.includes(k) ? { req: true } : {}), ...(v.description ? { d: short(v.description) } : {}), ...(v.items?.properties ? { in: compact(v.items) } : {}) }]));
for (const r of routes) fields[`${r.resource.join('.')}.${r.fn}`] = { d: r.op.summary, ...(r.body?.properties ? { body: compact(r.body) } : {}), ...(r.query.length ? { query: compact({ properties: Object.fromEntries(r.query.map((p) => [p.name, { ...p.schema, description: p.description }])) }) } : {}) };
writeFileSync(new URL('../packages/cli/src/commands.js', import.meta.url), `// Generated from openapi.json by scripts/generate.js. Do not edit.\nexport const ROUTES = [\n${table}\n];\nexport const FIELDS = ${JSON.stringify(fields, null, 1)};\n`);
const seen = new Set(); for (const r of routes) { const k = r.resource.join('.') + '.' + r.fn; if (seen.has(k)) throw new Error('Repeated: ' + k); seen.add(k); }
console.log(`${routes.length} functions, ${Object.keys(spec.components.schemas).length} objects`);
