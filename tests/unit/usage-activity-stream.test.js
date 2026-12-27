import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db/index.js", async () => {
  const { EventEmitter } = await import("node:events");
  return {
    statsEmitter: new EventEmitter(),
    getProviderActivity: vi.fn(() => ({ counts: {}, errors: [] })),
    getUsageStats: vi.fn(async () => ({ pending: {}, recentRequests: [] })),
    getActiveRequests: vi.fn(async () => ({ activeRequests: [], recentRequests: [] })),
  };
});

import { statsEmitter, getProviderActivity, getUsageStats } from "@/lib/db/index.js";
import { GET } from "../../src/app/api/usage/stream/route.js";

const read = async reader => new TextDecoder().decode((await reader.read()).value);
afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
  statsEmitter.removeAllListeners();
});

describe("usage event stream", () => {
  it("reports parallel calls and errors before the full stats finish and keeps legacy events", async () => {
    let finish;
    getUsageStats.mockReturnValueOnce(new Promise(resolve => { finish = resolve; }));
    const controller = new AbortController();
    const response = await GET({ signal: controller.signal });
    const reader = response.body.getReader();
    expect(response.headers.get("X-Accel-Buffering")).toBe("no");
    expect(await read(reader)).toContain('event: activity\ndata: []');
    const activity = { counts: { openai: 2, speech: 1 }, errors: ["a", "b"] };
    getProviderActivity.mockReturnValueOnce(activity);
    statsEmitter.emit("activity");
    const frame = await read(reader);
    expect(frame).toContain('event: activity\ndata: ["openai","speech"]');
    expect(frame).toContain("event: provider-activity\ndata: " + JSON.stringify(activity));
    finish({ totalRequests: 8 });
    expect(await read(reader)).toContain('"totalRequests":8');
    controller.abort();
    expect((await reader.read()).done).toBe(true);
    expect(statsEmitter.eventNames()).toEqual([]);
  });

  it("sends a fresh snapshot as a heartbeat and detaches listeners on cancel", async () => {
    vi.useFakeTimers();
    const reader = (await GET()).body.getReader();
    await read(reader);
    await read(reader);
    await vi.advanceTimersByTimeAsync(25000);
    expect(await read(reader)).toContain("event: provider-activity");
    await reader.cancel();
    expect(statsEmitter.eventNames()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });
});
