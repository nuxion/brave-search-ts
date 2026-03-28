You are a skilled TypeScript developer. Your task is to create a CLI tool that can be used by any AI agent to search information on the web.

The platform is Brave Search. Build the tool so it can be used both as an SDK (importable library) and as a CLI tool.

The tool should have the following primitives:

1. **Web Search** — Download the documentation from: https://api-dashboard.search.brave.com/documentation/services/web-search and save it to `docs/downloaded/web-search.md`
2. **News Search** — Download the documentation from: https://api-dashboard.search.brave.com/documentation/services/news-search and save it to `docs/downloaded/news-search.md`

Use the `browser-tool` skill to fetch the documentation pages.

## Implementation Guidelines

- Expose each primitive as an async function in the SDK (e.g., `webSearch()`, `newsSearch()`).
- The CLI should wrap the SDK functions using a subcommand pattern (e.g., `brave-search web "query"`, `brave-search news "query"`).
- Read the Brave API key from the `BRAVE_SEARCH_API_KEY` environment variable.
- Return typed results from the SDK; output JSON to stdout from the CLI.
- Include error handling for missing API keys and failed HTTP requests.
- Ensure there is a Makefile
- Update the README file with instructions about how to use the library and the CLI tool 
- Create a skill.example.md to be used with Claude
