import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleChatCore } from "../../open-sse/handlers/chatCore.js";

const executor = vi.hoisted(() => ({ execute: vi.fn(), refreshCredentials: vi.fn() }));
vi.mock("../../open-sse/executors/index.js", () => ({ getExecutor: () => executor }));
vi.mock("../../open-sse/utils/requestLogger.js", () => ({
  createRequestLogger: async () => ({
    logClientRawRequest: vi.fn(), logRawRequest: vi.fn(), logTargetRequest: vi.fn(),
    logProviderResponse: vi.fn(), logConvertedResponse: vi.fn(), logError: vi.fn(),
  }),
}));
vi.mock("@/lib/usageDb.js", () => ({
  trackPendingRequest: vi.fn(),
  appendRequestLog: vi.fn(async () => {}),
  saveRequestDetail: vi.fn(async () => {}),
}));

async function request(provider, credentials, status) {
  const log = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const onCredentialsRefreshed = vi.fn();
  executor.execute.mockImplementation(async () => ({
    response: Response.json({ error: { message: "used_up" } }, { status }),
    headers: {},
  }));
  const result = await handleChatCore({
    body: { model: "test", stream: false, messages: [{ role: "user", content: "hello" }] },
    modelInfo: { provider, model: "test" },
    credentials, log, onCredentialsRefreshed,
  });
  return { result, log, onCredentialsRefreshed };
}

describe("chat authentication retries (#6120)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    executor.refreshCredentials.mockResolvedValue(null);
  });

  it.each([
    ["openai-compatible-test", 401],
    ["openai-compatible-test", 403],
    ["vertex", 403],
  ])("returns %s API key errors (%i) without refresh backoff", async (provider, status) => {
    const { result, log } = await request(provider, { apiKey: "test-key", authType: "apikey" }, status);
    expect(result.status).toBe(status);
    expect(result.error).toContain("used_up");
    expect(executor.execute).toHaveBeenCalledTimes(1);
    expect(executor.refreshCredentials).not.toHaveBeenCalled();
    expect(log.debug).not.toHaveBeenCalledWith("TOKEN_REFRESH", expect.anything());
    expect(log.warn).not.toHaveBeenCalledWith("TOKEN", expect.anything());
  });

  it.each([
    ["openai", { refreshToken: "old" }, { accessToken: "new", refreshToken: "rotated" }],
    ["github", { accessToken: "github-token" }, { copilotToken: "new" }],
    ["minimax-code", { authType: "mcode-lease" }, { accessToken: "new" }],
    ["vertex-partner", { apiKey: JSON.stringify({
      type: "service_account", client_email: "test@example.com", private_key: "test", project_id: "test",
    }) }, { accessToken: "new" }],
  ])("still refreshes %s and retries once with updated credentials", async (provider, credentials, updated) => {
    executor.refreshCredentials.mockResolvedValue(updated);
    const { onCredentialsRefreshed } = await request(provider, credentials, 401);
    expect(executor.refreshCredentials).toHaveBeenCalledTimes(1);
    expect(onCredentialsRefreshed).toHaveBeenCalledWith(updated);
    expect(executor.execute).toHaveBeenCalledTimes(2);
    expect(executor.execute.mock.calls[1][0].credentials).toMatchObject(updated);
  });
});
