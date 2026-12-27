import { describe, expect, it, vi } from "vitest";
import { handleChatCore } from "../../open-sse/handlers/chatCore.js";
import { handleComboChat } from "../../open-sse/services/combo.js";

const { execute } = vi.hoisted(() => ({ execute: vi.fn() }));
vi.mock("../../open-sse/executors/index.js", () => ({
  getExecutor: () => ({ noAuth: true, execute }),
}));
vi.mock("@/lib/usageDb.js", () => ({
  trackPendingRequest: vi.fn(),
  appendRequestLog: vi.fn(async () => {}),
  saveRequestDetail: vi.fn(async () => {}),
  saveRequestUsage: vi.fn(async () => {}),
}));

async function runCombo(responses, options = {}) {
  execute.mockReset().mockImplementation(async () => ({
    response: responses.shift(), url: "https://mock.invalid/v1/chat/completions", headers: {},
  }));
  const log = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  return handleComboChat({
    body: { model: "combo", messages: [{ role: "user", content: "hello" }], ...options },
    models: ["first", "second"],
    log,
    handleSingleModel: async (body, model) => {
      const result = await handleChatCore({
        body, modelInfo: { provider: "openai-compatible-chat-test", model },
        credentials: { apiKey: "test", providerSpecificData: {} },
        clientRawRequest: { endpoint: "/v1/chat/completions", headers: { accept: "*/*" }, body },
        connectionId: "test", log,
      });
      return result.response;
    },
  });
}

function completion(message, finish_reason) {
  return Response.json({
    id: "chatcmpl-test", object: "chat.completion",
    choices: [{ index: 0, message: { role: "assistant", ...message }, finish_reason }],
  }, { headers: { "content-type": "application/json; charset=utf-8" } });
}

describe("combo chat with a JSON upstream", () => {
  it.each([
    ["text", { content: "success" }, "stop"],
    ["tool call", { content: null, tool_calls: [{ id: "call_1", type: "function", function: { name: "test", arguments: "{}" } }] }, "tool_calls"],
  ])("keeps the first %s as valid JSON when stream is omitted", async (_, message, finish) => {
    const result = await runCombo([completion(message, finish), new Response(null, { status: 429 })]);
    expect(execute).toHaveBeenCalledTimes(1);
    expect(result.headers.get("content-type")).toContain("application/json");
    expect((await result.json()).choices[0].message).toMatchObject(message);
  });

  it("still retries an incomplete empty JSON completion", async () => {
    const result = await runCombo([completion({ content: "" }, "incomplete"), completion({ content: "retry" }, "stop")]);
    expect(execute).toHaveBeenCalledTimes(2);
    expect((await result.json()).choices[0].message.content).toBe("retry");
  });

  it("keeps explicit streaming responses as SSE", async () => {
    const stream = new Response('data: {"choices":[{"delta":{"content":"streamed"}}]}\n\ndata: [DONE]\n\n', {
      headers: { "content-type": "text/event-stream" },
    });
    const result = await runCombo([stream], { stream: true });
    expect(execute).toHaveBeenCalledTimes(1);
    expect(result.headers.get("content-type")).toContain("text/event-stream");
    expect(await result.text()).toContain("streamed");
  });
});
