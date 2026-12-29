# cf-agents-playground

Cloudflare Workers playground built with the Cloudflare Agents SDK.

First item (AG1): a small Worker using the Agents SDK, validated by the project's own check. Not deployed to production.

## What is here

- `src/index.ts` — a `Counter` agent on a Durable Object, using the Agents SDK
  `Lifecycle` with the `State` and `WebSockets` capabilities. `routeAgentRequest()`
  serves it at `/agents/counter/:name`.
- `test/counter.spec.ts` — Vitest tests against the Workers runtime
  (starts at zero, POST increments and persists, unknown route 404).
- `wrangler.toml` — Worker config with the `Counter` Durable Object (SQLite).

## Commands

```sh
npm install
npm run check   # tsc --noEmit && vitest run
npm run dev     # wrangler dev (local only)
```

The project's own check is `npm run check`.

## Reference

- Cloudflare Agents docs: https://developers.cloudflare.com/agents/
- Local docs copy: `~/Dev/assistant-output/cloudflare-agents/`
- Owner: @agents (OS3 rabbit team)
