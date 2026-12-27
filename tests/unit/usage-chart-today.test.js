import { afterEach, describe, expect, it, vi } from "vitest";
import { getChartData } from "../../src/lib/db/repos/usageRepo.js";

const { all } = vi.hoisted(() => ({ all: vi.fn() }));
vi.mock("../../src/lib/db/driver.js", () => ({ getAdapter: async () => ({ all }) }));

describe("usage chart hourly buckets", () => {
  afterEach(() => {
    vi.useRealTimers();
    all.mockReset();
  });

  it("keeps the current hour, including usage up to now, without future zeros", async () => {
    const now = new Date(2026, 0, 15, 1, 30);
    vi.useFakeTimers({ now });
    const row = (hour, minute) => ({
      timestamp: new Date(2026, 0, 15, hour, minute).toISOString(),
      promptTokens: 7, completionTokens: 3, cost: 0.25,
    });
    all.mockReturnValue([row(0, 20), row(0, 42), row(1, 30), row(1, 59), row(2, 0)]);
    expect(await getChartData("today")).toMatchObject([
      { requests: 2, tokens: 20, cost: 0.5 },
      { requests: 1, tokens: 10, cost: 0.25 },
    ]);
  });

  it.each([[0, 1], [9, 10], [23, 24]])("keeps empty elapsed hours at %i:00", async (hour, length) => {
    vi.useFakeTimers({ now: new Date(2026, 0, 15, hour) });
    all.mockReturnValue([]);
    expect(await getChartData("today")).toHaveLength(length);
    expect(await getChartData("24h")).toHaveLength(24);
  });
});
