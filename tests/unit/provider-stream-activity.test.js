import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/usageDb.js", () => ({
  appendRequestLog: vi.fn(async () => {}),
  saveRequestDetail: vi.fn(async () => {}),
  saveRequestUsage: vi.fn(async () => {}),
}));

import { FORMATS } from "../../open-sse/translator/formats.js";
import { createSSEStream } from "../../open-sse/utils/stream.js";
import { createStreamController } from "../../open-sse/utils/streamHandler.js";
import { handleForcedSSEToJson } from "../../open-sse/handlers/chatCore/sseToJsonHandler.js";
import { handleNonStreamingResponse } from "../../open-sse/handlers/chatCore/nonStreamingHandler.js";

describe("provider activity on HTTP 200 failures", () => {
  it.each([
    ["passthrough", FORMATS.OPENAI, 'data: {"error":{"message":"failed"}}\n\ndata: [DONE]\n\n'],
    ["passthrough", FORMATS.CLAUDE, 'event: error\ndata: {"type":"error","error":{"message":"failed"}}\n\n'],
    ["passthrough", FORMATS.OPENAI_RESPONSES, 'data: {"type":"response.failed"}\n\n'],
    ["translate", FORMATS.OPENAI_RESPONSES, 'event: response.failed\ndata: {"response":{"status":"failed"}}\n\n'],
    ["translate", FORMATS.OPENAI_RESPONSES, "data: [DONE]\n\n"],
    ["translate", FORMATS.OPENAI_RESPONSES, ""],
  ])("marks %s %s failures before normal stream cleanup (#%#)", async (mode, format, raw) => {
    const onTerminal = vi.fn();
    const stream = createSSEStream({ mode, sourceFormat: format, targetFormat: format, onTerminal });
    await new Response(new Response(raw).body.pipeThrough(stream)).text();
    expect(onTerminal).toHaveBeenCalledExactlyOnceWith(true);
  });

  it.each([
    ["error", true],
    ["response.failed", true],
    ["message", false],
    ["error\n", false], // An empty event must not affect the following message.
  ])("preserves a passthrough %s frame and reads its event across chunks", async (event, failed) => {
    const onTerminal = vi.fn();
    const stream = createSSEStream({ mode: "passthrough", sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.OPENAI, onTerminal });
    const frames = ["event: " + event + "\n", 'data: {"message":"status"}\n\ndata: [DONE]\n\n'];
    const body = new ReadableStream({
      start(controller) {
        for (const frame of frames) controller.enqueue(new TextEncoder().encode(frame));
        controller.close();
      },
    });
    const text = await new Response(body.pipeThrough(stream)).text();
    expect(text).toContain(frames.join(""));
    expect(onTerminal).toHaveBeenCalledExactlyOnceWith(failed);
  });

  it("reports success only once for a completed response followed by [DONE] and EOF", async () => {
    const onTerminal = vi.fn();
    const format = FORMATS.OPENAI_RESPONSES;
    const stream = createSSEStream({ sourceFormat: format, targetFormat: format, onTerminal });
    const raw = 'event: response.completed\ndata: {"type":"response.completed"}\n\ndata: [DONE]\n\n';
    const text = await new Response(new Response(raw).body.pipeThrough(stream)).text();
    expect(text).toContain("response.completed");
    expect(onTerminal).toHaveBeenCalledExactlyOnceWith(false);
  });

  it.each([handleForcedSSEToJson, handleNonStreamingResponse])("marks buffered SSE errors (#%#)", async (handler) => {
    const trackDone = vi.fn();
    const providerResponse = new Response('data: {"error":{"message":"failed"}}\n\n', {
      headers: { "content-type": "text/event-stream" },
    });
    const result = await handler({
      providerResponse, provider: "openai", sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.OPENAI,
      body: {}, appendLog: vi.fn(), trackDone,
    });
    expect(result.success).toBe(false);
    expect(trackDone).toHaveBeenCalledExactlyOnceWith(true);
  });

  it("distinguishes upstream errors from client cancellation", () => {
    const onFinish = vi.fn();
    const options = { onFinish, log: { errorLine: vi.fn() } };
    const failed = createStreamController(options);
    failed.handleError(new Error("stream stall timeout"));
    failed.handleComplete();
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(true);
    onFinish.mockClear();
    createStreamController(options).handleDisconnect();
    expect(onFinish).toHaveBeenCalledOnce();
    expect(onFinish.mock.calls[0][0]).toBeFalsy();
  });
});
