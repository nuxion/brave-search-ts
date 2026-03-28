// Shared types

export type SafeSearch = "off" | "moderate" | "strict";

export type Freshness = "pd" | "pw" | "pm" | "py" | (string & {});

export interface BaseSearchParams {
  q: string;
  country?: string;
  search_lang?: string;
  ui_lang?: string;
  count?: number;
  offset?: number;
  safesearch?: SafeSearch;
  freshness?: Freshness;
  spellcheck?: boolean;
  extra_snippets?: boolean;
  goggles?: string;
  operators?: boolean;
}

// Web Search types

export interface WebSearchParams extends BaseSearchParams {
  text_decorations?: boolean;
  result_filter?: string;
  units?: "metric" | "imperial";
  summary?: boolean;
  enable_rich_callback?: boolean;
}

export interface WebSearchQuery {
  original: string;
  altered?: string;
  spellcheck_off?: boolean;
  more_results_available?: boolean;
}

export interface WebSearchResult {
  title: string;
  url: string;
  description: string;
  is_source_local?: boolean;
  is_source_both?: boolean;
  language?: string;
  family_friendly?: boolean;
  page_age?: string;
  age?: string;
  meta_url?: MetaUrl;
  thumbnail?: Thumbnail;
  extra_snippets?: string[];
}

export interface MetaUrl {
  scheme?: string;
  netloc?: string;
  hostname?: string;
  favicon?: string;
  path?: string;
}

export interface Thumbnail {
  src: string;
  height?: number;
  width?: number;
}

export interface WebSearchResponse {
  type: "search";
  query?: WebSearchQuery;
  web?: {
    type?: string;
    results: WebSearchResult[];
    family_friendly?: boolean;
  };
  discussions?: unknown;
  faq?: unknown;
  infobox?: unknown;
  locations?: unknown;
  mixed?: unknown;
  news?: unknown;
  videos?: unknown;
  summarizer?: unknown;
  rich?: unknown;
}

// News Search types

export interface NewsSearchParams extends BaseSearchParams {}

export interface NewsSearchQuery {
  original: string;
  altered?: string;
  spellcheck_off?: boolean;
  more_results_available?: boolean;
}

export interface NewsSearchResult {
  title: string;
  url: string;
  description: string;
  age?: string;
  page_age?: string;
  breaking?: boolean;
  language?: string;
  family_friendly?: boolean;
  meta_url?: MetaUrl;
  thumbnail?: Thumbnail;
  extra_snippets?: string[];
}

export interface NewsSearchResponse {
  type: "news";
  query: NewsSearchQuery;
  results: NewsSearchResult[];
}

// Error types

export interface BraveSearchError {
  type: string;
  error: {
    id: string;
    status: number;
    code: string;
    detail: string;
  };
  time?: number;
}
