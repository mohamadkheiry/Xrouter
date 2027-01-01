import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleSttCore } from "../../open-sse/handlers/sttCore.js";
import assemblyai from "../../open-sse/providers/registry/assemblyai.js";
import deepgram from "../../open-sse/providers/registry/deepgram.js";

const mocks = vi.hoisted(() => ({
  connection: vi.fn(),
  update: vi.fn(),
  proxy: vi.fn(),
  relay: vi.fn(),
}));
vi.mock("@/models", () => ({ getProviderNodeById: vi.fn() }));
vi.mock("next/server", () => ({ NextResponse: { json: Response.json } }));
vi.mock("@/lib/localDb", () => ({
  getProviderConnectionById: mocks.connection,
  updateProviderConnection: mocks.update,
}));
vi.mock("@/lib/network/connectionProxy", () => ({ resolveConnectionProxyConfig: mocks.proxy }));
vi.mock("open-sse/utils/proxyFetch.js", () => ({ proxyAwareFetch: mocks.relay }));

const { POST: validate } = await import("../../src/app/api/providers/validate/route.js");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/testUtils.js");
const apiKey = "fixture";
const base = "https://api.assemblyai.com/v2/transcript";

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubGlobal("fetch", vi.fn());
  mocks.connection.mockResolvedValue({ provider: "assemblyai", apiKey, authType: "apikey" });
  mocks.proxy.mockResolvedValue({});
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function transcribe(entry = assemblyai) {
  const formData = new FormData();
  formData.append("file", new Blob(["audio"], { type: "audio/wav" }), "test.wav");
  return handleSttCore({
    provider: entry.id, model: entry.models[0].id, formData, credentials: { apiKey }, sttConfig: entry.sttConfig,
  });
}

describe("AssemblyAI connection checks", () => {
  async function check() {
    const response = await validate({ json: async () => ({ provider: "assemblyai", apiKey }) });
    return response.json();
  }

  it("validates without submitting a transcription", async () => {
    const upstream = Response.json({ transcripts: [] });
    fetch.mockResolvedValueOnce(upstream);
    expect(await check()).toMatchObject({ valid: true });
    expect(fetch).toHaveBeenCalledOnce();
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe(base + "?limit=1");
    expect(init.method).toBe("GET");
    expect(init.headers.Authorization).toBe(apiKey);
    expect(init.body).toBeUndefined();
    expect(upstream.bodyUsed).toBe(true);
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it("does not probe a saved connection with a missing key", async () => {
    mocks.connection.mockResolvedValue({ provider: "assemblyai", authType: "apikey" });
    expect((await testSingleConnection("missing")).valid).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("checks saved connections through their configured relay", async () => {
    const route = { vercelRelayUrl: "https://relay.invalid" };
    mocks.proxy.mockResolvedValue(route);
    mocks.relay.mockResolvedValue(Response.json({ transcripts: [] }));
    expect((await testSingleConnection("saved")).valid).toBe(true);
    expect(mocks.relay).toHaveBeenCalledWith(base + "?limit=1", expect.objectContaining({
      method: "GET", headers: { Authorization: apiKey },
    }), route);
    expect(fetch).not.toHaveBeenCalled();
    expect(mocks.update).toHaveBeenCalledWith("saved", expect.objectContaining({ testStatus: "active" }));
  });

  it.each([401, 403, 429, 503])("distinguishes rejected credentials from upstream status %i", async status => {
    fetch.mockResolvedValueOnce(new Response("private error", { status }));
    const { valid, error } = await check();
    expect(valid).toBe(false);
    if (status === 401 || status === 403) expect(error).toBe("Invalid API key");
    else expect(error).toContain(String(status));
    expect(error).not.toContain("private error");
  });

  it("keeps a network failure distinct from a rejected key", async () => {
    fetch.mockRejectedValueOnce(new Error("private failure"));
    const result = await testSingleConnection("saved");
    expect(result.valid).toBe(false);
    expect(result.error).toContain("Unable to reach AssemblyAI");
    expect(result.error).not.toContain("private failure");
  });
});

describe("AssemblyAI file transcription", () => {
  it.each([200, 401, 403])("uses raw authorization through polling, final status %i", async status => {
    vi.useFakeTimers();
    fetch.mockResolvedValueOnce(Response.json({ upload_url: "https://upload.invalid/audio" }))
      .mockResolvedValueOnce(Response.json({ id: "job" }))
      .mockResolvedValueOnce(Response.json({ status: "processing" }))
      .mockResolvedValueOnce(Response.json(status === 200
        ? { status: "completed", text: "سلام" } : { error: "denied" }, { status }));
    const pending = transcribe();
    await vi.advanceTimersByTimeAsync(6000);
    const result = await pending;
    expect(result.response.status).toBe(status);
    if (status === 200) expect(await result.response.json()).toEqual({ text: "سلام" });
    expect(fetch.mock.calls.map(([url]) => url)).toEqual([
      "https://api.assemblyai.com/v2/upload", base, base + "/job", base + "/job",
    ]);
    for (const [, init] of fetch.mock.calls) expect(init.headers.Authorization).toBe(apiKey);
  });

  it("does not submit a job after a rejected upload", async () => {
    fetch.mockResolvedValueOnce(Response.json({ error: "denied" }, { status: 401 }));
    expect((await transcribe()).response.status).toBe(401);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("keeps the Deepgram token prefix", async () => {
    fetch.mockResolvedValueOnce(Response.json({ results: { channels: [] } }));
    await transcribe(deepgram);
    expect(fetch.mock.calls[0][1].headers.Authorization).toBe("Token " + apiKey);
  });
});
