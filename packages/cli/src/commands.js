// Generated from openapi.json by scripts/generate.js. Do not edit.
export const ROUTES = [
  ['customers', 'create', 'POST', '/customers', ''],
  ['customers', 'list', 'GET', '/customers', 'l'],
  ['customers', 'get', 'GET', '/customers/{id}', ''],
  ['customers', 'update', 'PATCH', '/customers/{id}', ''],
  ['products', 'create', 'POST', '/products', ''],
  ['products', 'list', 'GET', '/products', 'l'],
  ['products', 'get', 'GET', '/products/{id}', ''],
  ['products', 'update', 'PATCH', '/products/{id}', ''],
  ['products', 'stock', 'GET', '/products/{id}/stock', ''],
  ['products', 'adjustStock', 'POST', '/products/{id}/stock', ''],
  ['stockMovements', 'list', 'GET', '/stock_movements', 'l'],
  ['stockMovements', 'get', 'GET', '/stock_movements/{id}', ''],
  ['warehouses', 'list', 'GET', '/warehouses', 'l'],
  ['warehouses', 'get', 'GET', '/warehouses/{id}', ''],
  ['invoices', 'create', 'POST', '/invoices', ''],
  ['invoices', 'list', 'GET', '/invoices', 'l'],
  ['invoices', 'get', 'GET', '/invoices/{id}', ''],
  ['invoices', 'update', 'PATCH', '/invoices/{id}', ''],
  ['invoices', 'delete', 'DELETE', '/invoices/{id}', ''],
  ['invoices', 'issue', 'POST', '/invoices/{id}/issue', ''],
  ['invoices', 'send', 'POST', '/invoices/{id}/send', ''],
  ['invoices', 'markPaid', 'POST', '/invoices/{id}/mark_paid', ''],
  ['invoices', 'creditNote', 'POST', '/invoices/{id}/credit_note', ''],
  ['invoices', 'pdf', 'GET', '/invoices/{id}/pdf', 'b'],
  ['payments', 'create', 'POST', '/payments', ''],
  ['payments', 'list', 'GET', '/payments', 'l'],
  ['payments', 'get', 'GET', '/payments/{id}', ''],
  ['paymentLinks', 'create', 'POST', '/payment_links', ''],
  ['paymentLinks', 'list', 'GET', '/payment_links', 'l'],
  ['paymentLinks', 'get', 'GET', '/payment_links/{id}', ''],
  ['paymentLinks', 'update', 'PATCH', '/payment_links/{id}', ''],
  ['subscriptions', 'get', 'GET', '/subscriptions/{id}', ''],
  ['subscriptions', 'list', 'GET', '/subscriptions', 'l'],
  ['subscriptions', 'cancel', 'POST', '/subscriptions/{id}/cancel', ''],
  ['subscriptions', 'resume', 'POST', '/subscriptions/{id}/resume', ''],
  ['suppliers', 'create', 'POST', '/suppliers', ''],
  ['suppliers', 'list', 'GET', '/suppliers', 'l'],
  ['suppliers', 'get', 'GET', '/suppliers/{id}', ''],
  ['suppliers', 'update', 'PATCH', '/suppliers/{id}', ''],
  ['expenses', 'create', 'POST', '/expenses', 'u'],
  ['expenses', 'list', 'GET', '/expenses', 'l'],
  ['expenses', 'get', 'GET', '/expenses/{id}', ''],
  ['expenses', 'update', 'PATCH', '/expenses/{id}', ''],
  ['expenses', 'delete', 'DELETE', '/expenses/{id}', ''],
  ['expenses', 'approve', 'POST', '/expenses/{id}/approve', ''],
  ['expenses', 'reject', 'POST', '/expenses/{id}/reject', ''],
  ['expenses', 'markPaid', 'POST', '/expenses/{id}/mark_paid', ''],
  ['expenses', 'file', 'GET', '/expenses/{id}/file', 'b'],
  ['account', 'get', 'GET', '/account', ''],
  ['accounts', 'create', 'POST', '/accounts', ''],
  ['accounts', 'list', 'GET', '/accounts', 'l'],
  ['accounts', 'get', 'GET', '/accounts/{id}', ''],
  ['accounts', 'update', 'PATCH', '/accounts/{id}', ''],
  ['accounts', 'delete', 'DELETE', '/accounts/{id}', ''],
  ['accounts', 'authorizationLink', 'POST', '/accounts/{id}/authorization_link', ''],
  ['webhookEndpoints', 'create', 'POST', '/webhook_endpoints', ''],
  ['webhookEndpoints', 'list', 'GET', '/webhook_endpoints', 'l'],
  ['webhookEndpoints', 'get', 'GET', '/webhook_endpoints/{id}', ''],
  ['webhookEndpoints', 'update', 'PATCH', '/webhook_endpoints/{id}', ''],
  ['webhookEndpoints', 'delete', 'DELETE', '/webhook_endpoints/{id}', ''],
  ['webhookEndpoints', 'test', 'POST', '/webhook_endpoints/{id}/test', ''],
  ['events', 'list', 'GET', '/events', 'l'],
  ['events', 'get', 'GET', '/events/{id}', ''],
  ['testHelpers.paymentLinks', 'pay', 'POST', '/test_helpers/payment_links/{id}/pay', ''],
  ['testHelpers', 'reset', 'POST', '/test_helpers/reset', ''],
  ['team.people', 'list', 'GET', '/team/people', 'l'],
  ['team.people', 'create', 'POST', '/team/people', ''],
  ['team.people', 'get', 'GET', '/team/people/{id}', ''],
  ['team.people', 'update', 'PATCH', '/team/people/{id}', ''],
  ['team.people', 'delete', 'DELETE', '/team/people/{id}', ''],
  ['team.people', 'offboard', 'POST', '/team/people/{id}/offboard', ''],
  ['team.people', 'reactivate', 'POST', '/team/people/{id}/reactivate', ''],
  ['team.people', 'invite', 'POST', '/team/people/{id}/invite', ''],
  ['team.people', 'activate', 'POST', '/team/people/{id}/activate', ''],
  ['team.teams', 'list', 'GET', '/team/teams', 'l'],
  ['team.teams', 'create', 'POST', '/team/teams', ''],
  ['team.teams', 'update', 'PATCH', '/team/teams/{id}', ''],
  ['team.teams', 'delete', 'DELETE', '/team/teams/{id}', ''],
  ['team.timeOff', 'list', 'GET', '/team/time-off', 'l'],
  ['team.timeOff', 'create', 'POST', '/team/time-off', ''],
  ['team.timeOff', 'balances', 'GET', '/team/time-off/balances', ''],
  ['team.timeOff', 'approve', 'POST', '/team/time-off/{id}/approve', ''],
  ['team.holidays', 'list', 'GET', '/team/holidays', 'l'],
  ['team.clockIns', 'list', 'GET', '/team/clock-ins', 'l'],
  ['team.clockIns', 'create', 'POST', '/team/clock-ins', ''],
  ['team.shifts', 'list', 'GET', '/team/shifts', 'l'],
  ['team.shifts', 'create', 'POST', '/team/shifts', ''],
  ['team.shifts', 'delete', 'DELETE', '/team/shifts', ''],
  ['team.shifts', 'publish', 'POST', '/team/shifts/publish', ''],
  ['team.shifts', 'copy', 'POST', '/team/shifts/copy', ''],
  ['team.payments', 'list', 'GET', '/team/payments', 'l'],
  ['team.payments', 'create', 'POST', '/team/payments', ''],
  ['team.payments', 'approve', 'POST', '/team/payments/{id}/approve', ''],
  ['team.payroll', 'get', 'GET', '/team/payroll/{month}', ''],
  ['team.payroll', 'close', 'POST', '/team/payroll/{month}/close', ''],
  ['team.jobs', 'list', 'GET', '/team/jobs', 'l'],
  ['team.jobs', 'create', 'POST', '/team/jobs', ''],
  ['team.candidates', 'list', 'GET', '/team/candidates', 'l'],
  ['team.candidates', 'create', 'POST', '/team/candidates', ''],
  ['team.candidates', 'move', 'POST', '/team/candidates/{id}/move', ''],
  ['team.candidates', 'hire', 'POST', '/team/candidates/{id}/hire', ''],
  ['team.contracts', 'list', 'GET', '/team/contracts', 'l'],
  ['team.documents', 'list', 'GET', '/team/documents', 'l'],
  ['team.tasks', 'list', 'GET', '/team/tasks', 'l'],
  ['team.performance', 'get', 'GET', '/team/performance', ''],
  ['team.surveys', 'get', 'GET', '/team/surveys', ''],
  ['team.trainings', 'get', 'GET', '/team/trainings', ''],
  ['team.reports', 'get', 'GET', '/team/reports', ''],
  ['team.metrics', 'get', 'GET', '/team/metrics', ''],
  ['team.timeOff', 'decline', 'POST', '/team/time-off/{id}/decline', ''],
  ['team.timeOff', 'cancel', 'POST', '/team/time-off/{id}/cancel', ''],
  ['team.payments', 'decline', 'POST', '/team/payments/{id}/decline', ''],
  ['team.payments', 'markPaid', 'POST', '/team/payments/{id}/mark-paid', ''],
  ['team.jobs', 'update', 'PATCH', '/team/jobs/{id}', ''],
  ['round', 'get', 'GET', '/round', ''],
  ['investments', 'list', 'GET', '/investments', 'l'],
  ['investments', 'get', 'GET', '/investments/{id}', ''],
  ['milestones', 'list', 'GET', '/milestones', 'l'],
  ['rewards', 'list', 'GET', '/rewards', 'l'],
  ['checkout.sessions', 'create', 'POST', '/checkout/sessions', ''],
  ['checkout.sessions', 'get', 'GET', '/checkout/sessions/{id}', ''],
  ['checkout.sessions', 'expire', 'POST', '/checkout/sessions/{id}/expire', ''],
];
export const FIELDS = {
 "customers.create": {
  "d": "Create a customer",
  "body": {
   "name": {
    "t": "string",
    "req": true,
    "d": "Name of the company or person."
   },
   "type": {
    "t": "string",
    "of": [
     "company",
     "individual"
    ],
    "d": "Whether it is a company or a private individual."
   },
   "email": {
    "t": "string",
    "d": "Where invoices are sent."
   },
   "phone": {
    "t": "string",
    "d": "Phone number."
   },
   "tax_id": {
    "t": "string",
    "d": "Spanish tax IDs are checked by their control letter."
   },
   "country": {
    "t": "string",
    "d": "Two-letter country code."
   },
   "address": {
    "t": "string",
    "d": "Full address, on one line."
   },
   "currency": {
    "t": "string",
    "d": "Currency of their invoices when you don't send one."
   },
   "notes": {
    "t": "string",
    "d": "Internal notes."
   },
   "tags": {
    "t": "array",
    "d": "Labels to group customers."
   },
   "marketing_consent": {
    "t": "boolean",
    "d": "Whether they agreed to receive marketing messages."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "customers.list": {
  "d": "List customers",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "email": {
    "t": "string",
    "d": "Exact email, in upper or lower case."
   },
   "tax_id": {
    "t": "string",
    "d": "Exact tax ID."
   },
   "type": {
    "t": "string",
    "of": [
     "company",
     "individual"
    ],
    "d": "Only of this type."
   },
   "archived": {
    "t": "boolean",
    "d": "true returns only the archived ones."
   },
   "external_id": {
    "t": "string",
    "d": "The one with your ID."
   }
  }
 },
 "customers.get": {
  "d": "Get a customer"
 },
 "customers.update": {
  "d": "Change a customer",
  "body": {
   "name": {
    "t": "string",
    "d": "Name of the company or person."
   },
   "type": {
    "t": "string",
    "of": [
     "company",
     "individual"
    ],
    "d": "Whether it is a company or a private individual."
   },
   "email": {
    "t": "string",
    "d": "Where invoices are sent."
   },
   "phone": {
    "t": "string",
    "d": "Phone number."
   },
   "tax_id": {
    "t": "string",
    "d": "Spanish tax IDs are checked by their control letter."
   },
   "country": {
    "t": "string",
    "d": "Two-letter country code."
   },
   "address": {
    "t": "string",
    "d": "Full address, on one line."
   },
   "currency": {
    "t": "string",
    "d": "Currency of their invoices when you don't send one."
   },
   "notes": {
    "t": "string",
    "d": "Internal notes."
   },
   "tags": {
    "t": "array",
    "d": "Labels to group customers."
   },
   "marketing_consent": {
    "t": "boolean",
    "d": "Whether they agreed to receive marketing messages."
   },
   "archived": {
    "t": "boolean",
    "d": "Archived objects no longer show up in lists or in the app."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "products.create": {
  "d": "Create a product",
  "body": {
   "name": {
    "t": "string",
    "req": true,
    "d": "Name, as it will appear on invoices."
   },
   "description": {
    "t": "string",
    "d": "Longer text about the product."
   },
   "type": {
    "t": "string",
    "of": [
     "good",
     "service",
     "digital"
    ],
    "d": "good, service or digital."
   },
   "price": {
    "t": "number",
    "d": "Price without tax."
   },
   "tax_rate": {
    "t": "number",
    "d": "Tax percentage."
   },
   "sku": {
    "t": "string",
    "d": "Your reference."
   },
   "barcode": {
    "t": "string",
    "d": "EAN, UPC or any other code."
   },
   "category": {
    "t": "string",
    "d": "Free text to group products."
   },
   "unit": {
    "t": "string",
    "of": [
     "unit",
     "kg",
     "g",
     "l",
     "ml",
     "hour",
     "box",
     "pack"
    ],
    "d": "Unit you sell it in."
   },
   "cost": {
    "t": "number",
    "d": "What it costs you, without tax."
   },
   "url": {
    "t": "string",
    "d": "Page of the product."
   },
   "sellable": {
    "t": "boolean",
    "d": "false for things you buy but don't sell, like ingredients."
   },
   "track_stock": {
    "t": "boolean",
    "d": "Turn it on to keep stock of this product."
   },
   "stock": {
    "t": "number",
    "d": "Units you have now."
   },
   "stock_minimum": {
    "t": "number",
    "d": "Krows warns you when stock drops below this number."
   },
   "supplier": {
    "t": "string",
    "d": "The supplier you buy it from."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "products.list": {
  "d": "List products",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "sku": {
    "t": "string",
    "d": "Exact reference."
   },
   "barcode": {
    "t": "string",
    "d": "Exact barcode."
   },
   "type": {
    "t": "string",
    "of": [
     "good",
     "service",
     "digital"
    ],
    "d": "Only of this type."
   },
   "supplier": {
    "t": "string",
    "d": "Only from this supplier."
   },
   "archived": {
    "t": "boolean",
    "d": "true returns only the archived ones."
   },
   "external_id": {
    "t": "string",
    "d": "The one with your ID."
   }
  }
 },
 "products.get": {
  "d": "Get a product"
 },
 "products.update": {
  "d": "Change a product",
  "body": {
   "name": {
    "t": "string",
    "d": "Name, as it will appear on invoices."
   },
   "description": {
    "t": "string",
    "d": "Longer text about the product."
   },
   "type": {
    "t": "string",
    "of": [
     "good",
     "service",
     "digital"
    ],
    "d": "good, service or digital."
   },
   "price": {
    "t": "number",
    "d": "Price without tax."
   },
   "tax_rate": {
    "t": "number",
    "d": "Tax percentage."
   },
   "sku": {
    "t": "string",
    "d": "Your reference."
   },
   "barcode": {
    "t": "string",
    "d": "EAN, UPC or any other code."
   },
   "category": {
    "t": "string",
    "d": "Free text to group products."
   },
   "unit": {
    "t": "string",
    "of": [
     "unit",
     "kg",
     "g",
     "l",
     "ml",
     "hour",
     "box",
     "pack"
    ],
    "d": "Unit you sell it in."
   },
   "cost": {
    "t": "number",
    "d": "What it costs you, without tax."
   },
   "url": {
    "t": "string",
    "d": "Page of the product."
   },
   "sellable": {
    "t": "boolean",
    "d": "false for things you buy but don't sell, like ingredients."
   },
   "track_stock": {
    "t": "boolean",
    "d": "Turn it on to keep stock of this product."
   },
   "stock_minimum": {
    "t": "number",
    "d": "Krows warns you when stock drops below this number."
   },
   "supplier": {
    "t": "string",
    "d": "The supplier you buy it from."
   },
   "archived": {
    "t": "boolean",
    "d": "Archived objects no longer show up in lists or in the app."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "products.stock": {
  "d": "Get the stock"
 },
 "products.adjustStock": {
  "d": "Change the stock",
  "body": {
   "action": {
    "t": "string",
    "of": [
     "set",
     "adjust",
     "waste"
    ],
    "req": true,
    "d": "set when you have counted, adjust to add or take away, waste for units you lost."
   },
   "quantity": {
    "t": "number",
    "req": true,
    "d": "The units counted, or the difference."
   },
   "warehouse": {
    "t": "string",
    "d": "Which warehouse."
   },
   "note": {
    "t": "string",
    "d": "Why, for your history."
   }
  }
 },
 "stockMovements.list": {
  "d": "List movements",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "product": {
    "t": "string",
    "d": "Only of this product."
   },
   "type": {
    "t": "string",
    "of": [
     "sale",
     "purchase",
     "adjustment",
     "waste",
     "return",
     "recipe",
     "count",
     "production",
     "consumption",
     "assembly",
     "transfer",
     "expired"
    ],
    "d": "Only of this type."
   }
  }
 },
 "stockMovements.get": {
  "d": "Get a movement"
 },
 "warehouses.list": {
  "d": "List warehouses",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "archived": {
    "t": "boolean",
    "d": "true returns only the archived ones."
   }
  }
 },
 "warehouses.get": {
  "d": "Get a warehouse"
 },
 "invoices.create": {
  "d": "Create an invoice",
  "body": {
   "customer": {
    "t": "string",
    "d": "Who the invoice is for."
   },
   "type": {
    "t": "string",
    "of": [
     "standard",
     "simplified"
    ],
    "d": "standard needs a customer."
   },
   "lines": {
    "t": "array",
    "req": true,
    "d": "What you are charging for, up to 100 lines.",
    "in": {
     "product": {
      "t": "string",
      "d": "Fills in the name, price, tax and type from your catalogue, and moves the stock when the invoice is issued."
     },
     "description": {
      "t": "string",
      "d": "Text of the line."
     },
     "quantity": {
      "t": "number",
      "d": "Defaults to 1."
     },
     "unit_price": {
      "t": "number",
      "d": "Price of one unit, without tax."
     },
     "discount_percent": {
      "t": "number",
      "d": "Discount on this line, in percent."
     },
     "tax_rate": {
      "t": "number",
      "d": "Tax percentage."
     },
     "type": {
      "t": "string",
      "of": [
       "good",
       "service",
       "digital"
      ],
      "d": "good, service or digital."
     }
    }
   },
   "currency": {
    "t": "string",
    "d": "Three-letter code, like EUR."
   },
   "due_date": {
    "t": "string",
    "d": "When it should be paid."
   },
   "withholding_rate": {
    "t": "number",
    "d": "Personal income tax withheld by the customer, in percent."
   },
   "notes": {
    "t": "string",
    "d": "Text shown on the invoice."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   },
   "issue": {
    "t": "boolean",
    "d": "true issues the invoice in the same request."
   },
   "send": {
    "t": "boolean",
    "d": "true also emails it to the customer."
   }
  }
 },
 "invoices.list": {
  "d": "List invoices",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "status": {
    "t": "string",
    "of": [
     "draft",
     "open",
     "paid",
     "void"
    ],
    "d": "Only in this status."
   },
   "type": {
    "t": "string",
    "of": [
     "standard",
     "simplified",
     "credit_note"
    ],
    "d": "Only of this type."
   },
   "customer": {
    "t": "string",
    "d": "Only from this customer."
   },
   "number": {
    "t": "string",
    "d": "Exact invoice number."
   },
   "issued_from": {
    "t": "string",
    "d": "Issued on this date or later."
   },
   "issued_to": {
    "t": "string",
    "d": "Issued on this date or earlier."
   },
   "due_to": {
    "t": "string",
    "d": "Due on this date or earlier."
   },
   "external_id": {
    "t": "string",
    "d": "The one with your ID."
   }
  }
 },
 "invoices.get": {
  "d": "Get an invoice"
 },
 "invoices.update": {
  "d": "Change a draft",
  "body": {
   "customer": {
    "t": "string",
    "d": "Who the invoice is for."
   },
   "type": {
    "t": "string",
    "of": [
     "standard",
     "simplified"
    ],
    "d": "standard needs a customer."
   },
   "lines": {
    "t": "array",
    "d": "What you are charging for, up to 100 lines.",
    "in": {
     "product": {
      "t": "string",
      "d": "Fills in the name, price, tax and type from your catalogue, and moves the stock when the invoice is issued."
     },
     "description": {
      "t": "string",
      "d": "Text of the line."
     },
     "quantity": {
      "t": "number",
      "d": "Defaults to 1."
     },
     "unit_price": {
      "t": "number",
      "d": "Price of one unit, without tax."
     },
     "discount_percent": {
      "t": "number",
      "d": "Discount on this line, in percent."
     },
     "tax_rate": {
      "t": "number",
      "d": "Tax percentage."
     },
     "type": {
      "t": "string",
      "of": [
       "good",
       "service",
       "digital"
      ],
      "d": "good, service or digital."
     }
    }
   },
   "currency": {
    "t": "string",
    "d": "Three-letter code, like EUR."
   },
   "due_date": {
    "t": "string",
    "d": "When it should be paid."
   },
   "withholding_rate": {
    "t": "number",
    "d": "Personal income tax withheld by the customer, in percent."
   },
   "notes": {
    "t": "string",
    "d": "Text shown on the invoice."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "invoices.delete": {
  "d": "Delete a draft"
 },
 "invoices.issue": {
  "d": "Issue a draft",
  "body": {
   "ignore_customer_block": {
    "t": "boolean",
    "d": "Issue it even if this customer is blocked for not paying earlier invoices."
   }
  }
 },
 "invoices.send": {
  "d": "Email an invoice",
  "body": {
   "to": {
    "t": "string",
    "d": "Send it to another address instead of the customer's."
   },
   "message": {
    "t": "string",
    "d": "Text at the top of the email."
   }
  }
 },
 "invoices.markPaid": {
  "d": "Mark as paid",
  "body": {
   "method": {
    "t": "string",
    "of": [
     "bank_transfer",
     "card",
     "bizum",
     "cash",
     "other"
    ],
    "d": "Defaults to bank_transfer."
   },
   "date": {
    "t": "string",
    "d": "When you were paid."
   }
  }
 },
 "invoices.creditNote": {
  "d": "Create a credit note",
  "body": {
   "reason": {
    "t": "string",
    "req": true,
    "d": "Shown on the credit note."
   },
   "lines": {
    "t": "array",
    "d": "What you are giving back, with positive quantities.",
    "in": {
     "product": {
      "t": "string",
      "d": "Fills in the name, price, tax and type from your catalogue, and moves the stock when the invoice is issued."
     },
     "description": {
      "t": "string",
      "d": "Text of the line."
     },
     "quantity": {
      "t": "number",
      "d": "Defaults to 1."
     },
     "unit_price": {
      "t": "number",
      "d": "Price of one unit, without tax."
     },
     "discount_percent": {
      "t": "number",
      "d": "Discount on this line, in percent."
     },
     "tax_rate": {
      "t": "number",
      "d": "Tax percentage."
     },
     "type": {
      "t": "string",
      "of": [
       "good",
       "service",
       "digital"
      ],
      "d": "good, service or digital."
     }
    }
   },
   "restock": {
    "t": "boolean",
    "d": "false when the customer keeps the goods, so the stock doesn't change."
   }
  }
 },
 "invoices.pdf": {
  "d": "Download the PDF"
 },
 "payments.create": {
  "d": "Record a payment",
  "body": {
   "amount": {
    "t": "number",
    "req": true,
    "d": "What you were paid, tax included."
   },
   "method": {
    "t": "string",
    "of": [
     "bank_transfer",
     "card",
     "bizum",
     "cash",
     "other"
    ],
    "req": true,
    "d": "How it was paid."
   },
   "description": {
    "t": "string",
    "d": "What it was for."
   },
   "customer": {
    "t": "string",
    "d": "Who paid."
   },
   "product_type": {
    "t": "string",
    "of": [
     "good",
     "service",
     "digital"
    ],
    "d": "good, service or digital."
   },
   "tax_rate": {
    "t": "string",
    "of": [
     "0",
     "4",
     "10",
     "21"
    ],
    "d": "Tax included in the amount."
   },
   "date": {
    "t": "string",
    "d": "When you were paid."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "payments.list": {
  "d": "List payments",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "customer": {
    "t": "string",
    "d": "Only from this customer."
   },
   "method": {
    "t": "string",
    "of": [
     "bank_transfer",
     "card",
     "bizum",
     "cash",
     "direct_debit",
     "pay_later",
     "wallet",
     "open_banking",
     "other",
     "eurc",
     "usdc",
     "crypto_wallet"
    ],
    "d": "Only with this payment method."
   },
   "paid_from": {
    "t": "string",
    "d": "Paid on this date or later."
   },
   "paid_to": {
    "t": "string",
    "d": "Paid on this date or earlier."
   }
  }
 },
 "payments.get": {
  "d": "Get a payment"
 },
 "paymentLinks.create": {
  "d": "Create a link",
  "body": {
   "name": {
    "t": "string",
    "d": "Shown to the customer."
   },
   "unit_price": {
    "t": "number",
    "d": "Price without tax."
   },
   "type": {
    "t": "string",
    "of": [
     "one_time",
     "subscription"
    ],
    "d": "one_time or subscription."
   },
   "product": {
    "t": "string",
    "d": "Fills in the name, price and tax from your catalogue."
   },
   "description": {
    "t": "string",
    "d": "Text under the name on the payment page."
   },
   "tax_rate": {
    "t": "number",
    "d": "Tax percentage, added to the price."
   },
   "product_type": {
    "t": "string",
    "of": [
     "good",
     "service",
     "digital"
    ],
    "d": "good, service or digital."
   },
   "currency": {
    "t": "string",
    "d": "Three-letter code, like EUR."
   },
   "interval": {
    "t": "string",
    "of": [
     "day",
     "week",
     "month",
     "year"
    ],
    "d": "How often a subscription is charged."
   },
   "interval_count": {
    "t": "integer",
    "d": "Charge every this many intervals."
   },
   "trial_days": {
    "t": "integer",
    "d": "Free days before the first charge."
   },
   "adjustable_quantity": {
    "t": "boolean",
    "d": "Let the customer choose how many."
   },
   "single_use": {
    "t": "boolean",
    "d": "Turns itself off after one payment."
   },
   "expires_in_days": {
    "t": "integer",
    "d": "Only with single_use."
   },
   "active": {
    "t": "boolean",
    "d": "Whether it can be paid right now."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "paymentLinks.list": {
  "d": "List links",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "type": {
    "t": "string",
    "of": [
     "one_time",
     "subscription"
    ],
    "d": "Only of this type."
   },
   "active": {
    "t": "boolean",
    "d": "Only active ones, or only inactive ones."
   },
   "product": {
    "t": "string",
    "d": "Only of this product."
   },
   "external_id": {
    "t": "string",
    "d": "The one with your ID."
   }
  }
 },
 "paymentLinks.get": {
  "d": "Get a link"
 },
 "paymentLinks.update": {
  "d": "Change a link",
  "body": {
   "name": {
    "t": "string",
    "d": "Shown to the customer."
   },
   "unit_price": {
    "t": "number",
    "d": "Price without tax."
   },
   "product": {
    "t": "string",
    "d": "Fills in the name, price and tax from your catalogue."
   },
   "description": {
    "t": "string",
    "d": "Text under the name on the payment page."
   },
   "tax_rate": {
    "t": "number",
    "d": "Tax percentage, added to the price."
   },
   "product_type": {
    "t": "string",
    "of": [
     "good",
     "service",
     "digital"
    ],
    "d": "good, service or digital."
   },
   "currency": {
    "t": "string",
    "d": "Three-letter code, like EUR."
   },
   "interval": {
    "t": "string",
    "of": [
     "day",
     "week",
     "month",
     "year"
    ],
    "d": "How often a subscription is charged."
   },
   "interval_count": {
    "t": "integer",
    "d": "Charge every this many intervals."
   },
   "trial_days": {
    "t": "integer",
    "d": "Free days before the first charge."
   },
   "adjustable_quantity": {
    "t": "boolean",
    "d": "Let the customer choose how many."
   },
   "active": {
    "t": "boolean",
    "d": "Whether it can be paid right now."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "subscriptions.get": {
  "d": "Get a subscription"
 },
 "subscriptions.list": {
  "d": "List subscriptions",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "status": {
    "t": "string",
    "of": [
     "trialing",
     "active",
     "past_due",
     "canceled",
     "incomplete",
     "incomplete_expired",
     "unpaid",
     "paused"
    ],
    "d": "Only in this status."
   },
   "customer": {
    "t": "string",
    "d": "Only from this customer."
   },
   "payment_link": {
    "t": "string",
    "d": "Only created from this link."
   }
  }
 },
 "subscriptions.cancel": {
  "d": "Cancel",
  "body": {
   "immediately": {
    "t": "boolean",
    "d": "true ends it right now."
   }
  }
 },
 "subscriptions.resume": {
  "d": "Undo a cancellation"
 },
 "suppliers.create": {
  "d": "Create a supplier",
  "body": {
   "name": {
    "t": "string",
    "req": true,
    "d": "Name of the supplier."
   },
   "tax_id": {
    "t": "string",
    "d": "Tax ID."
   },
   "country": {
    "t": "string",
    "d": "Two-letter country code."
   },
   "email": {
    "t": "string",
    "d": "Email address."
   },
   "phone": {
    "t": "string",
    "d": "Phone number."
   },
   "contact_name": {
    "t": "string",
    "d": "Person you deal with."
   },
   "website": {
    "t": "string",
    "d": "Website."
   },
   "iban": {
    "t": "string",
    "d": "Bank account to pay them."
   },
   "category": {
    "t": "string",
    "of": [
     "purchases",
     "software",
     "marketing",
     "travel",
     "meals",
     "transport",
     "office",
     "rent",
     "utilities",
     "professional_services",
     "training",
     "supplies",
     "equipment",
     "fees",
     "insurance",
     "taxes",
     "other"
    ],
    "d": "Usual category of their expenses."
   },
   "notes": {
    "t": "string",
    "d": "Internal notes."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "suppliers.list": {
  "d": "List suppliers",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "email": {
    "t": "string",
    "d": "Exact email, in upper or lower case."
   },
   "tax_id": {
    "t": "string",
    "d": "Exact tax ID."
   },
   "archived": {
    "t": "boolean",
    "d": "true returns only the archived ones."
   },
   "external_id": {
    "t": "string",
    "d": "The one with your ID."
   }
  }
 },
 "suppliers.get": {
  "d": "Get a supplier"
 },
 "suppliers.update": {
  "d": "Change a supplier",
  "body": {
   "name": {
    "t": "string",
    "d": "Name of the supplier."
   },
   "tax_id": {
    "t": "string",
    "d": "Tax ID."
   },
   "country": {
    "t": "string",
    "d": "Two-letter country code."
   },
   "email": {
    "t": "string",
    "d": "Email address."
   },
   "phone": {
    "t": "string",
    "d": "Phone number."
   },
   "contact_name": {
    "t": "string",
    "d": "Person you deal with."
   },
   "website": {
    "t": "string",
    "d": "Website."
   },
   "iban": {
    "t": "string",
    "d": "Bank account to pay them."
   },
   "category": {
    "t": "string",
    "of": [
     "purchases",
     "software",
     "marketing",
     "travel",
     "meals",
     "transport",
     "office",
     "rent",
     "utilities",
     "professional_services",
     "training",
     "supplies",
     "equipment",
     "fees",
     "insurance",
     "taxes",
     "other"
    ],
    "d": "Usual category of their expenses."
   },
   "notes": {
    "t": "string",
    "d": "Internal notes."
   },
   "archived": {
    "t": "boolean",
    "d": "Archived objects no longer show up in lists or in the app."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "expenses.create": {
  "d": "Create an expense",
  "body": {
   "supplier": {
    "t": "string",
    "d": "Who you bought it from."
   },
   "type": {
    "t": "string",
    "of": [
     "invoice",
     "ticket",
     "receipt",
     "other"
    ],
    "d": "invoice, ticket, receipt or other."
   },
   "number": {
    "t": "string",
    "d": "Number on the document."
   },
   "date": {
    "t": "string",
    "d": "Date on the document."
   },
   "due_date": {
    "t": "string",
    "d": "When you have to pay it."
   },
   "description": {
    "t": "string",
    "d": "What it was for."
   },
   "category": {
    "t": "string",
    "of": [
     "purchases",
     "software",
     "marketing",
     "travel",
     "meals",
     "transport",
     "office",
     "rent",
     "utilities",
     "professional_services",
     "training",
     "supplies",
     "equipment",
     "fees",
     "insurance",
     "taxes",
     "other"
    ],
    "d": "Kind of expense."
   },
   "currency": {
    "t": "string",
    "d": "Three-letter code, like EUR."
   },
   "taxes": {
    "t": "array",
    "d": "One entry per tax rate.",
    "in": {
     "rate": {
      "t": "number",
      "req": true,
      "d": "Tax percentage."
     },
     "base": {
      "t": "number",
      "req": true,
      "d": "Amount without tax."
     },
     "tax": {
      "t": "number",
      "d": "Tax amount."
     }
    }
   },
   "total": {
    "t": "number",
    "d": "Total with tax."
   },
   "withholding_rate": {
    "t": "number",
    "d": "Personal income tax you withhold from the supplier, in percent."
   },
   "deductible": {
    "t": "boolean",
    "d": "Whether its tax can be deducted."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "expenses.list": {
  "d": "List expenses",
  "query": {
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   },
   "status": {
    "t": "string",
    "of": [
     "processing",
     "needs_review",
     "pending_approval",
     "approved",
     "paid",
     "rejected"
    ],
    "d": "Only in this status."
   },
   "supplier": {
    "t": "string",
    "d": "Only from this supplier."
   },
   "category": {
    "t": "string",
    "of": [
     "purchases",
     "software",
     "marketing",
     "travel",
     "meals",
     "transport",
     "office",
     "rent",
     "utilities",
     "professional_services",
     "training",
     "supplies",
     "equipment",
     "fees",
     "insurance",
     "taxes",
     "other"
    ],
    "d": "Only of this category."
   },
   "date_from": {
    "t": "string",
    "d": "Dated on this day or later."
   },
   "date_to": {
    "t": "string",
    "d": "Dated on this day or earlier."
   },
   "external_id": {
    "t": "string",
    "d": "The one with your ID."
   }
  }
 },
 "expenses.get": {
  "d": "Get an expense"
 },
 "expenses.update": {
  "d": "Change an expense",
  "body": {
   "supplier": {
    "t": "string",
    "d": "Who you bought it from."
   },
   "type": {
    "t": "string",
    "of": [
     "invoice",
     "ticket",
     "receipt",
     "other"
    ],
    "d": "invoice, ticket, receipt or other."
   },
   "number": {
    "t": "string",
    "d": "Number on the document."
   },
   "date": {
    "t": "string",
    "d": "Date on the document."
   },
   "due_date": {
    "t": "string",
    "d": "When you have to pay it."
   },
   "description": {
    "t": "string",
    "d": "What it was for."
   },
   "category": {
    "t": "string",
    "of": [
     "purchases",
     "software",
     "marketing",
     "travel",
     "meals",
     "transport",
     "office",
     "rent",
     "utilities",
     "professional_services",
     "training",
     "supplies",
     "equipment",
     "fees",
     "insurance",
     "taxes",
     "other"
    ],
    "d": "Kind of expense."
   },
   "currency": {
    "t": "string",
    "d": "Three-letter code, like EUR."
   },
   "taxes": {
    "t": "array",
    "d": "One entry per tax rate.",
    "in": {
     "rate": {
      "t": "number",
      "req": true,
      "d": "Tax percentage."
     },
     "base": {
      "t": "number",
      "req": true,
      "d": "Amount without tax."
     },
     "tax": {
      "t": "number",
      "d": "Tax amount."
     }
    }
   },
   "total": {
    "t": "number",
    "d": "Total with tax."
   },
   "withholding_rate": {
    "t": "number",
    "d": "Personal income tax you withhold from the supplier, in percent."
   },
   "deductible": {
    "t": "boolean",
    "d": "Whether its tax can be deducted."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this object."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "expenses.delete": {
  "d": "Delete an expense"
 },
 "expenses.approve": {
  "d": "Approve"
 },
 "expenses.reject": {
  "d": "Reject",
  "body": {
   "reason": {
    "t": "string",
    "d": "Why."
   }
  }
 },
 "expenses.markPaid": {
  "d": "Mark as paid",
  "body": {
   "method": {
    "t": "string",
    "of": [
     "bank_transfer",
     "card",
     "direct_debit",
     "cash",
     "crypto_wallet",
     "other"
    ],
    "d": "Defaults to bank_transfer."
   },
   "date": {
    "t": "string",
    "d": "When you paid it."
   },
   "reference": {
    "t": "string",
    "d": "Your reference for the payment."
   }
  }
 },
 "expenses.file": {
  "d": "Download the file"
 },
 "account.get": {
  "d": "Get the account"
 },
 "accounts.create": {
  "d": "Create an account",
  "body": {
   "name": {
    "t": "string",
    "req": true,
    "d": "What you call it."
   },
   "legal_name": {
    "t": "string",
    "d": "Its name on the invoices."
   },
   "type": {
    "t": "string",
    "of": [
     "company",
     "individual"
    ],
    "d": "company or individual."
   },
   "tax_id": {
    "t": "string",
    "req": true,
    "d": "Spanish tax ID: NIF, NIE or CIF."
   },
   "address": {
    "t": "string",
    "d": "Its address on the invoices."
   },
   "city": {
    "t": "string",
    "d": "City where it signs the authorization."
   },
   "email": {
    "t": "string",
    "d": "Whoever represents it."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this customer."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "accounts.list": {
  "d": "List accounts",
  "query": {
   "external_id": {
    "t": "string",
    "d": "Only the one with this ID of yours."
   },
   "archived": {
    "t": "string",
    "d": "Send true to include the archived ones."
   },
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   }
  }
 },
 "accounts.get": {
  "d": "Get an account"
 },
 "accounts.update": {
  "d": "Change an account",
  "body": {
   "name": {
    "t": "string",
    "d": "What you call it."
   },
   "legal_name": {
    "t": "string",
    "d": "Its name on the invoices."
   },
   "tax_id": {
    "t": "string",
    "d": "Spanish tax ID: NIF, NIE or CIF."
   },
   "address": {
    "t": "string",
    "d": "Its address on the invoices."
   },
   "city": {
    "t": "string",
    "d": "City where it signs the authorization."
   },
   "email": {
    "t": "string",
    "d": "Whoever represents it."
   },
   "external_id": {
    "t": "string",
    "d": "Your own ID for this customer."
   },
   "metadata": {
    "t": "object",
    "d": "Up to 20 keys of your own, with text, numbers or booleans."
   }
  }
 },
 "accounts.delete": {
  "d": "Archive an account"
 },
 "accounts.authorizationLink": {
  "d": "Ask for authorization",
  "body": {
   "email": {
    "t": "string",
    "d": "If you send it, we email the link on your behalf."
   },
   "return_url": {
    "t": "string",
    "d": "Where they go when they finish."
   },
   "language": {
    "t": "string",
    "of": [
     "es",
     "en"
    ],
    "d": "Language of the page and the email: es, the default, or en."
   }
  }
 },
 "webhookEndpoints.create": {
  "d": "Create an endpoint",
  "body": {
   "url": {
    "t": "string",
    "req": true,
    "d": "Where events are sent."
   },
   "events": {
    "t": "array",
    "d": "Event types to receive."
   },
   "active": {
    "t": "boolean",
    "d": "Set it to false to pause it."
   }
  }
 },
 "webhookEndpoints.list": {
  "d": "List endpoints"
 },
 "webhookEndpoints.get": {
  "d": "Get an endpoint"
 },
 "webhookEndpoints.update": {
  "d": "Change an endpoint",
  "body": {
   "url": {
    "t": "string",
    "d": "Where events are sent."
   },
   "events": {
    "t": "array",
    "d": "Event types to receive."
   },
   "active": {
    "t": "boolean",
    "d": "Set it to false to pause it."
   }
  }
 },
 "webhookEndpoints.delete": {
  "d": "Delete an endpoint"
 },
 "webhookEndpoints.test": {
  "d": "Send a test event"
 },
 "events.list": {
  "d": "List events",
  "query": {
   "type": {
    "t": "string",
    "d": "Only this type."
   },
   "limit": {
    "t": "integer",
    "d": "How many objects to return, from 1 to 100."
   },
   "starting_after": {
    "t": "string",
    "d": "ID of the last object of the previous page."
   }
  }
 },
 "events.get": {
  "d": "Get an event"
 },
 "testHelpers.paymentLinks.pay": {
  "d": "Pay a link",
  "body": {
   "quantity": {
    "t": "integer"
   },
   "customer": {
    "t": "string"
   }
  }
 },
 "testHelpers.reset": {
  "d": "Start over"
 },
 "team.people.list": {
  "d": "List people",
  "query": {
   "status": {
    "t": "string"
   },
   "team_id": {
    "t": "string"
   },
   "email": {
    "t": "string"
   }
  }
 },
 "team.people.create": {
  "d": "Add someone"
 },
 "team.people.get": {
  "d": "One person, with their time off"
 },
 "team.people.update": {
  "d": "Change their data"
 },
 "team.people.delete": {
  "d": "Delete someone added by mistake"
 },
 "team.people.offboard": {
  "d": "Start offboarding, with end_date and reason"
 },
 "team.people.reactivate": {
  "d": "Undo it"
 },
 "team.people.invite": {
  "d": "Invite them again"
 },
 "team.people.activate": {
  "d": "Finish their onboarding"
 },
 "team.teams.list": {
  "d": "List teams"
 },
 "team.teams.create": {
  "d": "Create a team"
 },
 "team.teams.update": {
  "d": "Change it"
 },
 "team.teams.delete": {
  "d": "Delete it"
 },
 "team.timeOff.list": {
  "d": "List time off",
  "query": {
   "from": {
    "t": "string"
   },
   "to": {
    "t": "string"
   },
   "person_id": {
    "t": "string"
   },
   "status": {
    "t": "string"
   }
  }
 },
 "team.timeOff.create": {
  "d": "Add time off, with person_id, type, from and to"
 },
 "team.timeOff.balances": {
  "d": "Days left for each person"
 },
 "team.timeOff.approve": {
  "d": "Approve it"
 },
 "team.holidays.list": {
  "d": "Public and company holidays"
 },
 "team.clockIns.list": {
  "d": "List clock-ins",
  "query": {
   "from": {
    "t": "string"
   },
   "to": {
    "t": "string"
   },
   "person_id": {
    "t": "string"
   }
  }
 },
 "team.clockIns.create": {
  "d": "Add or correct one"
 },
 "team.shifts.list": {
  "d": "List shifts between from and to"
 },
 "team.shifts.create": {
  "d": "Save several at once, in shifts"
 },
 "team.shifts.delete": {
  "d": "Delete those in ids"
 },
 "team.shifts.publish": {
  "d": "Publish them, and tell people with notify"
 },
 "team.shifts.copy": {
  "d": "Copy a week to another, with to_start"
 },
 "team.payments.list": {
  "d": "Payments to people",
  "query": {
   "status": {
    "t": "string"
   }
  }
 },
 "team.payments.create": {
  "d": "Create one, with person_id, type, description and amount"
 },
 "team.payments.approve": {
  "d": "Approve it"
 },
 "team.payroll.get": {
  "d": "Spanish payslips for a month, like 2027-01"
 },
 "team.payroll.close": {
  "d": "Close the month"
 },
 "team.jobs.list": {
  "d": "List jobs"
 },
 "team.jobs.create": {
  "d": "Create a job"
 },
 "team.candidates.list": {
  "d": "List candidates",
  "query": {
   "job_id": {
    "t": "string"
   }
  }
 },
 "team.candidates.create": {
  "d": "Add a candidate, for example from your careers page"
 },
 "team.candidates.move": {
  "d": "Move to another stage"
 },
 "team.candidates.hire": {
  "d": "Hire, and create the person"
 },
 "team.contracts.list": {
  "d": "Contracts and whether they are signed"
 },
 "team.documents.list": {
  "d": "Company documents and who signed them"
 },
 "team.tasks.list": {
  "d": "Onboarding and offboarding tasks"
 },
 "team.performance.get": {
  "d": "Goals, reviews and meetings"
 },
 "team.surveys.get": {
  "d": "Survey results, always anonymous"
 },
 "team.trainings.get": {
  "d": "Training"
 },
 "team.reports.get": {
  "d": "Absence, turnover and overtime for a year"
 },
 "team.metrics.get": {
  "d": "Team figures with no personal data, for investors"
 },
 "team.timeOff.decline": {
  "d": "Decline it"
 },
 "team.timeOff.cancel": {
  "d": "Cancel it"
 },
 "team.payments.decline": {
  "d": "Decline a payment"
 },
 "team.payments.markPaid": {
  "d": "Mark a payment as paid"
 },
 "team.jobs.update": {
  "d": "Change a job"
 },
 "round.get": {
  "d": "Your round: status, goal, raised, investors, dates and contract"
 },
 "investments.list": {
  "d": "List investments"
 },
 "investments.get": {
  "d": "One investment"
 },
 "milestones.list": {
  "d": "Milestones and where each one is"
 },
 "rewards.list": {
  "d": "Rewards for investors"
 },
 "checkout.sessions.create": {
  "d": "Create a session and send the investor to its url"
 },
 "checkout.sessions.get": {
  "d": "open, complete or expired"
 },
 "checkout.sessions.expire": {
  "d": "Close it so it can no longer be paid"
 }
};
