import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getExecutor } from "../../open-sse/executors/index.js";
import { handleImageGenerationCore } from "../../open-sse/handlers/imageGenerationCore.js";

const jpeg = Buffer.from("ffd8ffe000104a4649460001", "hex");
const png = Buffer.from("89504e470d0a1a0a", "hex");
const webp = Buffer.from("524946460c0000005745425056503820", "hex");

function generate(body = {}, binaryOutput = true) {
  return handleImageGenerationCore({
    modelInfo: { provider: "cloudflare-ai", model: "@cf/black-forest-labs/flux-1-schnell" },
    credentials: { providerSpecificData: { accountId: "test" } },
    body: { prompt: "a red apple", ...body },
    binaryOutput,
  });
}

async function expectBinary({ success, response }, bytes, mime, extension) {
  expect(success).toBe(true);
  expect(response.headers.get("content-type")).toBe(mime);
  expect(response.headers.get("content-disposition")).toBe(`inline; filename="image.${extension}"`);
  expect(response.headers.get("access-control-allow-origin")).toBe("*");
  expect(Buffer.from(await response.arrayBuffer())).toEqual(bytes);
}

describe("binary image generation", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("labels Cloudflare FLUX JPEG bytes correctly when no format was requested", async () => {
    fetch.mockResolvedValueOnce(Response.json({ result: { image: jpeg.toString("base64") } }));
    await expectBinary(await generate(), jpeg, "image/jpeg", "jpg");
  });

  it("uses the returned PNG bytes even when another format was requested", async () => {
    fetch.mockResolvedValueOnce(new Response(png, { headers: { "Content-Type": "image/png" } }));
    await expectBinary(await generate({ output_format: "jpeg" }), png, "image/png", "png");
  });

  it("detects the format after fetching an image URL", async () => {
    fetch.mockResolvedValueOnce(Response.json({ result: { image: "https://example.invalid/output" } }))
      .mockResolvedValueOnce(new Response(webp));
    await expectBinary(await generate(), webp, "image/webp", "webp");
  });

  it("also detects the format for executor responses", async () => {
    const inlineData = { data: jpeg.toString("base64") };
    vi.spyOn(getExecutor("antigravity"), "execute").mockResolvedValueOnce({
      response: Response.json({ candidates: [{ content: { parts: [{ inlineData }] } }] }),
    });
    const result = await handleImageGenerationCore({
      modelInfo: { provider: "antigravity", model: "gemini-3.1-flash-image" },
      credentials: {},
      body: { prompt: "a red apple", output_format: "webp" },
      binaryOutput: true,
    });
    await expectBinary(result, jpeg, "image/jpeg", "jpg");
  });

  it.each([
    [undefined, "image/png", "png"],
    ["JPG", "image/jpeg", "jpg"],
  ])("falls back safely for unknown bytes with output_format %s", async (output_format, mime, ext) => {
    const bytes = Buffer.from([1, 2]);
    fetch.mockResolvedValueOnce(Response.json({ result: { image: bytes.toString("base64") } }));
    await expectBinary(await generate({ output_format }), bytes, mime, ext);
  });

  it("keeps the normal JSON response unchanged", async () => {
    const image = jpeg.toString("base64");
    fetch.mockResolvedValueOnce(Response.json({ result: { image } }));
    const { response } = await generate({}, false);
    expect(response.headers.get("content-type")).toBe("application/json");
    expect((await response.json()).data).toEqual([{ b64_json: image }]);
  });
});
