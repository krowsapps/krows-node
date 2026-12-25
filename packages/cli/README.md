# @krows/cli

Your company in [Krows](https://krows.app) from the terminal, and its webhooks on your own computer.

```bash
npx @krows/cli login
npx @krows/cli invoices list --status open
npx @krows/cli expenses upload receipts/*.pdf
```

Install it once with `npm install -g @krows/cli` and from then on it is just `krows`. It also gives you a webhook on your own computer:

```bash
krows listen --forward-to localhost:3000/webhooks
krows trigger invoice.paid
```

It uses your test key unless you add `--live`, and then it asks before anything you can't undo. Everything it does is in [the docs](https://developers.krows.app/cli/).

Create a key in [Developers](https://app.krows.app/?devs=api). Test keys, which start with `sk_test_`, work on sample data that only you see.

Found something wrong? Open an issue, or write to hello@krows.app if it is about your account. Security problems go to hello@krows.app, never to an issue.
