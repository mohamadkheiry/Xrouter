import { EventEmitter } from "node:events";
import fs from "node:fs";
import { spawn } from "node:child_process";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startHeadroomProxy } from "../../src/lib/headroom/process.js";

vi.mock("node:fs", () => ({
  default: {
    existsSync: vi.fn(() => true),
    readFileSync: vi.fn(() => ""),
    writeFileSync: vi.fn(),
    unlinkSync: vi.fn(),
    openSync: vi.fn(() => 42),
    closeSync: vi.fn(),
  },
}));
vi.mock("node:child_process", () => ({ spawn: vi.fn() }));
vi.mock("@/lib/dataDir.js", () => ({ DATA_DIR: "/mock" }));
vi.mock("../../src/lib/headroom/detect.js", () => ({ findHeadroomBinary: () => "headroom" }));

describe("Headroom proxy log descriptor", () => {
  let child;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(process, "kill").mockReturnValue(true);
    fs.readFileSync.mockReturnValue("");
    fs.writeFileSync.mockImplementation((_, pid) => fs.readFileSync.mockReturnValue(pid));
    child = Object.assign(new EventEmitter(), { pid: 123, unref: vi.fn() });
    spawn.mockReturnValue(child);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  it("does not close a reused descriptor or remove the replacement PID on late exit", async () => {
    const startup = startHeadroomProxy({ codeAware: true });
    vi.runAllTimers();
    await expect(startup).resolves.toEqual({ pid: 123, alreadyRunning: false });
    expect(fs.closeSync).toHaveBeenCalledExactlyOnceWith(42);

    fs.readFileSync.mockReturnValue("456");
    child.emit("exit", 0);
    expect(fs.closeSync).toHaveBeenCalledTimes(1);
    expect(fs.unlinkSync).not.toHaveBeenCalled();
    expect(child.listenerCount("exit")).toBe(0);
  });

  it("removes its own PID on normal shutdown after startup", async () => {
    const startup = startHeadroomProxy();
    vi.runAllTimers();
    await startup;
    child.emit("exit", 0);
    expect(fs.unlinkSync).toHaveBeenCalledTimes(1);
    expect(fs.closeSync).toHaveBeenCalledExactlyOnceWith(42);
  });

  it("still reports an early exit and removes the failed PID", async () => {
    const startup = startHeadroomProxy();
    child.emit("exit", 1);
    await expect(startup).rejects.toMatchObject({ code: "EARLY_EXIT" });
    expect(fs.closeSync).toHaveBeenCalledExactlyOnceWith(42);
    expect(fs.unlinkSync).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("releases the descriptor when spawn throws", async () => {
    spawn.mockImplementationOnce(() => { throw new Error("spawn failed"); });
    await expect(startHeadroomProxy()).rejects.toThrow("spawn failed");
    expect(fs.closeSync).toHaveBeenCalledExactlyOnceWith(42);
  });

  it("releases the descriptor when no PID was assigned", async () => {
    child.pid = undefined;
    await expect(startHeadroomProxy()).rejects.toMatchObject({ code: "SPAWN_FAILED" });
    expect(fs.closeSync).toHaveBeenCalledExactlyOnceWith(42);
  });

  it("releases the descriptor even when the process disappears without an exit event", async () => {
    process.kill.mockImplementationOnce(() => { throw new Error("gone"); });
    const startup = startHeadroomProxy();
    vi.runAllTimers();
    await expect(startup).rejects.toThrow("exited during startup");
    expect(fs.closeSync).toHaveBeenCalledExactlyOnceWith(42);
    expect(fs.unlinkSync).toHaveBeenCalledTimes(1);
  });
});
