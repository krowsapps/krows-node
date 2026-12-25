# @krows/sdk

The official [Krows](https://krows.app) library for JavaScript and TypeScript. Customers, invoices, payments, stock, expenses and team.

```bash
npm install @krows/sdk
```

It has no dependencies and runs in Node.js 20 or later, Deno, Bun and edge workers. Create a key in [Developers](https://app.krows.app/?devs=api). Test keys, which start with `sk_test_`, work on sample data that only you see.

```javascript
import Krows from '@krows/sdk';

const krows = new Krows(process.env.KROWS_KEY);

const invoice = await krows.invoices.create({
  customer: 'cus_01000000000040008000000000000001',
  lines: [{ description: 'Consulting', quantity: 6, unit_price: 60 }],
  issue: true,
});
console.log(invoice.number, invoice.total);
```

Every route of the [API](https://developers.krows.app/api/) has its function, with types:

```javascript
await krows.customers.get('cus_…');
await krows.invoices.markPaid('inv_…', { method: 'bank_transfer' });
await krows.team.people.list();
await krows.request('GET', '/invoices', { limit: 5 }); // or any route by hand
```

**Lists.** `await` gives you one page and `for await` goes through all of them.

```javascript
for await (const invoice of krows.invoices.list({ status: 'open' })) console.log(invoice.number);
```

**Files.**

```javascript
import { readFile, writeFile } from 'node:fs/promises';

await krows.expenses.create({ file: await readFile('receipt.pdf'), filename: 'receipt.pdf' });
await writeFile('invoice.pdf', await krows.invoices.pdf('inv_…'));
```

**Errors.** They always say what to fix. `code` never changes, so use it in your program.

```javascript
import { KrowsError } from '@krows/sdk';

try {
  await krows.customers.create({ name: 'Bar Pepe', external_id: 'crm-1042' });
} catch (e) {
  if (e instanceof KrowsError && e.code === 'external_id_taken') console.log('Already there:', e.existing);
  else throw e;
}
```

**Retries.** A cut connection, a 429 or a 502 is tried again twice, always with the same `Idempotency-Key`, so nothing is done twice. Change it with `new Krows(key, { maxRetries: 0, timeout: 10_000 })`, or set your own key per request: `krows.invoices.create({ … }, { idempotencyKey: 'order-1234' })`.

**Many companies.** With a [developer key](https://developers.krows.app/platform/), one key works for all your customers.

```javascript
const account = await krows.accounts.create({ name: 'Bar Pepe', tax_id: 'B87654323' });
await krows.withAccount(account.id).invoices.list();
```

**Webhooks.** Pass the body exactly as it arrived.

```javascript
import { webhooks } from '@krows/sdk';

const event = await webhooks.verify(rawBody, request.headers.get('krows-signature'), process.env.KROWS_WEBHOOK_SECRET);
```

For your terminal there is also [`@krows/cli`](https://www.npmjs.com/package/@krows/cli). All the docs are at [developers.krows.app](https://developers.krows.app/sdks/).

Found something wrong? Open an issue, or write to hello@krows.app if it is about your account. Security problems go to hello@krows.app, never to an issue.
