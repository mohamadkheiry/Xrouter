import { beforeEach, describe, expect, it, vi } from "vitest";
import { pingModelByKind } from "@/app/api/models/test/ping";
import { POST } from "../../src/app/api/providers/[id]/test-models/route.js";

vi.mock("next/server", () => ({ NextResponse: Response }));
vi.mock("@/lib/localDb", () => ({
  getProviderConnectionById: async () => ({ provider: "fixture" }),
}));
vi.mock("@/shared/constants/providers", () => ({
  isOpenAICompatibleProvider: () => false,
  isAnthropicCompatibleProvider: () => false,
}));
vi.mock("open-sse/config/providerModels.js", () => ({
  PROVIDER_ID_TO_ALIAS: { fixture: "fx" },
  getProviderModels: () => [{ id: "a" }, { id: "b", name: "Second" }, { id: "c" }],
}));
vi.mock("open-sse/providers/models/helpers.js", () => ({
  filterMuseCatalog: (_, models) => models,
}));
vi.mock("@/app/api/models/test/ping", () => ({ pingModelByKind: vi.fn() }));

const success = { ok: true, status: 200, latencyMs: 42, error: null };

async function probeAll() {
  const response = await POST(null, { params: Promise.resolve({ id: "conn" }) });
  expect(response.status).toBe(200);
  const { results } = await response.json();
  expect(results.map(r => r.modelId)).toEqual(["a", "b", "c"]);
  return results;
}

describe("bulk provider model tests", () => {
  beforeEach(() => {
    pingModelByKind.mockReset().mockResolvedValue(success);
  });

  it("keeps successful results when a parallel probe times out", async () => {
    pingModelByKind.mockResolvedValueOnce(success)
      .mockRejectedValueOnce(new DOMException("Injected timeout", "TimeoutError"));

    const [first, second, third] = await probeAll();
    expect(first).toMatchObject(success);
    expect(second).toMatchObject({ name: "Second", ok: false, error: "Model test timed out" });
    expect(third).toMatchObject(success);
  });

  it("waits for the warm-up and continues when it rejects", async () => {
    let callsDuringWarmup;
    pingModelByKind.mockImplementationOnce(async () => {
      await Promise.resolve();
      callsDuringWarmup = pingModelByKind.mock.calls.map(([model]) => model);
      throw new Error("Network unavailable");
    });

    const [first, second, third] = await probeAll();
    expect(callsDuringWarmup).toEqual(["fx/a"]);
    expect(first).toMatchObject({ ok: false, error: "Model test failed" });
    expect(second).toMatchObject(success);
    expect(third).toMatchObject(success);
  });

  it("preserves a returned HTTP 429 alongside successes", async () => {
    const limited = { ok: false, status: 429, error: "HTTP 429" };
    pingModelByKind.mockResolvedValueOnce(success).mockResolvedValueOnce(limited);

    const [first, second, third] = await probeAll();
    expect(first).toMatchObject(success);
    expect(second).toMatchObject(limited);
    expect(third).toMatchObject(success);
  });
});
