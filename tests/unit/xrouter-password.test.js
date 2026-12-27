import { describe, beforeEach, afterEach, it, expect, vi } from "vitest";
import bcrypt from "bcryptjs";
import { GET, PATCH } from "../../src/app/api/settings/route";
import { getSettings, updateSettings } from "@/lib/localDb";

vi.mock("@/lib/localDb", () => ({ getSettings: vi.fn(), updateSettings: vi.fn() }));
vi.mock("@/lib/network/outboundProxy", () => ({ applyOutboundProxyEnv: vi.fn() }));
vi.mock("open-sse/services/combo.js", () => ({ resetComboRotation: vi.fn() }));

const update = (currentPassword) => PATCH(new Request("http://localhost/api/settings", {
      method: "PATCH", body: JSON.stringify({ currentPassword, newPassword: "chosen-value" }),
    }));

describe("Xrouter initial dashboard password", () => {
  beforeEach(() => {
    vi.stubEnv("INITIAL_PASSWORD", "generated-value");
    getSettings.mockResolvedValue({});
    updateSettings.mockImplementation(async value => value);
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("reports the initial password as set without exposing it", async () => {
    const data = await (await GET()).json();
    expect(data.hasPassword).toBe(true);
    expect(JSON.stringify(data)).not.toContain("generated-value");
  });

  it("requires the actual initial credential before a change", async () => {
    expect((await update("")).status).toBe(400);
    expect((await update("123456")).status).toBe(401);
    expect(updateSettings).not.toHaveBeenCalled();
    const response = await update("generated-value");
    expect(response.status).toBe(200);
    expect(await response.json()).not.toHaveProperty("password");
    const saved = updateSettings.mock.calls[0][0];
    expect(Object.keys(saved)).toEqual(["password"]);
    expect(await bcrypt.compare("chosen-value", saved.password)).toBe(true);
  });

  it("ignores the generated credential after the user sets a password", async () => {
    getSettings.mockResolvedValue({ password: await bcrypt.hash("profile-value", 4) });
    expect((await update("generated-value")).status).toBe(401);
    expect(updateSettings).not.toHaveBeenCalled();
    expect((await update("profile-value")).status).toBe(200);
  });
});
