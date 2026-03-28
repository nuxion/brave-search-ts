# Brave News Search API

## Overview

News Search lets you send queries and receive relevant news from a specialized index of articles sourced from trusted outlets worldwide.

## Endpoint

```
GET https://api.search.brave.com/res/v1/news/search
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
| `count` | integer | No | `20` | Results per page (1-50). |
| `offset` | integer | No | `0` | Page offset (0-9). |
| `safesearch` | string | No | `"strict"` | Adult content filter: `off`, `moderate`, `strict`. |
| `freshness` | string | No | `""` | Date filter: `pd`, `pw`, `pm`, `py`, or `YYYY-MM-DDtoYYYY-MM-DD`. |
| `spellcheck` | boolean | No | `true` | Enable spell checking. |
| `extra_snippets` | boolean | No | `false` | Get up to 5 additional excerpts per result. |
| `goggles` | string | No | - | Custom re-ranking goggle URL or inline definition. |
| `operators` | boolean | No | `true` | Whether to apply search operators. |

## Optional Headers

| Header | Type | Description |
|--------|------|-------------|
| `api-version` | string | API version in `YYYY-MM-DD` format. |
| `cache-control` | string | Set to `no-cache` to prevent caching. |

## Response (200)

```json
{
  "type": "news",
  "query": {
    "original": "machine learning",
    "altered": "...",
    "spellcheck_off": true,
    "more_results_available": true
  },
  "results": [
    {
      "title": "...",
      "url": "...",
      "description": "...",
      "age": "2 hours ago",
      "page_age": "2024-01-15T10:30:00",
      "meta_url": { ... },
      "thumbnail": { ... },
      "extra_snippets": ["..."]
    }
  ]
}
```

## Error Responses

- **404** Not Found
- **422** Unprocessable Entity
- **429** Too Many Requests

## Example

```bash
curl "https://api.search.brave.com/res/v1/news/search?q=machine+learning" \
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

- `count`: max 50 results per page
- `offset`: 0-based page offset (max 9)

## Search Operators

Included in the `q` parameter:
- Exact phrase: `"climate change"`
- Exclude: `technology -cryptocurrency`
- Site-specific: `site:reuters.com elections`
