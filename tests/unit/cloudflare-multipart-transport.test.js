import { describe, expect, it, vi } from "vitest";
import cloudflare from "../../open-sse/handlers/imageProviders/cloudflareAi.js";
import { proxyAwareFetch } from "../../open-sse/utils/proxyFetch.js";

// Exercise the package's real wire encoder, stopping before any network I/O.
vi.mock("undici", async (importOriginal) => {
  const undici = await importOriginal();
  return { ...undici, fetch: async (url, init) => new undici.Request(url, init) };
});

const send = (body, headers = {}) => proxyAwareFetch("https://example.invalid/", {
  method: "POST", headers, body,
});

describe("multipart transport", () => {
  it("sends a FLUX.2 prompt and dimensions as multipart fields", async () => {
    const body = await cloudflare.buildBody("@cf/black-forest-labs/flux-2-klein-9b", {
      prompt: "a blue sky", size: "1792x1024", seed: 0,
    });
    const request = await send(body, cloudflare.buildHeaders({}, body));
    expect(request.headers.get("content-type")).toMatch(/^multipart\/form-data; boundary=/);
    expect(Object.fromEntries(await request.formData())).toEqual({
      prompt: "a blue sky", width: "1792", height: "1024", seed: "0",
    });
  });

  it("preserves repeated fields, filenames and binary data", async () => {
    const form = new FormData();
    form.append("tag", "one");
    form.append("tag", "two");
    form.append("file", new Blob([new Uint8Array([0, 255])]), "sample.bin");
    const received = await (await send(form)).formData();
    expect(received.getAll("tag")).toEqual(["one", "two"]);
    expect(received.get("file").name).toBe("sample.bin");
    expect(new Uint8Array(await received.get("file").arrayBuffer())).toEqual(new Uint8Array([0, 255]));
  });

  it("leaves JSON payloads unchanged", async () => {
    const request = await send('{"prompt":"test"}', { "Content-Type": "application/json" });
    expect(request.headers.get("content-type")).toBe("application/json");
    expect(await request.json()).toEqual({ prompt: "test" });
  });
});
