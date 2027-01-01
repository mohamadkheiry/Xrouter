import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getDefaultModel, getProviderModels } from "open-sse/config/providerModels.js";
import { POST } from "../../src/app/api/v1/embeddings/route.js";
import { saveRequestUsage } from "@/lib/usageDb.js";
import { getEmbeddingAdapter } from "open-sse/handlers/embeddingProviders/index.js";

vi.mock("@/lib/localDb", () => ({
  getSettings: async () => ({}),
  getProviderNodes: async () => [],
}));
vi.mock("@/lib/db/repos/usageRepo.js", () => ({
  trackPendingRequest: () => ({ finish: vi.fn() }),
}));
vi.mock("@/lib/usageDb.js", () => ({ saveRequestUsage: vi.fn(async () => {}) }));
vi.mock("@/sse/utils/logger.js", () => ({
  request: vi.fn(), debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn(),
}));
vi.mock("@/sse/services/auth.js", () => ({
  extractApiKey: () => null,
  getProviderCredentials: async () => ({ connectionId: "test", apiKey: "test" }),
  markAccountUnavailable: async () => ({ shouldFallback: false }),
  clearAccountError: vi.fn(),
}));
vi.mock("@/sse/services/keyAccess.js", () => ({
  getKeyAccessContext: async () => null,
  enforceKeyAccessResolved: async () => null,
}));
vi.mock("@/sse/services/tokenRefresh.js", () => ({
  checkAndRefreshToken: async (_, credentials) => credentials,
}));
vi.mock("open-sse/executors/index.js", () => ({ getExecutor: vi.fn() }));
vi.mock("open-sse/services/tokenRefresh.js", () => ({ refreshWithRetry: vi.fn() }));

const model = "voyage-4-lite";
const data = [{ object: "embedding", index: 0, embedding: [0.25, 0.5] }];

async function embed(prefix, options = {}) {
  return POST(new Request("http://localhost/v1/embeddings", {
    method: "POST",
    body: JSON.stringify({ model: `${prefix}/${model}`, input: "hello world", ...options }),
  }));
}

describe("Voyage embeddings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      Response.json({ model, data, usage: { total_tokens: 3 } })
    ));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(["voyage", "voyage-ai"])("routes %s to Voyage without forwarding float", async (prefix) => {
    const response = await embed(prefix, { encoding_format: "float", dimensions: "512" });
    expect(response.status).toBe(200);
    expect(fetch).toHaveBeenCalledOnce();
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe("https://api.voyageai.com/v1/embeddings");
    expect(JSON.parse(init.body)).toEqual({ model, input: "hello world", output_dimension: 512 });
  });

  it("lists all three Voyage 4 variants and preserves the existing default", () => {
    expect(getDefaultModel("voyage-ai")).toBe("voyage-3-large");
    const catalog = getProviderModels("voyage-ai").filter(m => m.id.startsWith("voyage-4"));
    expect(catalog.map(m => m.id)).toEqual(["voyage-4-large", "voyage-4", "voyage-4-lite"]);
    expect(catalog.every(m => m.kind === "embedding")).toBe(true);
  });

  it.each([
    ["voyage-4", "query", 256], ["voyage-4-large", "document", 2048], ["voyage-code-3", "query", 1024],
  ])("preserves retrieval settings for %s", async (id, input_type, dimensions) => {
    const response = await embed("voyage", { model: `voyage/${id}`, input_type, dimensions });
    expect(response.status).toBe(200);
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
      model: id, input: "hello world", input_type, output_dimension: dimensions,
    });
  });

  it("omits dimensions for fixed-size models", async () => {
    await embed("voyage", { model: "voyage/voyage-finance-2", dimensions: 1024 });
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ model: "voyage-finance-2", input: "hello world" });
  });

  it.each([
    { model: "voyage/rerank-2.5" }, { model: "voyage-ai/rerank-2.5-lite" },
    { dimensions: 768 }, { dimensions: [256] }, { model: "voyage/voyage-law-2", dimensions: 512 },
    { input_type: "passage" }, { encoding_format: "int8" }, { input: [1, 2] },
    { input: { text: "not a string" } }, { input: [] }, { input: Array(1001).fill("a") },
  ])("rejects unsupported requests before contacting Voyage %#", async options => {
    const response = await embed("voyage", options);
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
    expect(saveRequestUsage).not.toHaveBeenCalled();
  });

  it("omits the default encoding and leaves dimensions unset", async () => {
    await embed("voyage");
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ model, input: "hello world" });
  });

  it("preserves base64 and batch order", async () => {
    const options = { input: ["one", "two"], encoding_format: "base64" };
    await embed("voyage-ai", options);
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ model, ...options });
  });

  it("returns and records total-only Voyage usage as input tokens", async () => {
    const response = await embed("voyage");
    const usage = { prompt_tokens: 3, total_tokens: 3 };
    expect(await response.json()).toEqual({ model, data, usage });
    expect(saveRequestUsage).toHaveBeenCalledOnce();
    expect(saveRequestUsage).toHaveBeenCalledWith(expect.objectContaining({
      provider: "voyage-ai", model, tokens: { ...usage, completion_tokens: 0 },
    }));
  });

  it.each([
    undefined, { total_tokens: "3" }, { total_tokens: -1 },
    { total_tokens: 3, prompt_tokens: 2 }, { total_tokens: 3, input_tokens: 2 },
    { total_tokens: 3, completion_tokens: 1 }, { total_tokens: 3, output_tokens: 1 },
    { total_tokens: 3, estimated: true }, { total_tokens: 1.5 },
  ])("does not infer usage over existing or inexact counters %#", (usage) => {
    const response = Object.freeze({ model, data, usage: Object.freeze(usage) });
    expect(getEmbeddingAdapter("voyage-ai").normalize(response)).toEqual({ model, data, usage });
  });

  it("leaves other OpenAI-compatible providers unchanged", () => {
    const adapter = getEmbeddingAdapter("openai");
    const options = { input: "hello", dimensions: 512, encoding_format: "float" };
    expect(adapter.buildBody("text-embedding-3-small", options)).toEqual({
      model: "text-embedding-3-small", ...options,
    });
    expect(adapter.normalize({ usage: { total_tokens: 3 } })).toEqual({ usage: { total_tokens: 3 } });
  });
});
