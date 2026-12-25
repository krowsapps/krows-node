# Krows for JavaScript

| Package | What it is |
|---|---|
| [`@krows/sdk`](packages/sdk) | The library for JavaScript and TypeScript |
| [`@krows/cli`](packages/cli) | The `krows` command for your terminal |

```bash
npm install @krows/sdk
npx @krows/cli login
```

Each folder has its own guide, and the docs are at [developers.krows.app](https://developers.krows.app).

## Working on it

`openapi.json` is the API. `npm install` links the two packages, `npm run generate` turns `openapi.json` into the functions, the types and the help of the command line, and `npm test` checks them against a fake server.

Found something wrong? Open an issue, or write to hello@krows.app if it is about your account. Security problems go to hello@krows.app, never to an issue.
