#!/usr/bin/env node

import { parseArgs } from "node:util";
import { BraveSearchClient } from "./client.js";
import type { WebSearchParams, NewsSearchParams, SafeSearch, Freshness } from "./types.js";

function createClient(): BraveSearchClient {
  try {
    return new BraveSearchClient();
  } catch (err) {
    console.error((err as Error).message);
    process.exit(1);
  }
}

function printUsage(): void {
  console.error(`Usage: brave-search <command> <query> [options]

Commands:
  web   <query>   Search the web
  news  <query>   Search news articles

Options:
  --count <n>          Number of results (web: 1-20, news: 1-50)
  --offset <n>         Page offset (0-9)
  --country <code>     2-char country code (default: ALL)
  --lang <code>        Search language (default: en)
  --freshness <val>    pd, pw, pm, py, or YYYY-MM-DDtoYYYY-MM-DD
  --safesearch <val>   off, moderate, strict
  --extra-snippets     Include extra snippets
  --help               Show this help message

Environment:
  BRAVE_SEARCH_API_KEY   Your Brave Search API key (required)`);
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      count: { type: "string" },
      offset: { type: "string" },
      country: { type: "string" },
      lang: { type: "string" },
      freshness: { type: "string" },
      safesearch: { type: "string" },
      "extra-snippets": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });

  if (values.help || positionals.length < 2) {
    printUsage();
    process.exit(positionals.length < 2 && !values.help ? 1 : 0);
  }

  const [command, ...queryParts] = positionals;
  const query = queryParts.join(" ");

  if (!query) {
    console.error("Error: query is required");
    printUsage();
    process.exit(1);
  }

  const client = createClient();

  const baseParams = {
    q: query,
    ...(values.count !== undefined && { count: parseInt(values.count, 10) }),
    ...(values.offset !== undefined && { offset: parseInt(values.offset, 10) }),
    country: values.country || "ALL",
    ...(values.lang && { search_lang: values.lang }),
    ...(values.freshness && { freshness: values.freshness as Freshness }),
    ...(values.safesearch && { safesearch: values.safesearch as SafeSearch }),
    ...(values["extra-snippets"] && { extra_snippets: true }),
  };

  try {
    switch (command) {
      case "web": {
        const result = await client.webSearch(baseParams as WebSearchParams);
        console.log(JSON.stringify(result, null, 2));
        break;
      }
      case "news": {
        const result = await client.newsSearch(baseParams as NewsSearchParams);
        console.log(JSON.stringify(result, null, 2));
        break;
      }
      default:
        console.error(`Unknown command: ${command}`);
        printUsage();
        process.exit(1);
    }
  } catch (err) {
    console.error((err as Error).message);
    process.exit(1);
  }
}

main();
