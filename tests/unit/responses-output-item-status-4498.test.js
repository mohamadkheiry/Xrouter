import { describe, expect, it } from "vitest";
import { FORMATS } from "../../open-sse/translator/formats.js";
import { initState } from "../../open-sse/translator/index.js";
import { openaiToOpenAIResponsesResponse } from "../../open-sse/translator/response/openai-responses.js";

describe("Responses output item status (#4498)", () => {
  it.each([
    ["message", { content: "Hello" }],
    ["reasoning", { reasoning_content: "Thinking" }],
    ["function_call", { tool_calls: [{ index: 0, id: "call_1", function: { name: "read", arguments: "{}" } }] }],
    ["custom_tool_call", { tool_calls: [{ index: 0, id: "call_2", function: { name: "edit", arguments: '{"input":"patch"}' } }] }],
  ])("marks %s in progress when added and completed in both final outputs", (type, delta) => {
    const state = initState(FORMATS.OPENAI_RESPONSES);
    state.targetFormat = FORMATS.OPENAI;
    state.customToolNames = new Set(["edit"]);
    const chunks = [
      { id: "chatcmpl-1", choices: [{ index: 0, delta }] },
      { choices: [{ index: 0, delta: {}, finish_reason: delta.tool_calls ? "tool_calls" : "stop" }] },
      null,
    ];
    const events = chunks.flatMap(chunk => openaiToOpenAIResponsesResponse(chunk, state));
    const added = events.find(e => e.event === "response.output_item.added").data.item;
    const done = events.find(e => e.event === "response.output_item.done").data.item;
    const completed = events.find(e => e.event === "response.completed").data.response;

    expect(added).toMatchObject({ type, status: "in_progress" });
    expect(done).toMatchObject({ type, id: added.id, status: "completed" });
    expect(completed.output).toEqual([done]);
  });
});
