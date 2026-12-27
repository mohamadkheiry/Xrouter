import { afterEach, describe, expect, it, vi } from "vitest";
import {
  connectedProviders, parseActivity, topologyProviders, watchProviderActivity,
} from "@/shared/utils/providerActivity";

vi.mock("@/shared/constants/providers", () => ({
  AI_PROVIDERS: { openai: {}, speech: { serviceKinds: ["tts"] }, hidden: { hidden: true } },
  FREE_PROVIDERS: { local: { id: "local", noAuth: true } },
  ALIAS_TO_ID: { oa: "openai", openai: "wrong" },
}));

afterEach(() => vi.useRealTimers());

function watch() {
  vi.useFakeTimers();
  const source = new EventTarget();
  const update = vi.fn();
  const stop = watchProviderActivity(source, update);
  const emit = (counts, errors = []) => source.dispatchEvent(
    new MessageEvent("provider-activity", { data: JSON.stringify({ counts, errors }) })
  );
  return { source, emit, update, stop, last: () => update.mock.lastCall[0] };
}

describe("dashboard live activity", () => {
  it("keeps configured services, custom display names and no-auth providers without leaking accounts", () => {
    const providers = connectedProviders([
      { provider: "OpenAI" }, { provider: "oa" }, { provider: "speech" },
      { provider: "custom", name: "private account" }, { provider: "hidden" },
      { provider: "off", isActive: false }, { provider: null },
    ], [{ id: "custom", name: "Local gateway" }]);
    expect(providers.map(p => p.provider)).toEqual(["openai", "speech", "custom", "local"]);
    expect(providers[2]).toEqual({ provider: "custom", nodeName: "Local gateway" });
  });

  it("combines aliases and covers calls not present in the connection catalog", () => {
    const { emit, last, stop } = watch();
    emit({ openai: 2, OA: 1, new: 1 }, ["bad", "oa"]);
    expect([...last().counts]).toEqual([["openai", 3], ["new", 1]]);
    expect(topologyProviders([{ provider: "openai" }], last()).map(p => p.provider))
      .toEqual(["openai", "new", "bad"]);
    expect([...last().errors]).toEqual(["bad", "openai"]);
    stop();
  });

  it("never counts the short pulse after completion as an in-flight call", () => {
    const { emit, last, stop } = watch();
    emit({ oa: 2 });
    emit({ oa: 1 });
    expect(last().counts.get("openai")).toBe(1);
    emit({});
    expect(last().counts.size).toBe(0);
    expect(last().pulse.has("openai")).toBe(true);
    vi.advanceTimersByTime(200);
    expect(last().pulse.size).toBe(0);
    stop();
  });

  it("does not allow a previous timer to clear a restarted call or mask an error", () => {
    const { emit, last, stop } = watch();
    emit({ a: 1, b: 1 });
    emit({}, ["b"]);
    expect([...last().pulse]).toEqual(["a"]);
    emit({ a: 1 }, ["b"]);
    vi.advanceTimersByTime(300);
    expect(last().counts.get("a")).toBe(1);
    expect(last().errors.has("b")).toBe(true);
    stop();
  });

  it("clears stale snapshots on disconnect, accepts a repeated frame after recovery and cleans up", () => {
    const { emit, last, source, stop, update } = watch();
    emit({ oa: 2 });
    source.dispatchEvent(new Event("error"));
    expect(last()).toBeNull();
    emit({ oa: 2 });
    expect(last().counts.get("openai")).toBe(2);
    vi.advanceTimersByTime(40000);
    emit({ oa: 2 });
    vi.advanceTimersByTime(30000);
    expect(last().counts.get("openai")).toBe(2);
    vi.advanceTimersByTime(30000);
    expect(last()).toBeNull();
    stop();
    expect(vi.getTimerCount()).toBe(0);
    emit({ oa: 1 });
    expect(update).toHaveBeenCalledTimes(4);
  });

  it("rejects malformed or negative counts", () => {
    for (const counts of [[], { a: 0 }, { oa: -1 }, { b: "1" }, { "": 1 }]) {
      expect(parseActivity({ counts, errors: [] })).toBeNull();
    }
  });
});
