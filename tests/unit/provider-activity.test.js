import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db/driver.js", () => ({ getAdapter: vi.fn(async () => ({ all: () => [] })) }));
vi.mock("@/lib/db/repos/connectionsRepo.js", () => ({ getProviderConnections: async () => [] }));

import {
  getActiveProviders, getActiveRequests, getProviderActivity, statsEmitter, trackPendingRequest,
} from "@/lib/db/repos/usageRepo.js";

const start = (provider, id = "a", model = "m") => trackPendingRequest(model, provider, id, true);
const snapshots = [];
const observe = () => snapshots.push(getProviderActivity());

beforeEach(() => {
  vi.useFakeTimers();
  statsEmitter.on("activity", observe);
});

afterEach(() => {
  statsEmitter.off("activity", observe);
  snapshots.length = 0;
  vi.runAllTimers();
  vi.useRealTimers();
});

describe("live provider activity", () => {
  it("counts concurrent calls within and across groups, including calls without an account", async () => {
    const first = start("p");
    const second = start("p");
    const third = start("p", "b", "m2");
    const other = start("q", null);
    expect(getActiveProviders()).toEqual(["p", "q"]);
    expect((await getActiveRequests()).activeRequests).toMatchObject([
      { model: "m", provider: "p", count: 2 },
      { model: "m2", provider: "p", count: 1 },
    ]);
    second.finish();
    second.finish(true); // late cancellation cannot finish the other call
    third.finish();
    first.finish();
    other.finish();
    expect(snapshots.map(({ counts }) => counts)).toEqual([
      { p: 1 }, { p: 2 }, { p: 3 }, { p: 3, q: 1 },
      { p: 2, q: 1 }, { p: 1, q: 1 }, { q: 1 }, {},
    ]);
    expect(getProviderActivity().errors).toEqual([]);
  });

  it("keeps overlapping errors independent and extends only the repeated one", async () => {
    const active = start("p");
    start("p").finish(true);
    vi.advanceTimersByTime(2000);
    start("q").finish(true);
    vi.advanceTimersByTime(1000);
    start("p").finish(true);
    vi.advanceTimersByTime(7000);
    expect(getProviderActivity()).toEqual({ counts: { p: 1 }, errors: ["p", "q"] });
    expect((await getActiveRequests()).errorProvider).toBe("p");
    vi.advanceTimersByTime(2000);
    expect(snapshots.at(-1)).toEqual({ counts: { p: 1 }, errors: ["p"] });
    vi.advanceTimersByTime(1000);
    expect(snapshots.at(-1)).toEqual({ counts: { p: 1 }, errors: [] });
    expect((await getActiveRequests()).errorProvider).toBe("");
    active.finish();
  });

  it("expires only idle calls and ignores late cleanup of a replaced group", () => {
    const idle = start("p");
    const busy = start("p");
    vi.advanceTimersByTime(14 * 60_000);
    busy.touch();
    vi.advanceTimersByTime(60_000);
    expect(getProviderActivity()).toEqual({ counts: { p: 1 }, errors: [] });
    busy.finish();
    start("p");
    idle.finish(true);
    busy.touch();
    expect(getProviderActivity()).toEqual({ counts: { p: 1 }, errors: [] });
    trackPendingRequest("m", "p", "a", false);
    expect(getActiveProviders()).toEqual([]);
  });
});
