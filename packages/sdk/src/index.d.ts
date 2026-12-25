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
  readonly customers: {
    /** Create a customer */
    create(params: CustomersCreateParams, options?: RequestOptions): Promise<Customer>;
    /** List customers */
    list(params?: CustomersListParams, options?: RequestOptions): ListPromise<Customer>;
    /** Get a customer */
    get(id: string, options?: RequestOptions): Promise<Customer>;
    /** Change a customer. Only the fields you send change. Invoices already issued keep the old data. */
    update(id: string, params?: CustomersUpdateParams, options?: RequestOptions): Promise<Customer>;
  };
  readonly products: {
    /** Create a product */
    create(params: ProductsCreateParams, options?: RequestOptions): Promise<Product>;
    /** List products */
    list(params?: ProductsListParams, options?: RequestOptions): ListPromise<Product>;
    /** Get a product */
    get(id: string, options?: RequestOptions): Promise<Product>;
    /** Change a product. Only the fields you send change. */
    update(id: string, params?: ProductsUpdateParams, options?: RequestOptions): Promise<Product>;
    /** Get the stock. Total units and how many are in each warehouse. */
    stock(id: string, options?: RequestOptions): Promise<{
      object: string;
      mode: string;
      product: string | null;
      track_stock: boolean;
      total: number;
      minimum: number | null;
      below_minimum: boolean;
      warehouses: Array<{
        warehouse: string | null;
        name: string;
        quantity: number;
      }>;
    }>;
    /** Change the stock. If two changes arrive at once, both count. Turns on `track_stock` if it was off. */
    adjustStock(id: string, params: ProductsAdjustStockParams, options?: RequestOptions): Promise<{
      object: string;
      mode: string;
      product: string | null;
      track_stock: boolean;
      total: number;
      minimum: number | null;
      below_minimum: boolean;
      warehouses: Array<{
        warehouse: string | null;
        name: string;
        quantity: number;
      }>;
    }>;
  };
  readonly stockMovements: {
    /** List movements */
    list(params?: StockMovementsListParams, options?: RequestOptions): ListPromise<StockMovement>;
    /** Get a movement */
    get(id: string, options?: RequestOptions): Promise<StockMovement>;
  };
  readonly warehouses: {
    /** List warehouses */
    list(params?: WarehousesListParams, options?: RequestOptions): ListPromise<Warehouse>;
    /** Get a warehouse */
    get(id: string, options?: RequestOptions): Promise<Warehouse>;
  };
  readonly invoices: {
    /** Create an invoice. It is created as a draft. With `issue` and `send` you create it, issue it and email it in one go. If the email fails, the invoice is still issued and the answer includes `warnings`. */
    create(params: InvoicesCreateParams, options?: RequestOptions): Promise<Invoice>;
    /** List invoices */
    list(params?: InvoicesListParams, options?: RequestOptions): ListPromise<Invoice>;
    /** Get an invoice */
    get(id: string, options?: RequestOptions): Promise<Invoice>;
    /** Change a draft. Only drafts. If you send `lines`, they replace the ones there were. */
    update(id: string, params?: InvoicesUpdateParams, options?: RequestOptions): Promise<Invoice>;
    /** Delete a draft. Only drafts. An issued invoice is canceled with a credit note. */
    delete(id: string, options?: RequestOptions): Promise<{
      id: string;
      object: string;
      deleted: boolean;
    }>;
    /** Issue a draft. Gives it the next number, today's date and a page to pay it. It also takes the units out of stock. */
    issue(id: string, params?: InvoicesIssueParams, options?: RequestOptions): Promise<Invoice>;
    /** Email an invoice. Sends it with the PDF and a button to pay. You can send it as many times as you need. */
    send(id: string, params?: InvoicesSendParams, options?: RequestOptions): Promise<Invoice>;
    /** Mark as paid. For money that arrived outside Krows. Online payments are marked on their own. */
    markPaid(id: string, params?: InvoicesMarkPaidParams, options?: RequestOptions): Promise<Invoice>;
    /** Create a credit note. Corrects part of an invoice or cancels it whole. It returns the credit note, already issued. If the original was unpaid and you cancel it all, it becomes `void`. */
    creditNote(id: string, params: InvoicesCreditNoteParams, options?: RequestOptions): Promise<Invoice>;
    /** Download the PDF. Returns the file itself, `application/pdf`. */
    pdf(id: string, options?: RequestOptions): Promise<Uint8Array>;
  };
  readonly payments: {
    /** Record a payment. For something you already charged, in cash or on your card terminal. Krows issues its invoice and leaves it paid. To collect money online, use a payment link. */
    create(params: PaymentsCreateParams, options?: RequestOptions): Promise<Payment>;
    /** List payments. Newest payment first, by the date it was paid. */
    list(params?: PaymentsListParams, options?: RequestOptions): ListPromise<Payment>;
    /** Get a payment */
    get(id: string, options?: RequestOptions): Promise<Payment>;
  };
  readonly paymentLinks: {
    /** Create a link. Needs `name` and `unit_price`, or a `product`. If the company hasn't turned on online payments, it is created switched off and the answer includes `warnings`. */
    create(params?: PaymentLinksCreateParams, options?: RequestOptions): Promise<PaymentLink>;
    /** List links */
    list(params?: PaymentLinksListParams, options?: RequestOptions): ListPromise<PaymentLink>;
    /** Get a link */
    get(id: string, options?: RequestOptions): Promise<PaymentLink>;
    /** Change a link. Those already subscribed keep the price they signed up for. */
    update(id: string, params?: PaymentLinksUpdateParams, options?: RequestOptions): Promise<PaymentLink>;
  };
  readonly subscriptions: {
    /** Get a subscription */
    get(id: string, options?: RequestOptions): Promise<Subscription>;
    /** List subscriptions */
    list(params?: SubscriptionsListParams, options?: RequestOptions): ListPromise<Subscription>;
    /** Cancel */
    cancel(id: string, params?: SubscriptionsCancelParams, options?: RequestOptions): Promise<Subscription>;
    /** Undo a cancellation. Only while `cancel_at_period_end` is `true`. */
    resume(id: string, options?: RequestOptions): Promise<Subscription>;
  };
  readonly suppliers: {
    /** Create a supplier */
    create(params: SuppliersCreateParams, options?: RequestOptions): Promise<Supplier>;
    /** List suppliers */
    list(params?: SuppliersListParams, options?: RequestOptions): ListPromise<Supplier>;
    /** Get a supplier */
    get(id: string, options?: RequestOptions): Promise<Supplier>;
    /** Change a supplier. Only the fields you send change. */
    update(id: string, params?: SuppliersUpdateParams, options?: RequestOptions): Promise<Supplier>;
  };
  readonly expenses: {
    /** Create an expense. Needs `taxes` or `total`. It comes out approved, or waiting for approval if your company has set an amount for that. */
    create(params?: ExpensesCreateParams | FileParams, options?: RequestOptions): Promise<Expense>;
    /** List expenses */
    list(params?: ExpensesListParams, options?: RequestOptions): ListPromise<Expense>;
    /** Get an expense */
    get(id: string, options?: RequestOptions): Promise<Expense>;
    /** Change an expense. Until it is paid. If it was `needs_review` and nothing is missing any more, it moves on by itself. */
    update(id: string, params?: ExpensesUpdateParams, options?: RequestOptions): Promise<Expense>;
    /** Delete an expense. Until it is paid. Its file goes with it. */
    delete(id: string, options?: RequestOptions): Promise<{
      id: string;
      object: string;
      deleted: boolean;
    }>;
    /** Approve. If your company has chosen approvers, the key must belong to one of them. */
    approve(id: string, options?: RequestOptions): Promise<Expense>;
    /** Reject */
    reject(id: string, params?: ExpensesRejectParams, options?: RequestOptions): Promise<Expense>;
    /** Mark as paid. It only records it. It doesn't move any money. */
    markPaid(id: string, params?: ExpensesMarkPaidParams, options?: RequestOptions): Promise<Expense>;
    /** Download the file. Returns the original file, with its own type. */
    file(id: string, options?: RequestOptions): Promise<Uint8Array>;
  };
  readonly account: {
    /** Get the account */
    get(options?: RequestOptions): Promise<Account>;
  };
  readonly accounts: {
    /** Create an account. It works in test mode right away. The same `tax_id` cannot be in two of your accounts. */
    create(params: AccountsCreateParams, options?: RequestOptions): Promise<ConnectedAccount>;
    /** List accounts */
    list(params?: AccountsListParams, options?: RequestOptions): ListPromise<ConnectedAccount>;
    /** Get an account */
    get(id: string, options?: RequestOptions): Promise<ConnectedAccount>;
    /** Change an account. Once it is authorized, `tax_id` and `legal_name` come from its documents and no longer change. */
    update(id: string, params?: AccountsUpdateParams, options?: RequestOptions): Promise<ConnectedAccount>;
    /** Archive an account. It stops issuing at once and cannot be brought back. Its data can still be read. */
    delete(id: string, options?: RequestOptions): Promise<ConnectedAccount>;
    /** Ask for authorization. Returns a link that works for 30 days. Whoever represents the company opens it, identifies themselves and signs. Needs a card in your console. */
    authorizationLink(id: string, params?: AccountsAuthorizationLinkParams, options?: RequestOptions): Promise<{
      object: string;
      account: string | null;
      url: string;
      sent_to: string | null;
      expires: string | null;
    }>;
  };
  readonly webhookEndpoints: {
    /** Create an endpoint. This is the only time you will see the `secret`. Without `events`, it receives everything. */
    create(params: WebhookEndpointsCreateParams, options?: RequestOptions): Promise<WebhookEndpoint>;
    /** List endpoints */
    list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<WebhookEndpoint>;
    /** Get an endpoint */
    get(id: string, options?: RequestOptions): Promise<WebhookEndpoint>;
    /** Change an endpoint */
    update(id: string, params?: WebhookEndpointsUpdateParams, options?: RequestOptions): Promise<WebhookEndpoint>;
    /** Delete an endpoint */
    delete(id: string, options?: RequestOptions): Promise<{
      id: string;
      object: string;
      deleted: boolean;
    }>;
    /** Send a test event. Sends a `test.ping`. You will see what your server answered in Developers. */
    test(id: string, options?: RequestOptions): Promise<{
      object: string;
      webhook_endpoint: string;
      event: string;
    }>;
  };
  readonly events: {
    /** List events */
    list(params?: EventsListParams, options?: RequestOptions): ListPromise<Event>;
    /** Get an event */
    get(id: string, options?: RequestOptions): Promise<Event>;
  };
  readonly testHelpers: {
    /** Start over. Deletes your sandbox and puts the sample data back. */
    reset(options?: RequestOptions): Promise<{
      object: string;
      done: boolean;
    }>;
    readonly paymentLinks: {
      /** Pay a link. Does what a customer would: creates the payment, its invoice and, if it applies, the subscription. */
      pay(id: string, params?: TestHelpersPaymentLinksPayParams, options?: RequestOptions): Promise<{
        object: string;
        payment_link: string;
        payment: string | null;
        invoice: string | null;
        subscription: string | null;
      }>;
    };
  };
  readonly team: {
    readonly people: {
      /** List people */
      list(params?: TeamPeopleListParams, options?: RequestOptions): ListPromise<any>;
      /** Add someone */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** One person, with their time off */
      get(id: string, options?: RequestOptions): Promise<any>;
      /** Change their data */
      update(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Delete someone added by mistake */
      delete(id: string, options?: RequestOptions): Promise<any>;
      /** Start offboarding, with end_date and reason */
      offboard(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Undo it */
      reactivate(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Invite them again */
      invite(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Finish their onboarding */
      activate(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly teams: {
      /** List teams */
      list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
      /** Create a team */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Change it */
      update(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Delete it */
      delete(id: string, options?: RequestOptions): Promise<any>;
    };
    readonly timeOff: {
      /** List time off */
      list(params?: TeamTimeOffListParams, options?: RequestOptions): ListPromise<any>;
      /** Add time off, with person_id, type, from and to */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Days left for each person */
      balances(options?: RequestOptions): Promise<any>;
      /** Approve it */
      approve(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Decline it */
      decline(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Cancel it */
      cancel(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly holidays: {
      /** Public and company holidays */
      list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
    };
    readonly clockIns: {
      /** List clock-ins */
      list(params?: TeamClockInsListParams, options?: RequestOptions): ListPromise<any>;
      /** Add or correct one */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly shifts: {
      /** List shifts between from and to */
      list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
      /** Save several at once, in shifts */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Delete those in ids */
      delete(options?: RequestOptions): Promise<any>;
      /** Publish them, and tell people with notify */
      publish(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Copy a week to another, with to_start */
      copy(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly payments: {
      /** Payments to people */
      list(params?: TeamPaymentsListParams, options?: RequestOptions): ListPromise<any>;
      /** Create one, with person_id, type, description and amount */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Approve it */
      approve(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Decline a payment */
      decline(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Mark a payment as paid */
      markPaid(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly payroll: {
      /** Spanish payslips for a month, like 2027-01 */
      get(month: string, options?: RequestOptions): Promise<any>;
      /** Close the month */
      close(month: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly jobs: {
      /** List jobs */
      list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
      /** Create a job */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Change a job */
      update(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly candidates: {
      /** List candidates */
      list(params?: TeamCandidatesListParams, options?: RequestOptions): ListPromise<any>;
      /** Add a candidate, for example from your careers page */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Move to another stage */
      move(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** Hire, and create the person */
      hire(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
    readonly contracts: {
      /** Contracts and whether they are signed */
      list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
    };
    readonly documents: {
      /** Company documents and who signed them */
      list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
    };
    readonly tasks: {
      /** Onboarding and offboarding tasks */
      list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
    };
    readonly performance: {
      /** Goals, reviews and meetings */
      get(options?: RequestOptions): Promise<any>;
    };
    readonly surveys: {
      /** Survey results, always anonymous */
      get(options?: RequestOptions): Promise<any>;
    };
    readonly trainings: {
      /** Training */
      get(options?: RequestOptions): Promise<any>;
    };
    readonly reports: {
      /** Absence, turnover and overtime for a year */
      get(options?: RequestOptions): Promise<any>;
    };
    readonly metrics: {
      /** Team figures with no personal data, for investors */
      get(options?: RequestOptions): Promise<any>;
    };
  };
  readonly round: {
    /** Your round: status, goal, raised, investors, dates and contract */
    get(options?: RequestOptions): Promise<any>;
  };
  readonly investments: {
    /** List investments */
    list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
    /** One investment */
    get(id: string, options?: RequestOptions): Promise<any>;
  };
  readonly milestones: {
    /** Milestones and where each one is */
    list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
  };
  readonly rewards: {
    /** Rewards for investors */
    list(params?: { limit?: number; starting_after?: string }, options?: RequestOptions): ListPromise<any>;
  };
  readonly checkout: {
    readonly sessions: {
      /** Create a session and send the investor to its url */
      create(params?: Record<string, any>, options?: RequestOptions): Promise<any>;
      /** open, complete or expired */
      get(id: string, options?: RequestOptions): Promise<any>;
      /** Close it so it can no longer be paid */
      expire(id: string, params?: Record<string, any>, options?: RequestOptions): Promise<any>;
    };
  };
}

// ---------------------------------------------------------------- Objects
export interface Customer {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** Name of the company or person. */
  name: string;
  /** Whether it is a company or a private individual. It changes how tax is worked out. Defaults to `company`. */
  type: "company" | "individual";
  /** Where invoices are sent. */
  email: string | null;
  /** Phone number. */
  phone: string | null;
  /** Spanish tax IDs are checked by their control letter. EU companies are checked in VIES. */
  tax_id: string | null;
  /** `valid`, `valid_vies` (found in the EU database) or `unverified`. */
  tax_id_status: string | null;
  /** Two-letter country code. Defaults to the country of your company. */
  country: string | null;
  /** Full address, on one line. */
  address: string | null;
  /** Currency of their invoices when you don't send one. */
  currency: string | null;
  /** Internal notes. The customer never sees them. */
  notes: string | null;
  /** Labels to group customers. */
  tags: unknown[] | null;
  /** Whether they agreed to receive marketing messages. */
  marketing_consent: boolean;
  /** Archived objects no longer show up in lists or in the app. Send `false` to bring it back. */
  archived: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
  /** When it was created. */
  created: string;
}

export interface Product {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** Name, as it will appear on invoices. */
  name: string;
  /** Longer text about the product. */
  description: string | null;
  /** `good`, `service` or `digital`. It changes how tax is worked out abroad. Defaults to `good`. */
  type: "good" | "service" | "digital";
  /** Price without tax. */
  price: number | null;
  /** Tax percentage. Defaults to 21 in Spain and 0 in the United States. */
  tax_rate: number | null;
  /** Your reference. */
  sku: string | null;
  /** EAN, UPC or any other code. */
  barcode: string | null;
  /** Free text to group products. */
  category: string | null;
  /** Unit you sell it in. */
  unit: "unit" | "kg" | "g" | "l" | "ml" | "hour" | "box" | "pack" | null;
  /** What it costs you, without tax. */
  cost: number | null;
  /** Page of the product. */
  url: string | null;
  /** `false` for things you buy but don't sell, like ingredients. */
  sellable: boolean;
  /** Turn it on to keep stock of this product. */
  track_stock: boolean;
  /** Units you have now. When creating, it needs `track_stock`. Later, change it with stock. */
  stock: number | null;
  /** Krows warns you when stock drops below this number. */
  stock_minimum: number | null;
  /** The supplier you buy it from. */
  supplier: string | null;
  /** Archived objects no longer show up in lists or in the app. Send `false` to bring it back. */
  archived: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
  /** When it was created. */
  created: string;
  /** When it last changed. */
  updated: string | null;
}

export interface StockMovement {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** The product that moved. */
  product: string | null;
  /** Why it moved. */
  type: "sale" | "purchase" | "adjustment" | "waste" | "return" | "recipe" | "count" | "production" | "consumption" | "assembly" | "transfer" | "expired";
  /** Positive when stock came in, negative when it went out. */
  quantity: number;
  /** Cost of the product at that moment. */
  unit_cost: number | null;
  /** The note, if there is one. */
  note: string | null;
  /** Where it happened. */
  warehouse: string | null;
  /** The invoice that caused it, for sales and returns. */
  invoice: string | null;
  /** The expense that caused it, for purchases. */
  expense: string | null;
  /** When it was created. */
  created: string;
}

export interface Warehouse {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** Name of the warehouse. */
  name: string;
  /** Where it is. */
  address: string | null;
  /** The one used when you don't say which. */
  main: boolean;
  /** Archived objects no longer show up in lists or in the app. Send `false` to bring it back. */
  archived: boolean;
  /** When it was created. */
  created: string;
}

export interface Invoice {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** Assigned when it is issued, in order and with no gaps. */
  number: string | null;
  /** `draft`, `open` (issued and not paid yet), `paid` or `void`. */
  status: string;
  /** `true` when it is open and past its due date. */
  overdue: boolean;
  /** `standard` needs a customer. `simplified` is the old ticket, for small amounts. `credit_note` corrects another invoice. */
  type: string;
  /** Who the invoice is for. Only simplified invoices can go without one. */
  customer: string | null;
  /** Data of the customer, copied when the invoice is issued. */
  customer_details: {
    name: string;
    type: string;
    tax_id: string | null;
    email: string | null;
    country: string | null;
    address: string | null;
  } | null;
  /** Three-letter code, like `EUR`. */
  currency: string;
  /** What you are charging for, up to 100 lines. */
  lines: Array<{
    product: string | null;
    description: string | null;
    quantity: number;
    unit_price: number;
    discount_percent: number | null;
    tax_rate: number | null;
    type: string;
    amount: number;
  }>;
  /** How tax applies: domestic, reverse charge, intra-community, export and so on. Krows works it out from the customer. */
  tax_treatment: "domestic" | "reverse_charge" | "intra_community" | "oss" | "export" | "not_subject" | "none" | "sales_tax" | null;
  /** Total without tax. */
  subtotal: number;
  /** Tax amount. */
  tax: number | null;
  /** Personal income tax withheld by the customer, in percent. Only between Spanish companies and freelancers. */
  withholding_rate: number | null;
  /** Amount withheld. */
  withholding: number | null;
  /** What the customer pays. */
  total: number;
  /** Date of the invoice. */
  issue_date: string | null;
  /** When it should be paid. Defaults to the payment terms set in Krows. */
  due_date: string | null;
  /** When it was paid. */
  paid_at: string | null;
  /** How it was paid. */
  payment_method: "bank_transfer" | "card" | "bizum" | "cash" | "direct_debit" | "pay_later" | "wallet" | "open_banking" | "other" | "eurc" | "usdc" | "crypto_wallet" | null;
  /** Page where the customer can pay it online. Only while it is open. */
  payment_url: string | null;
  /** When it was last emailed. */
  sent_at: string | null;
  /** On credit notes, the invoice it corrects. */
  credit_note_for: string | null;
  /** On credit notes, why. */
  reason: string | null;
  /** Text shown on the invoice. */
  notes: string | null;
  /** VERI*FACTU data for Spanish companies that use it: status at the Tax Agency, hash and QR address. */
  verifactu: Record<string, any> | null;
  /** Where it came from: by hand or API, a payment, a card terminal or your online store. */
  source: "manual" | "recorded_payment" | "online_payment" | "point_of_sale" | "online_store" | null;
  /** The subscription that created it. */
  subscription: string | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
  /** When it was created. */
  created: string;
  /** When it last changed. */
  updated: string | null;
  /** Only when part of the request could not be done. */
  warnings?: Array<{
    code: string;
    message: string;
  }>;
}

export interface Payment {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** What you were paid, tax included. */
  amount: number;
  /** Three-letter code, like `EUR`. */
  currency: string;
  /** How it was paid. */
  method: "bank_transfer" | "card" | "bizum" | "cash" | "other" | null;
  /** When it was paid. */
  paid_at: string | null;
  /** What it was for. */
  description: string | null;
  /** The invoice of this payment. */
  invoice: string | null;
  /** Number of that invoice. */
  invoice_number: string | null;
  /** Who paid. Needed above the legal limit for simplified invoices. */
  customer: string | null;
  /** Where it came from. */
  source: "manual" | "recorded_payment" | "online_payment" | "point_of_sale" | "online_store" | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
}

export interface PaymentLink {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** The page to share with your customer. */
  url: string;
  /** `one_time` or `subscription`. Defaults to `one_time`. */
  type: "one_time" | "subscription";
  /** Shown to the customer. Defaults to the product's name. */
  name: string;
  /** Text under the name on the payment page. */
  description: string | null;
  /** Fills in the name, price and tax from your catalogue. */
  product: string | null;
  /** Price without tax. Defaults to the product's price. */
  unit_price: number;
  /** Tax percentage, added to the price. */
  tax_rate: number | null;
  /** `good`, `service` or `digital`. */
  product_type: "good" | "service" | "digital" | null;
  /** Three-letter code, like `EUR`. */
  currency: string;
  /** How often a subscription is charged. Defaults to `month`. */
  interval: "day" | "week" | "month" | "year" | null;
  /** Charge every this many intervals. `3` with `month` is every quarter. */
  interval_count: number | null;
  /** Free days before the first charge. */
  trial_days: number | null;
  /** Let the customer choose how many. */
  adjustable_quantity: boolean;
  /** Turns itself off after one payment. */
  single_use: boolean;
  /** When a single-use link stops working. */
  expires_at: string | null;
  /** Whether it can be paid right now. */
  active: boolean;
  /** How many times it has been paid. */
  times_used: number | null;
  /** Total collected with it, tax included. */
  amount_collected: number | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
  /** When it was created. */
  created: string;
  /** Only when part of the request could not be done. */
  warnings?: Array<{
    code: string;
    message: string;
  }>;
}

export interface Subscription {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** `trialing`, `active`, `past_due` (a charge failed), `unpaid`, `paused` or `canceled`. */
  status: string;
  /** Who pays it. */
  customer: string | null;
  /** Data of the customer. */
  customer_details: {
    name: string;
    type: string;
    tax_id: string | null;
    email: string | null;
    country: string | null;
    address: string | null;
  } | null;
  /** The link it was created from. */
  payment_link: string;
  /** Charged each time, tax included. */
  amount: number;
  /** Three-letter code, like `EUR`. */
  currency: string;
  /** How often it is charged. */
  interval: string | null;
  /** Number of intervals between charges. */
  interval_count: number | null;
  /** When the next charge happens. */
  next_payment_at: string | null;
  /** `true` when it will end instead of renewing. */
  cancel_at_period_end: boolean;
  /** When it was canceled. */
  canceled_at: string | null;
  /** When it was created. */
  created: string;
}

export interface Supplier {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** Name of the supplier. */
  name: string;
  /** Tax ID. It cannot repeat among your suppliers. */
  tax_id: string | null;
  /** Two-letter country code. Defaults to the country of your company. */
  country: string | null;
  /** Email address. */
  email: string | null;
  /** Phone number. */
  phone: string | null;
  /** Person you deal with. */
  contact_name: string | null;
  /** Website. */
  website: string | null;
  /** Last four digits of the bank account. */
  iban_last4: string | null;
  /** Usual category of their expenses. */
  category: "purchases" | "software" | "marketing" | "travel" | "meals" | "transport" | "office" | "rent" | "utilities" | "professional_services" | "training" | "supplies" | "equipment" | "fees" | "insurance" | "taxes" | "other" | null;
  /** Internal notes. */
  notes: string | null;
  /** Archived objects no longer show up in lists or in the app. Send `false` to bring it back. */
  archived: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
  /** When it was created. */
  created: string;
}

export interface Expense {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** `processing` while Krows reads the file, then `needs_review`, `pending_approval`, `approved`, `paid` or `rejected`. */
  status: string;
  /** `invoice`, `ticket`, `receipt` or `other`. Defaults to `invoice`. */
  type: "invoice" | "ticket" | "receipt" | "other";
  /** Who you bought it from. */
  supplier: string | null;
  /** Data of the supplier, as read from the document. */
  supplier_details: {
    name: string;
    tax_id: string | null;
    country: string | null;
  } | null;
  /** Number on the document. */
  number: string | null;
  /** Date on the document. Defaults to today. */
  date: string | null;
  /** When you have to pay it. */
  due_date: string | null;
  /** What it was for. */
  description: string | null;
  /** Kind of expense. */
  category: "purchases" | "software" | "marketing" | "travel" | "meals" | "transport" | "office" | "rent" | "utilities" | "professional_services" | "training" | "supplies" | "equipment" | "fees" | "insurance" | "taxes" | "other" | null;
  /** Three-letter code, like `EUR`. */
  currency: string;
  /** Total without tax. */
  subtotal: number | null;
  /** Tax amount. */
  tax: number | null;
  /** One entry per tax rate. Send this or `total`. */
  taxes: Array<{
    rate: number | null;
    base: number | null;
    tax: number | null;
  }> | null;
  /** Personal income tax you withhold from the supplier, in percent. */
  withholding_rate: number | null;
  /** Amount withheld. */
  withholding: number | null;
  /** Total with tax. If you only send this, the expense is saved without any tax. */
  total: number | null;
  /** Whether its tax can be deducted. Defaults to `true`. */
  deductible: boolean;
  /** Whether there is a file to download. */
  has_file: boolean;
  /** Why the file could not be read: `duplicate_file`, `low_quality`, `file_unreadable`, `plan_limit`, `reader_unavailable` or `not_readable`. */
  reading_error: string | null;
  /** How you paid it. */
  payment_method: string | null;
  /** Reference of the payment. */
  payment_reference: string | null;
  /** When you paid it. */
  paid_at: string | null;
  /** Why it was rejected. */
  rejection_reason: string | null;
  /** How it got to Krows: uploaded, photo, email, company card, team or by hand. */
  source: "upload" | "photo" | "email" | "card" | "team" | "manual" | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
  /** When it was created. */
  created: string;
  /** When it last changed. */
  updated: string | null;
}

export interface Account {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** Name of the company in Krows. */
  name: string;
  /** Registered name, the one on invoices. */
  legal_name: string | null;
  /** Tax ID of the company. */
  tax_id: string | null;
  /** Registered address. */
  address: string | null;
  /** Country of the company. */
  country: string | null;
  /** Three-letter code, like `EUR`. */
  currency: string;
  /** Tax used when you don't send one. */
  default_tax_rate: number | null;
  /** Language of invoices and emails. */
  invoice_language: string | null;
  /** Days to pay an invoice when you don't send a due date. */
  payment_terms_days: number | null;
  /** The key you are using: type, name, permissions and when it expires. */
  api_key: {
    type: "full" | "restricted";
    name: string | null;
    /** Only in restricted keys. */
    permissions: Record<string, "read" | "write"> | null;
    expires_at: string | null;
  };
}

export interface ConnectedAccount {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `company` or `individual`. If you don't send it, it comes from the tax ID. */
  type: "company" | "individual";
  /** What you call it. It is not on the invoices. */
  name: string;
  /** Its name on the invoices. For a self-employed person, their full name. Defaults to `name`. */
  legal_name: string | null;
  /** Spanish tax ID: NIF, NIE or CIF. It is checked. */
  tax_id: string | null;
  /** Its address on the invoices. Needed before the authorization. */
  address: string | null;
  /** City where it signs the authorization. */
  city: string | null;
  /** Always `ES` for now. */
  country: string | null;
  /** Whoever represents it. */
  email: string | null;
  /** `true` when it is authorized and can issue real invoices. */
  can_issue_live: boolean;
  /** `status` is `not_started`, `pending`, `active` or `revoked`. `pending` lists what is missing: `company_document`, `identity` or `signature`. */
  authorization: {
    status: string;
    pending: string[];
    requested: string | null;
    authorized: string | null;
  } | null;
  /** Your own ID for this customer. It cannot repeat among your accounts. */
  external_id: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata: Record<string, any>;
  /** `true` if you archived it. */
  archived: boolean;
  /** When it was created. */
  created: string;
}

export interface WebhookEndpoint {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** Where events are sent. It has to be public and start with `https://`. */
  url: string;
  /** Event types to receive. `invoice.*` means all the invoice ones and `*` means everything. */
  events: string[] | null;
  /** Set it to `false` to pause it. */
  active: boolean;
  /** Used to check the signature. Only returned when you create the endpoint. */
  secret?: string | null;
  /** When it was created. */
  created: string;
}

export interface Event {
  /** Unique ID of the object. */
  id: string;
  /** Type of object. */
  object: string;
  /** What happened. See the list of events. */
  type: string;
  /** The company it is from. With a developer key, this is how you know which customer it is. */
  account: string | null;
  /** `test` or `live`, depending on the key you used. */
  mode: string;
  /** When it was created. */
  created: string;
  /** The object it is about, exactly as the API returns it. */
  data: Record<string, any>;
}

// ---------------------------------------------------------------- Parameters
export interface CustomersCreateParams {
  /** Name of the company or person. */
  name: string;
  /** Whether it is a company or a private individual. It changes how tax is worked out. Defaults to `company`. */
  type?: "company" | "individual";
  /** Where invoices are sent. */
  email?: string | null;
  /** Phone number. */
  phone?: string | null;
  /** Spanish tax IDs are checked by their control letter. EU companies are checked in VIES. */
  tax_id?: string | null;
  /** Two-letter country code. Defaults to the country of your company. */
  country?: string;
  /** Full address, on one line. */
  address?: string | null;
  /** Currency of their invoices when you don't send one. */
  currency?: string | null;
  /** Internal notes. The customer never sees them. */
  notes?: string | null;
  /** Labels to group customers. */
  tags?: string[] | null;
  /** Whether they agreed to receive marketing messages. */
  marketing_consent?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface CustomersListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Exact email, in upper or lower case. */
  email?: string;
  /** Exact tax ID. */
  tax_id?: string;
  /** Only of this type. */
  type?: "company" | "individual";
  /** `true` returns only the archived ones. Without it, archived objects are left out. */
  archived?: boolean;
  /** The one with your ID. */
  external_id?: string;
}

export interface CustomersUpdateParams {
  /** Name of the company or person. */
  name?: string;
  /** Whether it is a company or a private individual. It changes how tax is worked out. Defaults to `company`. */
  type?: "company" | "individual";
  /** Where invoices are sent. */
  email?: string | null;
  /** Phone number. */
  phone?: string | null;
  /** Spanish tax IDs are checked by their control letter. EU companies are checked in VIES. */
  tax_id?: string | null;
  /** Two-letter country code. Defaults to the country of your company. */
  country?: string;
  /** Full address, on one line. */
  address?: string | null;
  /** Currency of their invoices when you don't send one. */
  currency?: string | null;
  /** Internal notes. The customer never sees them. */
  notes?: string | null;
  /** Labels to group customers. */
  tags?: string[] | null;
  /** Whether they agreed to receive marketing messages. */
  marketing_consent?: boolean;
  /** Archived objects no longer show up in lists or in the app. Send `false` to bring it back. */
  archived?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface ProductsCreateParams {
  /** Name, as it will appear on invoices. */
  name: string;
  /** Longer text about the product. */
  description?: string | null;
  /** `good`, `service` or `digital`. It changes how tax is worked out abroad. Defaults to `good`. */
  type?: "good" | "service" | "digital";
  /** Price without tax. */
  price?: number;
  /** Tax percentage. Defaults to 21 in Spain and 0 in the United States. */
  tax_rate?: number;
  /** Your reference. */
  sku?: string | null;
  /** EAN, UPC or any other code. */
  barcode?: string | null;
  /** Free text to group products. */
  category?: string | null;
  /** Unit you sell it in. */
  unit?: "unit" | "kg" | "g" | "l" | "ml" | "hour" | "box" | "pack";
  /** What it costs you, without tax. */
  cost?: number | null;
  /** Page of the product. */
  url?: string | null;
  /** `false` for things you buy but don't sell, like ingredients. */
  sellable?: boolean;
  /** Turn it on to keep stock of this product. */
  track_stock?: boolean;
  /** Units you have now. When creating, it needs `track_stock`. Later, change it with stock. */
  stock?: number;
  /** Krows warns you when stock drops below this number. */
  stock_minimum?: number | null;
  /** The supplier you buy it from. */
  supplier?: string | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface ProductsListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Exact reference. */
  sku?: string;
  /** Exact barcode. */
  barcode?: string;
  /** Only of this type. */
  type?: "good" | "service" | "digital";
  /** Only from this supplier. */
  supplier?: string;
  /** `true` returns only the archived ones. Without it, archived objects are left out. */
  archived?: boolean;
  /** The one with your ID. */
  external_id?: string;
}

export interface ProductsUpdateParams {
  /** Name, as it will appear on invoices. */
  name?: string;
  /** Longer text about the product. */
  description?: string | null;
  /** `good`, `service` or `digital`. It changes how tax is worked out abroad. Defaults to `good`. */
  type?: "good" | "service" | "digital";
  /** Price without tax. */
  price?: number;
  /** Tax percentage. Defaults to 21 in Spain and 0 in the United States. */
  tax_rate?: number;
  /** Your reference. */
  sku?: string | null;
  /** EAN, UPC or any other code. */
  barcode?: string | null;
  /** Free text to group products. */
  category?: string | null;
  /** Unit you sell it in. */
  unit?: "unit" | "kg" | "g" | "l" | "ml" | "hour" | "box" | "pack";
  /** What it costs you, without tax. */
  cost?: number | null;
  /** Page of the product. */
  url?: string | null;
  /** `false` for things you buy but don't sell, like ingredients. */
  sellable?: boolean;
  /** Turn it on to keep stock of this product. */
  track_stock?: boolean;
  /** Krows warns you when stock drops below this number. */
  stock_minimum?: number | null;
  /** The supplier you buy it from. */
  supplier?: string | null;
  /** Archived objects no longer show up in lists or in the app. Send `false` to bring it back. */
  archived?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface ProductsAdjustStockParams {
  /** `set` when you have counted, `adjust` to add or take away, `waste` for units you lost. */
  action: "set" | "adjust" | "waste";
  /** The units counted, or the difference. Negative only with `adjust`. */
  quantity: number;
  /** Which warehouse. Defaults to the main one. */
  warehouse?: string | null;
  /** Why, for your history. */
  note?: string | null;
}

export interface StockMovementsListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Only of this product. */
  product?: string;
  /** Only of this type. */
  type?: "sale" | "purchase" | "adjustment" | "waste" | "return" | "recipe" | "count" | "production" | "consumption" | "assembly" | "transfer" | "expired";
}

export interface WarehousesListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** `true` returns only the archived ones. Without it, archived objects are left out. */
  archived?: boolean;
}

export interface InvoicesCreateParams {
  /** Who the invoice is for. Only simplified invoices can go without one. */
  customer?: string | null;
  /** `standard` needs a customer. `simplified` is the old ticket, for small amounts. `credit_note` corrects another invoice. */
  type?: "standard" | "simplified";
  /** What you are charging for, up to 100 lines. */
  lines: Array<{
    /** Fills in the name, price, tax and type from your catalogue, and moves the stock when the invoice is issued. */
    product?: string;
    /** Text of the line. Required without a `product`. */
    description?: string;
    /** Defaults to 1. */
    quantity?: number;
    /** Price of one unit, without tax. Required without a `product`. */
    unit_price?: number;
    /** Discount on this line, in percent. */
    discount_percent?: number;
    /** Tax percentage. Defaults to the product's, or to the one set in your company. */
    tax_rate?: number;
    /** `good`, `service` or `digital`. */
    type?: "good" | "service" | "digital";
  }>;
  /** Three-letter code, like `EUR`. */
  currency?: string;
  /** When it should be paid. Defaults to the payment terms set in Krows. */
  due_date?: string | null;
  /** Personal income tax withheld by the customer, in percent. Only between Spanish companies and freelancers. */
  withholding_rate?: number;
  /** Text shown on the invoice. */
  notes?: string | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
  /** `true` issues the invoice in the same request. If it cannot be issued, nothing is created. */
  issue?: boolean;
  /** `true` also emails it to the customer. It needs `issue`. */
  send?: boolean;
}

export interface InvoicesListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Only in this status. */
  status?: "draft" | "open" | "paid" | "void";
  /** Only of this type. */
  type?: "standard" | "simplified" | "credit_note";
  /** Only from this customer. */
  customer?: string;
  /** Exact invoice number. */
  number?: string;
  /** Issued on this date or later. */
  issued_from?: string;
  /** Issued on this date or earlier. */
  issued_to?: string;
  /** Due on this date or earlier. */
  due_to?: string;
  /** The one with your ID. */
  external_id?: string;
}

export interface InvoicesUpdateParams {
  /** Who the invoice is for. Only simplified invoices can go without one. */
  customer?: string | null;
  /** `standard` needs a customer. `simplified` is the old ticket, for small amounts. `credit_note` corrects another invoice. */
  type?: "standard" | "simplified";
  /** What you are charging for, up to 100 lines. */
  lines?: Array<{
    /** Fills in the name, price, tax and type from your catalogue, and moves the stock when the invoice is issued. */
    product?: string;
    /** Text of the line. Required without a `product`. */
    description?: string;
    /** Defaults to 1. */
    quantity?: number;
    /** Price of one unit, without tax. Required without a `product`. */
    unit_price?: number;
    /** Discount on this line, in percent. */
    discount_percent?: number;
    /** Tax percentage. Defaults to the product's, or to the one set in your company. */
    tax_rate?: number;
    /** `good`, `service` or `digital`. */
    type?: "good" | "service" | "digital";
  }>;
  /** Three-letter code, like `EUR`. */
  currency?: string;
  /** When it should be paid. Defaults to the payment terms set in Krows. */
  due_date?: string | null;
  /** Personal income tax withheld by the customer, in percent. Only between Spanish companies and freelancers. */
  withholding_rate?: number;
  /** Text shown on the invoice. */
  notes?: string | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface InvoicesIssueParams {
  /** Issue it even if this customer is blocked for not paying earlier invoices. */
  ignore_customer_block?: boolean | null;
}

export interface InvoicesSendParams {
  /** Send it to another address instead of the customer's. */
  to?: string | null;
  /** Text at the top of the email. */
  message?: string | null;
}

export interface InvoicesMarkPaidParams {
  /** Defaults to `bank_transfer`. */
  method?: "bank_transfer" | "card" | "bizum" | "cash" | "other";
  /** When you were paid. Defaults to today. */
  date?: string | null;
}

export interface InvoicesCreditNoteParams {
  /** Shown on the credit note. */
  reason: string;
  /** What you are giving back, with positive quantities. Leave it out to cancel the whole invoice. */
  lines?: Array<{
    /** Fills in the name, price, tax and type from your catalogue, and moves the stock when the invoice is issued. */
    product?: string;
    /** Text of the line. Required without a `product`. */
    description?: string;
    /** Defaults to 1. */
    quantity?: number;
    /** Price of one unit, without tax. Required without a `product`. */
    unit_price?: number;
    /** Discount on this line, in percent. */
    discount_percent?: number;
    /** Tax percentage. Defaults to the product's, or to the one set in your company. */
    tax_rate?: number;
    /** `good`, `service` or `digital`. */
    type?: "good" | "service" | "digital";
  }> | null;
  /** `false` when the customer keeps the goods, so the stock doesn't change. Defaults to `true`. */
  restock?: boolean;
}

export interface PaymentsCreateParams {
  /** What you were paid, tax included. */
  amount: number;
  /** How it was paid. */
  method: "bank_transfer" | "card" | "bizum" | "cash" | "other";
  /** What it was for. */
  description?: string | null;
  /** Who paid. Needed above the legal limit for simplified invoices. */
  customer?: string | null;
  /** `good`, `service` or `digital`. Defaults to `service`. */
  product_type?: "good" | "service" | "digital";
  /** Tax included in the amount. Defaults to the one set in your company. */
  tax_rate?: "0" | "4" | "10" | "21" | null;
  /** When you were paid. Defaults to today. */
  date?: string | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface PaymentsListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Only from this customer. */
  customer?: string;
  /** Only with this payment method. */
  method?: "bank_transfer" | "card" | "bizum" | "cash" | "direct_debit" | "pay_later" | "wallet" | "open_banking" | "other" | "eurc" | "usdc" | "crypto_wallet";
  /** Paid on this date or later. */
  paid_from?: string;
  /** Paid on this date or earlier. */
  paid_to?: string;
}

export interface PaymentLinksCreateParams {
  /** Shown to the customer. Defaults to the product's name. */
  name?: string;
  /** Price without tax. Defaults to the product's price. */
  unit_price?: number;
  /** `one_time` or `subscription`. Defaults to `one_time`. */
  type?: "one_time" | "subscription";
  /** Fills in the name, price and tax from your catalogue. */
  product?: string | null;
  /** Text under the name on the payment page. */
  description?: string | null;
  /** Tax percentage, added to the price. */
  tax_rate?: number;
  /** `good`, `service` or `digital`. */
  product_type?: "good" | "service" | "digital";
  /** Three-letter code, like `EUR`. */
  currency?: string;
  /** How often a subscription is charged. Defaults to `month`. */
  interval?: "day" | "week" | "month" | "year";
  /** Charge every this many intervals. `3` with `month` is every quarter. */
  interval_count?: number;
  /** Free days before the first charge. */
  trial_days?: number;
  /** Let the customer choose how many. */
  adjustable_quantity?: boolean;
  /** Turns itself off after one payment. */
  single_use?: boolean;
  /** Only with `single_use`. Defaults to 30. */
  expires_in_days?: number;
  /** Whether it can be paid right now. */
  active?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface PaymentLinksListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Only of this type. */
  type?: "one_time" | "subscription";
  /** Only active ones, or only inactive ones. */
  active?: boolean;
  /** Only of this product. */
  product?: string;
  /** The one with your ID. */
  external_id?: string;
}

export interface PaymentLinksUpdateParams {
  /** Shown to the customer. Defaults to the product's name. */
  name?: string;
  /** Price without tax. Defaults to the product's price. */
  unit_price?: number;
  /** Fills in the name, price and tax from your catalogue. */
  product?: string | null;
  /** Text under the name on the payment page. */
  description?: string | null;
  /** Tax percentage, added to the price. */
  tax_rate?: number;
  /** `good`, `service` or `digital`. */
  product_type?: "good" | "service" | "digital";
  /** Three-letter code, like `EUR`. */
  currency?: string;
  /** How often a subscription is charged. Defaults to `month`. */
  interval?: "day" | "week" | "month" | "year";
  /** Charge every this many intervals. `3` with `month` is every quarter. */
  interval_count?: number;
  /** Free days before the first charge. */
  trial_days?: number;
  /** Let the customer choose how many. */
  adjustable_quantity?: boolean;
  /** Whether it can be paid right now. */
  active?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface SubscriptionsListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Only in this status. */
  status?: "trialing" | "active" | "past_due" | "canceled" | "incomplete" | "incomplete_expired" | "unpaid" | "paused";
  /** Only from this customer. */
  customer?: string;
  /** Only created from this link. */
  payment_link?: string;
}

export interface SubscriptionsCancelParams {
  /** `true` ends it right now. Otherwise it ends when the paid period does. */
  immediately?: boolean | null;
}

export interface SuppliersCreateParams {
  /** Name of the supplier. */
  name: string;
  /** Tax ID. It cannot repeat among your suppliers. */
  tax_id?: string | null;
  /** Two-letter country code. Defaults to the country of your company. */
  country?: string;
  /** Email address. */
  email?: string | null;
  /** Phone number. */
  phone?: string | null;
  /** Person you deal with. */
  contact_name?: string | null;
  /** Website. */
  website?: string | null;
  /** Bank account to pay them. You can write it but never read it back: only the last four digits are returned. */
  iban?: string | null;
  /** Usual category of their expenses. */
  category?: "purchases" | "software" | "marketing" | "travel" | "meals" | "transport" | "office" | "rent" | "utilities" | "professional_services" | "training" | "supplies" | "equipment" | "fees" | "insurance" | "taxes" | "other" | null;
  /** Internal notes. */
  notes?: string | null;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface SuppliersListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Exact email, in upper or lower case. */
  email?: string;
  /** Exact tax ID. */
  tax_id?: string;
  /** `true` returns only the archived ones. Without it, archived objects are left out. */
  archived?: boolean;
  /** The one with your ID. */
  external_id?: string;
}

export interface SuppliersUpdateParams {
  /** Name of the supplier. */
  name?: string;
  /** Tax ID. It cannot repeat among your suppliers. */
  tax_id?: string | null;
  /** Two-letter country code. Defaults to the country of your company. */
  country?: string;
  /** Email address. */
  email?: string | null;
  /** Phone number. */
  phone?: string | null;
  /** Person you deal with. */
  contact_name?: string | null;
  /** Website. */
  website?: string | null;
  /** Bank account to pay them. You can write it but never read it back: only the last four digits are returned. */
  iban?: string | null;
  /** Usual category of their expenses. */
  category?: "purchases" | "software" | "marketing" | "travel" | "meals" | "transport" | "office" | "rent" | "utilities" | "professional_services" | "training" | "supplies" | "equipment" | "fees" | "insurance" | "taxes" | "other" | null;
  /** Internal notes. */
  notes?: string | null;
  /** Archived objects no longer show up in lists or in the app. Send `false` to bring it back. */
  archived?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface ExpensesCreateParams {
  /** Who you bought it from. */
  supplier?: string | null;
  /** `invoice`, `ticket`, `receipt` or `other`. Defaults to `invoice`. */
  type?: "invoice" | "ticket" | "receipt" | "other";
  /** Number on the document. */
  number?: string | null;
  /** Date on the document. Defaults to today. */
  date?: string;
  /** When you have to pay it. */
  due_date?: string | null;
  /** What it was for. */
  description?: string | null;
  /** Kind of expense. */
  category?: "purchases" | "software" | "marketing" | "travel" | "meals" | "transport" | "office" | "rent" | "utilities" | "professional_services" | "training" | "supplies" | "equipment" | "fees" | "insurance" | "taxes" | "other" | null;
  /** Three-letter code, like `EUR`. */
  currency?: string;
  /** One entry per tax rate. Send this or `total`. */
  taxes?: Array<{
    /** Tax percentage. */
    rate: number;
    /** Amount without tax. */
    base: number;
    /** Tax amount. Worked out from the rate if you leave it out. */
    tax?: number;
  }> | null;
  /** Total with tax. If you only send this, the expense is saved without any tax. */
  total?: number | null;
  /** Personal income tax you withhold from the supplier, in percent. */
  withholding_rate?: number;
  /** Whether its tax can be deducted. Defaults to `true`. */
  deductible?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface ExpensesListParams {
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
  /** Only in this status. */
  status?: "processing" | "needs_review" | "pending_approval" | "approved" | "paid" | "rejected";
  /** Only from this supplier. */
  supplier?: string;
  /** Only of this category. */
  category?: "purchases" | "software" | "marketing" | "travel" | "meals" | "transport" | "office" | "rent" | "utilities" | "professional_services" | "training" | "supplies" | "equipment" | "fees" | "insurance" | "taxes" | "other";
  /** Dated on this day or later. */
  date_from?: string;
  /** Dated on this day or earlier. */
  date_to?: string;
  /** The one with your ID. */
  external_id?: string;
}

export interface ExpensesUpdateParams {
  /** Who you bought it from. */
  supplier?: string | null;
  /** `invoice`, `ticket`, `receipt` or `other`. Defaults to `invoice`. */
  type?: "invoice" | "ticket" | "receipt" | "other";
  /** Number on the document. */
  number?: string | null;
  /** Date on the document. Defaults to today. */
  date?: string;
  /** When you have to pay it. */
  due_date?: string | null;
  /** What it was for. */
  description?: string | null;
  /** Kind of expense. */
  category?: "purchases" | "software" | "marketing" | "travel" | "meals" | "transport" | "office" | "rent" | "utilities" | "professional_services" | "training" | "supplies" | "equipment" | "fees" | "insurance" | "taxes" | "other" | null;
  /** Three-letter code, like `EUR`. */
  currency?: string;
  /** One entry per tax rate. Send this or `total`. */
  taxes?: Array<{
    /** Tax percentage. */
    rate: number;
    /** Amount without tax. */
    base: number;
    /** Tax amount. Worked out from the rate if you leave it out. */
    tax?: number;
  }> | null;
  /** Total with tax. If you only send this, the expense is saved without any tax. */
  total?: number | null;
  /** Personal income tax you withhold from the supplier, in percent. */
  withholding_rate?: number;
  /** Whether its tax can be deducted. Defaults to `true`. */
  deductible?: boolean;
  /** Your own ID for this object. It cannot repeat within your company, so it also protects you from duplicates. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface ExpensesRejectParams {
  /** Why. It stays with the expense. */
  reason?: string | null;
}

export interface ExpensesMarkPaidParams {
  /** Defaults to `bank_transfer`. */
  method?: "bank_transfer" | "card" | "direct_debit" | "cash" | "crypto_wallet" | "other";
  /** When you paid it. Defaults to today. */
  date?: string | null;
  /** Your reference for the payment. */
  reference?: string | null;
}

export interface AccountsCreateParams {
  /** What you call it. It is not on the invoices. */
  name: string;
  /** Its name on the invoices. For a self-employed person, their full name. Defaults to `name`. */
  legal_name?: string;
  /** `company` or `individual`. If you don't send it, it comes from the tax ID. */
  type?: "company" | "individual";
  /** Spanish tax ID: NIF, NIE or CIF. It is checked. */
  tax_id: string;
  /** Its address on the invoices. Needed before the authorization. */
  address?: string | null;
  /** City where it signs the authorization. */
  city?: string | null;
  /** Whoever represents it. */
  email?: string | null;
  /** Your own ID for this customer. It cannot repeat among your accounts. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface AccountsListParams {
  /** Only the one with this ID of yours. */
  external_id?: string;
  /** Send `true` to include the archived ones. */
  archived?: string;
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
}

export interface AccountsUpdateParams {
  /** What you call it. It is not on the invoices. */
  name?: string;
  /** Its name on the invoices. For a self-employed person, their full name. Defaults to `name`. */
  legal_name?: string;
  /** Spanish tax ID: NIF, NIE or CIF. It is checked. */
  tax_id?: string;
  /** Its address on the invoices. Needed before the authorization. */
  address?: string | null;
  /** City where it signs the authorization. */
  city?: string | null;
  /** Whoever represents it. */
  email?: string | null;
  /** Your own ID for this customer. It cannot repeat among your accounts. */
  external_id?: string | null;
  /** Up to 20 keys of your own, with text, numbers or booleans. Sending it replaces the previous one. */
  metadata?: Record<string, string | number | boolean> | null;
}

export interface AccountsAuthorizationLinkParams {
  /** If you send it, we email the link on your behalf. */
  email?: string;
  /** Where they go when they finish. */
  return_url?: string;
  /** Language of the page and the email: `es`, the default, or `en`. */
  language?: "es" | "en";
}

export interface WebhookEndpointsCreateParams {
  /** Where events are sent. It has to be public and start with `https://`. */
  url: string;
  /** Event types to receive. `invoice.*` means all the invoice ones and `*` means everything. */
  events?: string[];
  /** Set it to `false` to pause it. */
  active?: boolean;
}

export interface WebhookEndpointsUpdateParams {
  /** Where events are sent. It has to be public and start with `https://`. */
  url?: string;
  /** Event types to receive. `invoice.*` means all the invoice ones and `*` means everything. */
  events?: string[];
  /** Set it to `false` to pause it. */
  active?: boolean;
}

export interface EventsListParams {
  /** Only this type. */
  type?: string;
  /** How many objects to return, from 1 to 100. Defaults to 20. */
  limit?: number;
  /** ID of the last object of the previous page. */
  starting_after?: string;
}

export interface TestHelpersPaymentLinksPayParams {
  quantity?: number;
  customer?: string;
}

export interface TeamPeopleListParams {
  status?: string;
  team_id?: string;
  email?: string;
}

export interface TeamTimeOffListParams {
  from?: string;
  to?: string;
  person_id?: string;
  status?: string;
}

export interface TeamClockInsListParams {
  from?: string;
  to?: string;
  person_id?: string;
}

export interface TeamPaymentsListParams {
  status?: string;
}

export interface TeamCandidatesListParams {
  job_id?: string;
}
