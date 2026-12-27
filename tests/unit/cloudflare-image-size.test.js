import { describe, expect, it } from "vitest";
import adapter from "../../open-sse/handlers/imageProviders/cloudflareAi.js";
import { getModelParams } from "../../open-sse/config/providerModels.js";

const schnell = "@cf/black-forest-labs/flux-1-schnell";

describe("Cloudflare image dimensions", () => {
  it("does not advertise a size option for FLUX.1 Schnell", () => {
    expect(getModelParams("cloudflare-ai", schnell)).not.toContain("size");
  });

  it.each([{ size: "1024x1024" }, { width: 800, height: 600 }])(
    "omits unsupported dimensions for Schnell with %j", async (extra) => {
      const body = await adapter.buildBody(schnell, { prompt: "sky", steps: 4, ...extra });
      expect(body).toEqual({ prompt: "sky", steps: 4 });
    },
  );

  it("retains dimensions for supported JSON models including explicit overrides", async () => {
    const body = await adapter.buildBody("@cf/leonardo/lucid-origin", {
      prompt: "sky", size: "1280x720", height: 768,
    });
    expect(body).toEqual({ prompt: "sky", width: 1280, height: 768 });
  });

  it("retains dimensions for multipart FLUX.2", async () => {
    const form = await adapter.buildBody("@cf/black-forest-labs/flux-2-dev", {
      prompt: "sky", size: "1280x720",
    });
    expect(Object.fromEntries(form)).toEqual({ prompt: "sky", width: "1280", height: "720" });
  });
});
