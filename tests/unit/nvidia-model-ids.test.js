import { describe, expect, it, vi } from "vitest";
import { getModelMeta, getModelParams, getModelType, getModelUpstreamId, isValidModel } from "../../open-sse/config/providerModels.js";
import { getCapabilitiesForModel, setCustomCapsSource } from "../../open-sse/providers/capabilities.js";
import { customModelUpstreamId } from "@/shared/utils/providerCustomModels.js";
import { parseModel } from "../../open-sse/services/model.js";
import { buildModelsList } from "../../src/app/api/v1/models/route.js";

vi.mock("@/lib/localDb", () => ({
  getProviderConnections: async () => [{ provider: "nvidia", isActive: true }],
  getCombos: async () => [],
  getModelAliases: async () => ({ bolt: "nvidia/nvidia/nemotron-3.5-bolt-e4b" }),
  getCustomModels: async () => [
    { providerAlias: "nvidia", id: "nvidia/nemotron-3.5-bolt-e4b" },
    { providerAlias: "nvidia", id: "future-model" },
  ],
}));
vi.mock("@/lib/disabledModelsDb", () => ({ getDisabledModels: async () => ({ nvidia: ["nvidia/nemotron-3.5-lightning-30b-a3b"] }) }));
vi.mock("@/lib/db/repos/connectionsRepo.js", () => ({ readProviderCatalogs: async () => new Map() }));
vi.mock("@/shared/constants/providers", async (importOriginal) => ({
  ...await importOriginal(), FREE_PROVIDERS: {},
}));

describe("NVIDIA NIM model identifiers", () => {
  it("uses the same vendor namespace for pasted, bare and legacy custom ids", () => {
    for (const id of [" future-model ", "nvidia/future-model", "nvidia/nvidia/future-model"]) {
      expect(customModelUpstreamId("nvidia", id)).toBe("nvidia/future-model");
    }
    expect(customModelUpstreamId("nvidia", "nvidia/meta/llama")).toBe("meta/llama");
    expect(customModelUpstreamId("cc", "cc/model")).toBe("model");
  });

  it("keeps declared custom capabilities when the client uses the compact id", () => {
    setCustomCapsSource({ getDeclaredCaps: (_, id) => id === "nvidia/future-model" ? { vision: true } : null });
    try {
      expect(getCapabilitiesForModel("nvidia", "future-model").vision).toBe(true);
    } finally {
      setCustomCapsSource(null);
    }
  });

  it.each([
    ["nvidia/nemotron-3.5-bolt-e4b", "nvidia/nemotron-3.5-bolt-e4b"],
    ["nvidia/nvidia/nemotron-3.5-bolt-e4b", "nvidia/nemotron-3.5-bolt-e4b"],
    ["nvidia/future-model(high)", "nvidia/future-model(high)"],
    ["nvidia/meta/llama-3.3-70b-instruct", "meta/llama-3.3-70b-instruct"],
    ["nvidia/qwen/qwen4-35b-a3b", "qwen/qwen4-35b-a3b"],
    ["nvidia/fastpitch", "fastpitch"],
    ["openai/future-model", "future-model"],
  ])("routes %s to %s", (id, upstream) => {
    const { provider, model } = parseModel(id);
    expect(getModelUpstreamId(provider, model)).toBe(upstream);
  });

  it("finds the registry entry and hosted capabilities from the compact id", () => {
    const embedding = "nemotron-3.5-embed-8b";
    expect(isValidModel("nvidia", embedding)).toBe(true);
    expect(getModelMeta("nvidia", embedding)?.dimensions).toBe(4096);
    expect(getModelType("nvidia", embedding)).toBe("embedding");
    expect(getModelParams("nvidia", embedding)).toEqual(["input_type"]);
    expect(getCapabilitiesForModel("nvidia", "nemotron-3-ultra-550b-a55b"))
      .toEqual(getCapabilitiesForModel("nvidia", "nvidia/nemotron-3-ultra-550b-a55b"));
  });

  it("lists a compact id once and keeps embeddings out of chat", async () => {
    const chat = (await buildModelsList(["llm"])).map(m => m.id);
    expect(chat.filter(id => id.endsWith("/nemotron-3.5-bolt-e4b"))).toEqual(["nvidia/nemotron-3.5-bolt-e4b"]);
    expect(chat).toContain("nvidia/future-model");
    expect(chat).not.toContain("nvidia/nemotron-3.5-lightning-30b-a3b");
    expect(chat).not.toContain("nvidia/nvclip");
    expect((await buildModelsList(["embedding"])).map(m => m.id)).toContain("nvidia/nvclip");
  });
});
