import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createHmac } from 'node:crypto';
import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Krows, { KrowsError, webhooks } from '@krows/sdk';

// A fake API that answers what each test asks and remembers what it received
let url, answers = [];
const seen = [], server = createServer((q, r) => {
  const parts = []; q.on('data', (x) => parts.push(x)); q.on('end', () => {
    seen.push({ method: q.method, url: q.url, headers: q.headers, body: Buffer.concat(parts).toString() });
    const [status, body, headers = {}] = answers.shift() ?? [200, { ok: true }];
    if (status === 0) return r.destroy();
    r.writeHead(status, { 'content-type': 'application/json', 'request-id': 'req_1', ...headers }).end(typeof body === 'string' ? body : JSON.stringify(body));
  });
});
before(async () => { await new Promise((ok) => server.listen(0, '127.0.0.1', ok)); url = `http://127.0.0.1:${server.address().port}/v1`; });
after(() => server.close());
const api = (...a) => { answers = a; seen.length = 0; return new Krows('sk_test_abc', { baseUrl: url }); };

test('sends the request', async () => {
  const k = api([201, { id: 'cus_1' }]);
  assert.equal((await k.customers.create({ name: 'Bar Pepe' })).id, 'cus_1');
  assert.equal(seen[0].method + seen[0].url, 'POST/v1/customers');
  assert.equal(seen[0].headers.authorization, 'Bearer sk_test_abc');
  assert.deepEqual(JSON.parse(seen[0].body), { name: 'Bar Pepe' });
  assert.match(seen[0].headers['idempotency-key'], /^[0-9a-f-]{36}$/);
});
test('names follow the routes', async () => {
  const k = api();
  await k.invoices.markPaid('inv_1', { method: 'cash' }); await k.products.stock('prod_1'); await k.products.adjustStock('prod_1', { action: 'set', quantity: 1 });
  await k.team.timeOff.approve('off_1'); await k.testHelpers.paymentLinks.pay('plink_1'); await k.testHelpers.reset(); await k.checkout.sessions.create({}); await k.team.payroll.get('2027-01');
  assert.deepEqual(seen.map((x) => `${x.method} ${x.url.slice(3)}`), ['POST /invoices/inv_1/mark_paid', 'GET /products/prod_1/stock', 'POST /products/prod_1/stock', 'POST /team/time-off/off_1/approve', 'POST /test_helpers/payment_links/plink_1/pay', 'POST /test_helpers/reset', 'POST /checkout/sessions', 'GET /team/payroll/2027-01']);
});
test('one key for many accounts', async () => {
  const k = api();
  await k.accounts.create({ name: 'Bar Pepe', tax_id: 'B87654323' }); await k.withAccount('acct_1').invoices.list(); await k.invoices.list({}, { account: 'acct_2' }); await k.customers.list(); await k.accounts.authorizationLink('acct_1', {});
  assert.deepEqual(seen.map((x) => x.headers['krows-account']), [undefined, 'acct_1', 'acct_2', undefined, undefined]);
  assert.equal(seen[4].url, '/v1/accounts/acct_1/authorization_link');
});
test('an ID can never change the route', async () => { const k = api(); await k.customers.get('../account?x=1'); assert.equal(seen[0].url, '/v1/customers/..%2Faccount%3Fx%3D1'); await assert.rejects(async () => k.customers.get(), /needs the id/); });
test('goes through every page', async () => {
  const k = api([200, { data: [{ id: 'a' }, { id: 'b' }], has_more: true }], [200, { data: [{ id: 'c' }], has_more: false }]), ids = [];
  for await (const x of k.customers.list({ limit: 2 })) ids.push(x.id);
  assert.deepEqual(ids, ['a', 'b', 'c']); assert.equal(seen[1].url, '/v1/customers?limit=2&starting_after=b');
});
test('tries again with the same key', async () => {
  const k = api([502, ''], [0], [201, { id: 'inv_1' }]);
  assert.equal((await k.invoices.create({ lines: [] })).id, 'inv_1');
  assert.equal(new Set(seen.map((x) => x.headers['idempotency-key'])).size, 1); assert.equal(seen.length, 3);
});
test('an error says everything', async () => {
  const k = api([400, { error: { type: 'invalid_request_error', code: 'parameter_unknown', message: 'Unknown parameter: nmae.', param: 'nmae', doc_url: 'https://x/#parameter_unknown' } }]);
  await assert.rejects(k.customers.create({ nmae: 'x' }), (e) => e instanceof KrowsError && e.code === 'parameter_unknown' && e.param === 'nmae' && e.status === 400 && e.requestId === 'req_1' && e.docUrl.endsWith('parameter_unknown'));
  assert.equal(seen.length, 1, 'a 400 is not tried again');
});
test('uploads and downloads files', async () => {
  const k = api([202, { id: 'exp_1' }], [200, '%PDF', { 'content-type': 'application/pdf' }]);
  await k.expenses.create({ file: Buffer.from('%PDF-1'), filename: 'a.pdf', metadata: { a: 1 } });
  assert.match(seen[0].headers['content-type'], /^multipart\/form-data/); assert.match(seen[0].body, /filename="a\.pdf"/); assert.match(seen[0].body, /{"a":1}/);
  assert.equal(Buffer.from(await k.invoices.pdf('inv_1')).toString(), '%PDF');
});
test('only takes secret keys', () => { assert.throws(() => new Krows('pk_test_abc'), /secret key/); });
test('checks the signature', async () => {
  const body = '{"id":"evt_1","n":"ñ"}', now = Math.floor(Date.now() / 1000), sign = (t, s = 'whsec_x', b = body) => `t=${t},v1=${createHmac('sha256', s).update(`${t}.${b}`).digest('hex')}`;
  assert.equal((await webhooks.verify(body, sign(now), 'whsec_x')).id, 'evt_1'); assert.equal((await Krows.webhooks.verify(Buffer.from(body), sign(now), 'whsec_x')).n, 'ñ');
  for (const [b, s, k] of [[body + ' ', sign(now), 'whsec_x'], [body, sign(now, 'other'), 'whsec_x'], [body, sign(now - 1000), 'whsec_x'], [body, null, 'whsec_x'], [body, 't=1,v1=zz', 'whsec_x'], [body, sign(now), '']]) await assert.rejects(webhooks.verify(b, s, k), { code: 'signature_invalid' });
});

const dir = mkdtempSync(join(tmpdir(), 'krows-')), config = join(dir, 'config.json');
const cli = (args, { input, env = {} } = {}) => new Promise((ok) => { const p = execFile(process.execPath, ['packages/cli/bin/krows.js', ...args], { env: { PATH: process.env.PATH, HOME: dir, KROWS_API: url, KROWS_CONFIG: config, ...env } }, (e, out, err) => ok({ code: e?.code ?? 0, out, err })); p.stdin.end(input ?? ''); });
test('command line: key, fields and exit codes', async () => {
  assert.match((await cli(['invoices', 'list'])).err, /krows login/);
  answers = [[200, { name: 'Estudio Sol', api_key: {} }]]; const l = await cli(['login'], { input: 'sk_test_secret\n' });
  assert.equal(l.code, 0); assert.ok(!(l.out + l.err).includes('sk_test_secret')); assert.equal(JSON.parse(readFileSync(config, 'utf8')).test, 'sk_test_secret'); if (process.platform !== 'win32') assert.equal(statSync(config).mode & 0o777, 0o600);
  seen.length = 0; answers = [[201, { id: 'inv_1' }]]; assert.equal((await cli(['invoices', 'create', '-d', 'customer=cus_1', '-d', 'lines[0][description]=Sofa 2', '-d', 'lines[0][unit_price]=60.5', '-d', 'issue=true'])).code, 0);
  assert.deepEqual(JSON.parse(seen[0].body), { customer: 'cus_1', lines: [{ description: 'Sofa 2', unit_price: 60.5 }], issue: true });
  answers = [[404, { error: { type: 'invalid_request_error', code: 'resource_missing', message: 'No such customer' } }]]; const e = await cli(['customers', 'get', 'cus_x']); assert.equal(e.code, 2); assert.match(e.err, /No such customer/);
  assert.match((await cli(['invoces'])).err, /Did you mean invoices/); assert.match((await cli(['customers', 'create', '-d', '__proto__[x]=1'])).err, /not a field/);
});
test('command line: live asks first', async () => {
  const env = { KROWS_KEY: 'sk_live_x' }; assert.match((await cli(['customers', 'list'], { env })).err, /Add --live/);
  seen.length = 0; assert.match((await cli(['invoices', 'delete', 'inv_1', '--live'], { env })).err, /--yes/); assert.equal(seen.length, 0);
  assert.equal((await cli(['invoices', 'delete', 'inv_1', '--live', '--yes'], { env })).code, 0); assert.equal(seen.length, 1);
});
test('command line: text from others can\'t touch the terminal', async () => { answers = [[200, { object: 'list', data: [{ object: 'customer', id: 'cus_1', name: 'a\u001b[2Jb' }], has_more: false }]]; assert.ok(!(await cli(['customers', 'list'])).out.includes('\u001b')); });
test('every command has help', async () => { const { ROUTES, FIELDS } = await import('../packages/cli/src/commands.js'); for (const [r, f] of ROUTES) assert.ok(FIELDS[`${r}.${f}`]?.d, `${r}.${f}`); });
