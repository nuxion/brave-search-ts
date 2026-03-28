import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { BraveSearchClient } from "../src/client.js";
import type { WebSearchResponse, NewsSearchResponse } from "../src/types.js";

const mockWebResponse: WebSearchResponse = {
  type: "search",
  query: {
    original: "test query",
    more_results_available: false,
  },
  web: {
    results: [
      {
        title: "Test Result",
        url: "https://example.com",
        description: "A test result",
      },
    ],
  },
};

const mockNewsResponse: NewsSearchResponse = {
  type: "news",
  query: {
    original: "test news",
    more_results_available: false,
  },
  results: [
    {
      title: "Test News",
      url: "https://news.example.com",
      description: "A test news article",
      age: "2 hours ago",
    },
  ],
};

describe("BraveSearchClient API calls", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, "fetch");
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it("webSearch sends correct request", async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify(mockWebResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const client = new BraveSearchClient("test-key");
    const result = await client.webSearch({ q: "test query" });

    expect(result.type).toBe("search");
    expect(result.web?.results).toHaveLength(1);
    expect(result.web?.results[0].title).toBe("Test Result");

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toContain("/web/search");
    expect(url).toContain("q=test+query");
    expect((init as RequestInit).headers).toEqual(
      expect.objectContaining({
        "X-Subscription-Token": "test-key",
      })
    );
  });

  it("newsSearch sends correct request", async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify(mockNewsResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const client = new BraveSearchClient("test-key");
    const result = await client.newsSearch({ q: "test news" });

    expect(result.type).toBe("news");
    expect(result.results).toHaveLength(1);
    expect(result.results[0].title).toBe("Test News");

    const [url] = fetchSpy.mock.calls[0];
    expect(url).toContain("/news/search");
    expect(url).toContain("q=test+news");
  });

  it("passes optional parameters as query strings", async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify(mockWebResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const client = new BraveSearchClient("test-key");
    await client.webSearch({
      q: "test",
      count: 5,
      offset: 1,
      country: "DE",
      freshness: "pw",
      safesearch: "strict",
    });

    const [url] = fetchSpy.mock.calls[0];
    expect(url).toContain("count=5");
    expect(url).toContain("offset=1");
    expect(url).toContain("country=DE");
    expect(url).toContain("freshness=pw");
    expect(url).toContain("safesearch=strict");
  });

  it("throws on API error responses", async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          type: "ErrorResponse",
          error: {
            id: "err-1",
            status: 429,
            code: "RATE_LIMITED",
            detail: "Too many requests",
          },
        }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      )
    );

    const client = new BraveSearchClient("test-key");
    await expect(client.webSearch({ q: "test" })).rejects.toThrow(
      "Brave Search API error (429): Too many requests"
    );
  });
});
