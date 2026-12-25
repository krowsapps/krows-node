// Generated from openapi.json and scripts/types.d.ts by scripts/generate.js. Do not edit it by hand.

export interface KrowsOptions {
  /** Defaults to https://api.krows.app/v1 */
  baseUrl?: string;
  /** Milliseconds before a request is cut. Defaults to 30000 */
  timeout?: number;
  /** How many times a request is tried again after a network error, a 429 or a 5xx. Defaults to 2 */
  maxRetries?: number;
  /** Your own fetch, for tests or proxies */
  fetch?: typeof fetch;
  /** With a developer key, the account (acct_…) every request is for. Defaults to the KROWS_ACCOUNT environment variable */
  account?: string;
}
export interface RequestOptions {
  /** The same key returns the same answer for 24 hours. One is created for you in every POST, PATCH and DELETE */
  idempotencyKey?: string;
  signal?: AbortSignal;
  timeout?: number;
  maxRetries?: number;
  /** With a developer key, the account (acct_…) this request is for */
  account?: string;
}
export interface FileParams {
  file: Blob | Uint8Array | ArrayBuffer;
  /** Name of the file, like invoice.pdf. Required unless file is a File */
  filename?: string;
  external_id?: string;
  metadata?: Record<string, string | number | boolean>;
}
export interface List<T> { object: 'list'; data: T[]; has_more: boolean; url?: string }
/** `await` it to get one page, or use `for await` to go through every page */
export interface ListPromise<T> extends Promise<List<T>>, AsyncIterable<T> {}

export class KrowsError extends Error {
  /** invalid_request_error, authentication_error, rate_limit_error, api_error or connection_error */
  type: string;
  /** Never changes. Every code is explained in https://developers.krows.app/errors/ */
  code: string;
  /** 0 when there was no answer */
  status: number;
  param: string | null;
  /** In external_id_taken, the ID of the object that already has it */
  existing: string | null;
  docUrl: string | null;
  /** Send it to hello@krows.app if you need help with a request */
  requestId: string | null;
}

export interface WebhookOptions {
  /** Seconds of difference allowed between the signature and now. Defaults to 300 */
  tolerance?: number;
}
export const webhooks: {
  /** Checks the Krows-Signature header and returns the event. Throws a KrowsError with code signature_invalid if it isn't from Krows. Pass the body exactly as it arrived */
  verify(body: string | Uint8Array | ArrayBuffer, signature: string | null | undefined, secret: string, options?: WebhookOptions): Promise<Event>;
};

export default class Krows {
  /** Without a key it uses the KROWS_KEY environment variable */
  constructor(key?: string, options?: KrowsOptions);
  static webhooks: typeof webhooks;
  /** The same key acting for one of your accounts. Only for developer keys: https://developers.krows.app/platform/ */
  withAccount(account: string): Krows;
  /** Any route, including ones newer than this version of the library */
  request<T = any>(method: string, path: string, params?: Record<string, any>, options?: RequestOptions): Promise<T>;
  /* RESOURCES */
}
