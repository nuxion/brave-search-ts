import { describe, it, expect } from "vitest";
import { BraveSearchClient } from "../src/index.js";

describe("BraveSearchClient", () => {
  it("throws when no API key is provided", () => {
    const original = process.env.BRAVE_SEARCH_API_KEY;
    delete process.env.BRAVE_SEARCH_API_KEY;

    expect(() => new BraveSearchClient()).toThrow(
      "Brave Search API key is required"
    );

    if (original) process.env.BRAVE_SEARCH_API_KEY = original;
  });

  it("accepts an API key via constructor", () => {
    const client = new BraveSearchClient("test-key");
    expect(client).toBeInstanceOf(BraveSearchClient);
  });

  it("accepts an API key via environment variable", () => {
    const original = process.env.BRAVE_SEARCH_API_KEY;
    process.env.BRAVE_SEARCH_API_KEY = "env-test-key";

    const client = new BraveSearchClient();
    expect(client).toBeInstanceOf(BraveSearchClient);

    if (original) {
      process.env.BRAVE_SEARCH_API_KEY = original;
    } else {
      delete process.env.BRAVE_SEARCH_API_KEY;
    }
  });
});
