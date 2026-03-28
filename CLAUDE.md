# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Test Commands

```bash
npm run build          # Compile TypeScript to dist/
npm run lint           # Type-check without emitting (tsc --noEmit)
npm test               # Run all tests once
npm run test:watch     # Run tests in watch mode
npx vitest run tests/client.test.ts  # Run a single test file
```

## Architecture

This is a Brave Search API client that works both as an importable SDK and a CLI tool.

- **`src/types.ts`** — All request/response types for both Web Search and News Search APIs. `BaseSearchParams` holds shared query parameters; `WebSearchParams` and `NewsSearchParams` extend it.
- **`src/client.ts`** — `BraveSearchClient` class with `webSearch()` and `newsSearch()` methods. Uses native `fetch`. API key is resolved from constructor arg or `BRAVE_SEARCH_API_KEY` env var.
- **`src/index.ts`** — Public SDK surface. Re-exports the client class and all types.
- **`src/cli.ts`** — CLI entrypoint using `node:util/parseArgs`. Subcommand pattern: `brave-search web "query"` / `brave-search news "query"`. Outputs JSON to stdout, errors to stderr.

## Key Conventions

- ESM-only (`"type": "module"` in package.json). All local imports use `.js` extensions.
- Module resolution is `Node16` — imports must include file extensions.
- Tests use `vitest` with `globals: true`. API calls are tested by spying on `globalThis.fetch`.
- API docs are stored in `docs/downloaded/` for reference.
