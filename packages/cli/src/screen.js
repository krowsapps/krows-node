// What the terminal shows. Colors only when someone is looking.
import process from 'node:process';
export const tty = !!process.stdout.isTTY;
const color = process.env.FORCE_COLOR ? process.env.FORCE_COLOR !== '0' : tty && !process.env.NO_COLOR && process.env.TERM !== 'dumb';
const paint = (a, b) => (s) => (color ? `\x1b[${a}m${s}\x1b[${b}m` : String(s));
export const bold = paint(1, 22), dim = paint(2, 22), green = paint(32, 39), red = paint(31, 39), yellow = paint(33, 39), blue = paint(36, 39);
// Names and notes come from other people: nothing in them can move the cursor or change the colors
export const clean = (s) => String(s).replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').replace(/[\t\n]+/g, ' ');
export const out = (s = '') => process.stdout.write(s + '\n');
export const say = (s = '') => process.stderr.write(s + '\n');

export function json(x) {
  const s = JSON.stringify(x, null, 2).replace(/[\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  if (!color) return s;
  return s.replace(/^(\s*)("(?:[^"\\]|\\.)*")(: )?/gm, (_, a, k, c) => a + (c ? k + c : green(k))).replace(/(: )("(?:[^"\\]|\\.)*"|-?\d[\d.e+-]*|true|false|null)(,?)$/gm, (_, a, v, c) => a + (v[0] === '"' ? green(v) : blue(v)) + c);
}

const width = (s) => { let n = 0; for (const c of s.replace(/\x1b\[\d+m/g, '')) n += /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\u{1f300}-\u{1faff}]/u.test(c) ? 2 : /\p{M}/u.test(c) ? 0 : 1; return n; };
export function table(rows, cols) {
  const cells = [cols.map((c) => dim(c.title)), ...rows.map((r) => cols.map((c) => c.show(r)))], ws = cols.map((_, i) => Math.max(...cells.map((r) => width(r[i])))), max = process.stdout.columns || 120;
  // If it doesn't fit, columns are dropped from the right, never the first two
  let last = cols.length; while (last > 2 && ws.slice(0, last).reduce((a, b) => a + b + 2, -2) > max) last--;
  return cells.map((r) => r.slice(0, last).map((x, i) => { const gap = ' '.repeat(ws[i] - width(x)); return cols[i].right ? gap + x : i === last - 1 ? x : x + gap; }).join('  ')).join('\n');
}
const STATE = { paid: green, issued: blue, open: blue, approved: green, active: green, rejected: red, void: dim, canceled: dim, draft: dim, processing: yellow, pending_approval: yellow, needs_review: yellow, overdue: red };
const day = (s) => (s ? String(s).slice(0, 10) : '');
const money = (r, v) => (v === null || v === undefined ? '' : Number(v).toFixed(2) + (r.currency ? ` ${clean(r.currency)}` : ''));
const text = (title, f, max = 38) => ({ title, show: (r) => { const s = clean(f(r) ?? ''); return s.length > max ? s.slice(0, max - 1) + '…' : s; } });
const amount = (title, k) => ({ title, right: true, show: (r) => money(r, r[k]) });
const state = { title: 'status', show: (r) => (STATE[r.overdue && r.status === 'open' ? 'overdue' : r.status] ?? String)(r.overdue && r.status === 'open' ? 'overdue' : clean(r.status ?? '')) };
const id = { title: 'id', show: (r) => clean(r.id ?? '') };
export const COLUMNS = {
  customer: [text('name', (r) => r.name), text('tax id', (r) => r.tax_id), text('email', (r) => r.email), id],
  product: [text('name', (r) => r.name), amount('price', 'price'), { title: 'stock', right: true, show: (r) => (r.track_stock ? String(r.stock) : '') }, text('sku', (r) => r.sku, 20), id],
  invoice: [text('number', (r) => r.number ?? '(draft)', 24), state, text('customer', (r) => r.customer_details?.name), amount('total', 'total'), { title: 'due', show: (r) => day(r.due_date) }, id],
  payment: [{ title: 'date', show: (r) => day(r.paid_at) }, amount('amount', 'amount'), text('method', (r) => r.method, 16), text('invoice', (r) => r.invoice_number ?? r.invoice), id],
  payment_link: [text('name', (r) => r.name), amount('price', 'unit_price'), { title: 'active', show: (r) => (r.active ? green('yes') : dim('no')) }, id],
  subscription: [text('customer', (r) => r.customer_details?.name ?? r.customer), state, amount('amount', 'amount'), id],
  supplier: [text('name', (r) => r.name), text('tax id', (r) => r.tax_id), text('email', (r) => r.email), id],
  expense: [{ title: 'date', show: (r) => day(r.date) }, text('supplier', (r) => r.supplier_details?.name ?? r.description), state, amount('total', 'total'), id],
  stock_movement: [{ title: 'date', show: (r) => day(r.created) }, text('type', (r) => r.type, 16), { title: 'quantity', right: true, show: (r) => String(r.quantity ?? '') }, text('note', (r) => r.note), id],
  warehouse: [text('name', (r) => r.name), id],
  event: [{ title: 'when', show: (r) => clean(String(r.created ?? '').slice(0, 19).replace('T', ' ')) }, text('type', (r) => r.type), text('object', (r) => r.data?.id, 40), id],
  webhook_endpoint: [text('url', (r) => r.url, 60), { title: 'active', show: (r) => (r.active ? green('yes') : dim('no')) }, id],
};
// Anything else: the first simple fields it has
export const columnsFor = (rows) => COLUMNS[rows[0].object] ?? (() => { const ks = Object.keys(rows[0]).filter((k) => !['object', 'mode', 'id'].includes(k) && ['string', 'number', 'boolean'].includes(typeof rows[0][k])).slice(0, 4); return [...ks.map((k) => text(k, (r) => r[k])), ...(rows[0].id ? [id] : [])]; })();
