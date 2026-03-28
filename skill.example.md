# Brave Search Skill

Use this skill to search the web or news using the Brave Search API.

## Setup

The `brave-search` CLI must be built and available on your PATH. The `BRAVE_SEARCH_API_KEY` environment variable must be set.

## Commands

### Web Search

Search the web for information on any topic.

```bash
brave-search web "<query>" [--count <n>] [--freshness <pd|pw|pm|py>] [--country <code>]
```

Example:
```bash
brave-search web "latest TypeScript features" --count 5 --freshness pm
```

### News Search

Search for recent news articles.

```bash
brave-search news "<query>" [--count <n>] [--freshness <pd|pw|pm|py>] [--country <code>]
```

Example:
```bash
brave-search news "AI regulation" --count 10
```

## Output

Both commands output JSON to stdout. Parse the results to extract titles, URLs, and descriptions.

### Web Search Response

Key fields in the JSON response:
- `web.results[]` — array of web results
  - `title` — page title
  - `url` — page URL
  - `description` — snippet/summary
  - `age` — how old the result is

### News Search Response

Key fields in the JSON response:
- `results[]` — array of news results
  - `title` — article title
  - `url` — article URL
  - `description` — snippet/summary
  - `age` — how old the article is

## Usage Tips

- Use `--freshness pd` (past day), `pw` (past week), `pm` (past month) to filter by recency.
- Use `--count` to limit results and reduce noise.
- Pipe output through `jq` for extraction, e.g.:
  ```bash
  brave-search web "query" | jq '.web.results[] | {title, url, description}'
  ```
- For news, the results array is at the top level:
  ```bash
  brave-search news "query" | jq '.results[] | {title, url, age}'
  ```
