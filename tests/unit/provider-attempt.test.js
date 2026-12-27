import { expect, it, vi } from "vitest";
import { getProviderActivity, statsEmitter } from "@/lib/db/repos/usageRepo.js";
import { runProviderAttempt } from "@/sse/services/providerAttempt.js";
import { handleEmbeddings } from "@/sse/handlers/embeddings.js";
import { embedGeminiContent } from "@/sse/handlers/geminiNativeEmbeddings.js";
import { handleEmbeddingsCore } from "open-sse/handlers/embeddingsCore.js";
import { proxyAwareFetch } from "open-sse/utils/proxyFetch.js";

vi.mock("@/lib/localDb", () => ({ getSettings: async () => ({}) }));
vi.mock("@/lib/usageDb.js", () => ({ saveRequestUsage: vi.fn() }));
vi.mock("@/sse/services/auth.js", () => ({
  getProviderCredentials: async (_, excluded) => ({ connectionId: excluded.size ? "b" : "a", apiKey: "fixture" }),
  markAccountUnavailable: async () => ({ shouldFallback: true }),
  clearAccountError: vi.fn(), extractApiKey: vi.fn(), isValidApiKey: vi.fn(),
}));
vi.mock("@/sse/services/keyAccess.js", () => ({
  getKeyAccessContext: vi.fn(), enforceKeyAccessResolved: vi.fn(), extractClientApiKey: vi.fn(),
}));
vi.mock("@/sse/services/model.js", () => ({
  getModelInfo: async () => ({ provider: "embedding-provider", model: "test" }),
}));
vi.mock("@/sse/services/tokenRefresh.js", () => ({
  checkAndRefreshToken: async (_, account) => account, updateProviderCredentials: vi.fn(),
}));
vi.mock("open-sse/handlers/embeddingsCore.js", () => ({ handleEmbeddingsCore: vi.fn() }));
vi.mock("open-sse/utils/proxyFetch.js", () => ({ proxyAwareFetch: vi.fn() }));

const request = body => new Request("http://localhost/fixture", { method: "POST", body: JSON.stringify(body) });
const count = provider => getProviderActivity().counts[provider] ?? 0;

it("skips invalid submissions and ends each embedding attempt before fallback", async () => {
  const provider = "embedding-provider";
  const changes = [];
  const observe = () => changes.push(count(provider));
  statsEmitter.on("activity", observe);
  try {
    expect((await handleEmbeddings(request({ model: "test" }))).status).toBe(400);
    expect(changes).toEqual([]);
    handleEmbeddingsCore.mockResolvedValueOnce({ success: false, status: 503 })
      .mockResolvedValueOnce({ success: true, response: Response.json({ data: [] }) });
    expect((await handleEmbeddings(request({ model: "test", input: "fixture" }))).status).toBe(200);
    expect(changes).toEqual([1, 0, 1, 0]);
    expect(getProviderActivity().errors).toContain(provider);
  } finally {
    statsEmitter.off("activity", observe);
  }
});

it("tracks native Gemini batches once through body validation", async () => {
  const item = { content: { parts: [{ text: "test" }] } };
  proxyAwareFetch.mockImplementationOnce(async () => {
    expect(count("gemini")).toBe(1);
    return Response.json({ embeddings: [{ values: [1] }, { values: [2] }] });
  });
  const response = await embedGeminiContent(request({ requests: [item, item] }), ["test:batchEmbedContents"]);
  expect(response.status).toBe(200);
  expect(count("gemini")).toBe(0);
});

it("keeps overlapping attempts independent and propagates exceptions", async () => {
  const args = { provider: "speech", model: "voice", credentials: { connectionId: "shared" } };
  let resolve;
  const first = runProviderAttempt(() => new Promise(done => { resolve = done; }), args);
  const second = runProviderAttempt(async () => { throw new Error("failed"); }, args);
  expect(count("speech")).toBe(2);
  await expect(second).rejects.toThrow("failed");
  expect(count("speech")).toBe(1);
  const result = { success: true, response: new Response("audio") };
  resolve(result);
  expect(await first).toBe(result);
  expect(count("speech")).toBe(0);
});

it.each(["AbortError", "TimeoutError"])("releases a stalled attempt on %s without affecting its replacement", async name => {
  const provider = "provider-" + name;
  const controller = new AbortController();
  const args = { provider, model: "test", signal: controller.signal };
  let release;
  const first = runProviderAttempt(() => new Promise(done => { release = done; }), args);
  expect(count(provider)).toBe(1);
  controller.abort(new DOMException("interrupted", name));
  expect(count(provider)).toBe(0);
  let complete;
  const next = runProviderAttempt(() => new Promise(done => { complete = done; }), { provider, model: "test" });
  release({ success: false });
  await first;
  expect(getProviderActivity().errors.includes(provider)).toBe(name === "TimeoutError");
  expect(count(provider)).toBe(1);
  complete({ success: true });
  await next;
  expect(count(provider)).toBe(0);
});

it.each(["success", "in-band error", "cancel", "exception"])("preserves image streaming and releases activity on %s", async outcome => {
  const provider = "image-" + outcome;
  let source;
  let onSuccess;
  const cancel = vi.fn();
  const body = new ReadableStream({ start(c) { source = c; }, cancel });
  const { response } = await runProviderAttempt(async args => {
    onSuccess = args.onRequestSuccess;
    return { success: true, response: new Response(body, { headers: { "Content-Type": "text/event-stream" } }) };
  }, { modelInfo: { provider, model: "test" }, streamToClient: true, onRequestSuccess: vi.fn() });
  expect(response.headers.get("content-type")).toBe("text/event-stream");
  const reader = response.body.getReader();
  source.enqueue(new Uint8Array([1, 2]));
  expect((await reader.read()).value).toEqual(new Uint8Array([1, 2]));
  expect(count(provider)).toBe(1);
  if (outcome === "cancel") {
    await reader.cancel("client closed");
    expect(cancel).toHaveBeenCalledWith("client closed");
  } else if (outcome === "exception") {
    source.error(new Error("broken stream"));
    await expect(reader.read()).rejects.toThrow("broken stream");
  } else {
    if (outcome === "success") await onSuccess();
    source.close();
    expect((await reader.read()).done).toBe(true);
  }
  expect(count(provider)).toBe(0);
  expect(getProviderActivity().errors.includes(provider)).toBe(["exception", "in-band error"].includes(outcome));
});
