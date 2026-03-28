import type {
  WebSearchParams,
  WebSearchResponse,
  NewsSearchParams,
  NewsSearchResponse,
  BraveSearchError,
} from "./types.js";

const BASE_URL = "https://api.search.brave.com/res/v1";

export class BraveSearchClient {
  private apiKey: string;

  constructor(apiKey?: string) {
    const key = apiKey ?? process.env.BRAVE_SEARCH_API_KEY;
    if (!key) {
      throw new Error(
        "Brave Search API key is required. Pass it to the constructor or set BRAVE_SEARCH_API_KEY environment variable."
      );
    }
    this.apiKey = key;
  }

  private async request<T>(path: string, params: Record<string, string | number | boolean | undefined>): Promise<T> {
    const url = new URL(`${BASE_URL}${path}`);

    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }

    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        "Accept-Encoding": "gzip",
        "X-Subscription-Token": this.apiKey,
      },
    });

    if (!response.ok) {
      let error: BraveSearchError | undefined;
      try {
        error = (await response.json()) as BraveSearchError;
      } catch {
        // response body was not JSON
      }
      const detail = error?.error?.detail ?? response.statusText;
      throw new Error(`Brave Search API error (${response.status}): ${detail}`);
    }

    return (await response.json()) as T;
  }

  async webSearch(params: WebSearchParams): Promise<WebSearchResponse> {
    return this.request<WebSearchResponse>("/web/search", params as unknown as Record<string, string | number | boolean | undefined>);
  }

  async newsSearch(params: NewsSearchParams): Promise<NewsSearchResponse> {
    return this.request<NewsSearchResponse>("/news/search", params as unknown as Record<string, string | number | boolean | undefined>);
  }
}
