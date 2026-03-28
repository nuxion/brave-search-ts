# Brave Web Search API

## Overview

Web Search provides access to a comprehensive index of web pages, enabling retrieval of relevant results from across the internet.

## Endpoint

```
GET https://api.search.brave.com/res/v1/web/search
```

## Authorization

Header: `X-Subscription-Token: <YOUR_API_KEY>`

## Query Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `q` | string | Yes | - | Search query. Max 400 chars, 50 words. |
| `country` | string | No | `"US"` | 2-char country code for result origin. |
| `search_lang` | string | No | `"en"` | 2+ char language code for results. |
| `ui_lang` | string | No | `"en-US"` | UI language for response metadata. |
| `count` | integer | No | `20` | Results per page (1-20). |
| `offset` | integer | No | `0` | Page offset (0-9). |
| `safesearch` | string | No | `"moderate"` | Adult content filter: `off`, `moderate`, `strict`. |
| `freshness` | string | No | `""` | Date filter: `pd`, `pw`, `pm`, `py`, or `YYYY-MM-DDtoYYYY-MM-DD`. |
| `text_decorations` | boolean | No | `true` | Include decoration markers in snippets. |
| `spellcheck` | boolean | No | `true` | Enable spell checking. |
| `result_filter` | string | No | - | Comma-delimited result types: `discussions`, `faq`, `infobox`, `news`, `query`, `summarizer`, `videos`, `web`, `locations`. |
| `goggles` | string | No | - | Custom re-ranking goggle URL or inline definition. |
| `extra_snippets` | boolean | No | `false` | Get up to 5 additional excerpts per result. |
| `units` | string | No | - | `metric` or `imperial`. |
| `summary` | boolean | No | `false` | Enable summary key generation. |
| `enable_rich_callback` | boolean | No | `false` | Enable rich real-time results callback. |
| `operators` | boolean | No | `true` | Whether to apply search operators. |

## Optional Headers

| Header | Type | Description |
|--------|------|-------------|
| `x-loc-lat` | number | Client latitude (-90 to 90). |
| `x-loc-long` | number | Client longitude (-180 to 180). |
| `x-loc-timezone` | string | IANA timezone (e.g., `America/San_Francisco`). |
| `x-loc-city` | string | Client city name. |
| `x-loc-state` | string | Client state/region code. |
| `x-loc-state-name` | string | Client state/region name. |
| `x-loc-country` | string | 2-char country code. |
| `x-loc-postal-code` | string | Client postal code. |
| `api-version` | string | API version in `YYYY-MM-DD` format. |
| `cache-control` | string | Set to `no-cache` to prevent caching. |

## Response (200)

```json
{
  "type": "search",
  "query": {
    "original": "brave search",
    "more_results_available": true
  },
  "web": {
    "results": [
      {
        "title": "...",
        "url": "...",
        "description": "...",
        "extra_snippets": ["..."]
      }
    ]
  },
  "discussions": { ... },
  "faq": { ... },
  "infobox": { ... },
  "locations": { ... },
  "mixed": { ... },
  "news": { ... },
  "videos": { ... },
  "summarizer": { ... },
  "rich": { ... }
}
```

## Error Responses

- **404** Not Found
- **422** Unprocessable Entity
- **429** Too Many Requests

## Example

```bash
curl "https://api.search.brave.com/res/v1/web/search?q=brave+search" \
  -H "Accept: application/json" \
  -H "Accept-Encoding: gzip" \
  -H "X-Subscription-Token: <YOUR_API_KEY>"
```

## Freshness Filtering

- `pd` — Last 24 hours
- `pw` — Last 7 days
- `pm` — Last 31 days
- `py` — Last year
- `YYYY-MM-DDtoYYYY-MM-DD` — Custom date range

## Pagination

- `count`: max 20 results per page
- `offset`: 0-based page offset (max 9)
- Check `query.more_results_available` before requesting next page.

## Search Operators

Included in the `q` parameter:
- Exact phrase: `"climate change"`
- Exclude: `javascript -jquery`
- Site-specific: `site:github.com rust`
- File type: `filetype:pdf machine learning`
