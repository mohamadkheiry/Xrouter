import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { EventEmitter } from "node:events";
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import { setImmediate } from "node:timers/promises";

const require = createRequire(import.meta.url);
let client;
let dataDir;

beforeAll(() => {
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-api-response-"));
  vi.stubEnv("DATA_DIR", dataDir);
  fs.writeFileSync(path.join(dataDir, "machine-id"), "test-machine");
  client = require("../../cli/src/cli/api/client.js");
});

afterEach(() => vi.restoreAllMocks());
afterAll(() => {
  vi.unstubAllEnvs();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

// Use a real IncomingMessage backed by an in-memory stream, without opening a socket.
function getProviders(send) {
  vi.spyOn(http, "request").mockImplementation((_options, onResponse) => {
    const req = new EventEmitter();
    req.setTimeout = () => {};
    req.end = () => send(req, (status = 200) => {
      const res = new http.IncomingMessage(new PassThrough());
      res.statusCode = status;
      onResponse(res);
      return res;
    });
    return req;
  });
  return client.getProviders();
}

describe("CLI API response handling", () => {
  it.each(["", '{"connections":'])("settles on disconnect after headers and %j", async (body) => {
    const result = getProviders((_req, respond) => {
      const res = respond();
      if (body) res.push(Buffer.from(body));
      res.destroy(new Error("aborted"));
    });
    expect(await Promise.race([result, setImmediate("pending")])).toEqual({
      success: false, error: "Network error: aborted",
    });
  });

  it("settles when an incomplete response closes without an error event", async () => {
    const result = getProviders((_req, respond) => respond().destroy());
    expect(await Promise.race([result, setImmediate("pending")])).toEqual({
      success: false, error: expect.stringMatching(/^Network error:/),
    });
  });

  it("still handles disconnects before headers", async () => {
    const result = await getProviders((req) => req.emit("error", new Error("socket hang up")));
    expect(result).toEqual({ success: false, error: "Network error: socket hang up" });
  });

  it.each([
    [200, '{"connections":[]}', { success: true, statusCode: 200, data: { connections: [] } }],
    [403, '{"error":"denied"}', { success: false, statusCode: 403, error: "denied" }],
    [200, "{", { success: false, error: expect.stringMatching(/^Failed to parse response:/) }],
  ])("preserves complete HTTP %i response handling for %s", async (status, body, expected) => {
    const result = await getProviders((_req, respond) => {
      const res = respond(status);
      res.push(Buffer.from(body));
      res.complete = true;
      res.push(null);
    });
    expect(result).toEqual(expected);
  });
});
