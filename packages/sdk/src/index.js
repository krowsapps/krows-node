// Official Krows library. No dependencies: it runs in Node.js 20+, Deno, Bun and edge workers. Keep your key on the server.
import { ROUTES, VERSION_API } from './routes.js';

export const VERSION = '1.1.0';
const RETRY = new Set([408, 425, 429, 502, 503, 504]);
const env = (k) => globalThis.process?.env?.[k];

export class KrowsError extends Error {
  constructor(message, { type = 'api_error', code = 'unknown', status = 0, param = null, existing = null, docUrl = null, requestId = null, cause } = {}) {
    super(message, cause ? { cause } : undefined);
    Object.assign(this, { type, code, status, param, existing, docUrl, requestId });
  }
  get name() { return 'KrowsError'; }
}

const query = (q) => {
  const s = new URLSearchParams();
  for (const [k, v] of Object.entries(q ?? {})) if (v !== undefined && v !== null) s.set(k, v instanceof Date ? v.toISOString().slice(0, 10) : String(v));
  return s.size ? `?${s}` : '';
};
const wait = (ms, signal) => new Promise((ok, no) => {
  const t = setTimeout(done, ms);
  function done() { signal?.removeEventListener('abort', cut); ok(); }
  function cut() { clearTimeout(t); no(signal.reason); }
  signal?.addEventListener('abort', cut, { once: true });
});
function form({ file, filename, metadata, ...rest }) {
  const f = new FormData(), blob = file instanceof Blob ? file : new Blob([file]), name = filename ?? file.name;
  if (!name) throw new KrowsError('Say the name of the file in filename, like invoice.pdf.', { type: 'invalid_request_error', code: 'parameter_missing', param: 'filename' });
  f.append('file', blob, name);
  if (metadata) f.append('metadata', JSON.stringify(metadata));
  for (const [k, v] of Object.entries(rest)) if (v !== undefined && v !== null) f.append(k, String(v));
  return f;
}

export default class Krows {
  #key; #o;
  constructor(key = env('KROWS_KEY'), { baseUrl = env('KROWS_API') ?? 'https://api.krows.app/v1', timeout = 30_000, maxRetries = 2, fetch: f, account = env('KROWS_ACCOUNT') } = {}) {
    if (!/^(sk|rk)_(test|live)_/.test(String(key ?? ''))) throw new KrowsError('Krows needs a secret key, which starts with sk_test_, sk_live_, rk_test_ or rk_live_. Create one at https://app.krows.app/?devs=api, or at https://developers.krows.app/console/ if it is for your customers', { type: 'authentication_error', code: 'key_missing' });
    this.#key = key;
    this.#o = { baseUrl: baseUrl.replace(/\/$/, ''), timeout, maxRetries, account, fetch: f ?? ((...a) => globalThis.fetch(...a)) };
    for (const [resource, fn, method, path, flags] of ROUTES) {
      let r = this;
      for (const x of resource.split('.')) r = r[x] ??= {};
      r[fn] = (...args) => {
        let p = path;
        for (const [hole, k] of path.matchAll(/\{(\w+)\}/g)) {
          const id = args.shift();
          if (typeof id !== 'string' || !id) throw new KrowsError(`${resource}.${fn} needs the ${k} first.`, { type: 'invalid_request_error', code: 'parameter_missing', param: k });
          p = p.replace(hole, encodeURIComponent(id));
        }
        const [params, options] = args;
        return flags.includes('l') ? this.#list(p, params, options) : this.#send(method, p, params, options, flags.includes('b'));
      };
    }
  }

  // The same key acting for one of your accounts. Only for developer keys
  withAccount(account) { return new Krows(this.#key, { ...this.#o, account }); }

  request(method, path, params, options) { return this.#send(method.toUpperCase(), path.replace(/^(\/v1)?\/?/, '/'), params, options); }

  // A page if you await it, every object if you go through it with for await
  #list(path, params = {}, options) {
    let first;
    const page = () => first ??= this.#send('GET', path, params, options), me = this;
    return {
      then: (a, b) => page().then(a, b), catch: (b) => page().catch(b), finally: (c) => page().finally(c), [Symbol.toStringTag]: 'Promise',
      async *[Symbol.asyncIterator]() {
        let p = await page();
        for (;;) {
          yield* p.data;
          const last = p.data.at(-1)?.id;
          if (!p.has_more || !last) return;
          p = await me.#send('GET', path, { ...params, starting_after: last }, options);
        }
      },
    };
  }

  async #send(method, path, params, options = {}, binary = false) {
    const { timeout = this.#o.timeout, maxRetries = this.#o.maxRetries, account = this.#o.account, signal } = options, get = method === 'GET';
    const headers = { Authorization: `Bearer ${this.#key}`, Accept: binary ? '*/*' : 'application/json', 'User-Agent': `krows-node/${VERSION}`, 'Krows-Client': `krows-node/${VERSION} api/${VERSION_API}` };
    if (account) headers['Krows-Account'] = account;
    let body;
    if (!get) {
      // The same key in every try: if the first one did arrive, it isn't done twice
      headers['Idempotency-Key'] = options.idempotencyKey ?? crypto.randomUUID();
      if (params?.file) body = form(params);
      else if (params) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(params); }
    }
    const url = this.#o.baseUrl + path + (get ? query(params) : '');
    for (let n = 0; ; n++) {
      let r, cause;
      const clock = AbortSignal.timeout(timeout);
      try {
        r = await this.#o.fetch(url, { method, headers, body, signal: signal ? AbortSignal.any([signal, clock]) : clock });
        if (r.ok) return binary ? new Uint8Array(await r.arrayBuffer()) : await r.json();
      } catch (e) { if (signal?.aborted) throw signal.reason; cause = e; r = undefined; }
      if (n < maxRetries && (cause || RETRY.has(r.status))) {
        const asked = Number(r?.headers.get('retry-after')) * 1000;
        await r?.body?.cancel();
        await wait(asked > 0 ? Math.min(asked, 60_000) : Math.min(500 * 2 ** n, 8000) * (0.75 + Math.random() / 2), signal);
        continue;
      }
      if (cause) throw new KrowsError(cause.name === 'TimeoutError' ? `Krows did not answer in ${timeout / 1000} seconds.` : 'Could not connect to Krows. Check your connection.', { type: 'connection_error', code: cause.name === 'TimeoutError' ? 'timeout' : 'connection_failed', cause });
      const e = (await r.json().catch(() => null))?.error ?? {};
      throw new KrowsError(e.message ?? `Krows answered ${r.status}.`, { type: e.type, code: e.code, status: r.status, param: e.param, existing: e.existing, docUrl: e.doc_url, requestId: r.headers.get('request-id') });
    }
  }
}

const enc = new TextEncoder();
const bad = (m) => new KrowsError(m, { type: 'invalid_request_error', code: 'signature_invalid' });
export const webhooks = {
  async verify(body, signature, secret, { tolerance = 300 } = {}) {
    if (!secret) throw bad('The secret of the endpoint is missing. It starts with whsec_.');
    const parts = String(signature ?? '').split(',').map((x) => x.trim().split('=')), t = parts.find(([k]) => k === 't')?.[1], v1 = parts.filter(([k, v]) => k === 'v1' && /^[0-9a-f]{64}$/.test(v ?? '')).map(([, v]) => v);
    if (!/^\d+$/.test(t ?? '') || !v1.length) throw bad('The Krows-Signature header is missing or is not complete.');
    if (Math.abs(Date.now() / 1000 - Number(t)) > tolerance) throw bad('The signature is too old. Check the clock of your server.');
    const raw = typeof body === 'string' ? enc.encode(body) : new Uint8Array(body?.buffer ?? body, body?.byteOffset ?? 0, body?.byteLength), head = enc.encode(`${t}.`), all = new Uint8Array(head.length + raw.length);
    all.set(head); all.set(raw, head.length);
    const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
    for (const v of v1) if (await crypto.subtle.verify('HMAC', key, Uint8Array.from(v.match(/../g), (x) => parseInt(x, 16)), all)) return JSON.parse(new TextDecoder().decode(raw));
    throw bad('The signature does not match. Pass the body exactly as it arrived and check the secret.');
  },
};
Krows.webhooks = webhooks;
