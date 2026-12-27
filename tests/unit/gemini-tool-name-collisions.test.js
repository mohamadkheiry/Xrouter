import { describe, expect, it } from "vitest";
import { openaiToGeminiRequest, openaiToAntigravityRequest } from "../../open-sse/translator/request/openai-to-gemini.js";
import { openaiToVertexRequest } from "../../open-sse/translator/request/openai-to-vertex.js";
import { geminiToOpenAIResponse } from "../../open-sse/translator/response/gemini-to-openai.js";

const prefix = "mcp__" + "x".repeat(59);
const names = [prefix + "_list", prefix + "_read", prefix, "file/read", "file_read"];

function request() {
  const calls = names.map((name, i) => ({
    type: "function", id: "call_" + i, function: { name, arguments: "{}" },
  }));
  return {
    tools: names.map(name => ({ type: "function", function: { name, parameters: { type: "object" } } })),
    messages: [
      { role: "user", content: "Check" },
      { role: "assistant", tool_calls: calls },
      ...calls.map(call => ({ role: "tool", tool_call_id: call.id, content: "ok" })),
    ],
  };
}

describe("Gemini function names", () => {
  it.each([
    ["Gemini", openaiToGeminiRequest], ["Vertex", openaiToVertexRequest],
    ["Antigravity", openaiToAntigravityRequest],
  ])("keeps declarations, calls and results aligned for %s", (_, translate) => {
    const out = translate("gemini-2.5-pro", request(), true, { projectId: "test" });
    const data = out.request || out;
    const ids = data.tools[0].functionDeclarations.map(fn => fn.name);
    expect(new Set(ids).size).toBe(names.length);
    for (const id of ids) expect(id).toMatch(/^[a-zA-Z_][a-zA-Z0-9_.:-]{0,63}$/);
    expect(ids[2]).toBe(prefix);
    expect(ids[4]).toBe("file_read");
    const parts = data.contents.flatMap(turn => turn.parts);
    expect(parts.flatMap(p => p.functionCall ? [p.functionCall.name] : [])).toEqual(ids);
    expect(parts.flatMap(p => p.functionResponse ? [p.functionResponse.name] : [])).toEqual(ids);
    expect(ids.map(name => out._toolNameMap?.get(name) || name)).toEqual(names);
    if (out.request) expect(out.request).not.toHaveProperty("_toolNameMap");
    const chunks = geminiToOpenAIResponse({
      candidates: [{ content: { parts: [{ functionCall: { name: ids[1], args: {} } }] } }],
    }, { toolNameMap: out._toolNameMap });
    const tool = chunks.flatMap(chunk => chunk.choices[0].delta.tool_calls || [])[0];
    expect(tool.function.name).toBe(names[1]);
  });

  it("does not keep a map for legal names in a different request", () => {
    const original = request();
    const out = openaiToGeminiRequest("gemini-2.5-pro", { tools: [original.tools[2]], messages: [] }, false);
    expect(out).not.toHaveProperty("_toolNameMap");
    expect(out.tools[0].functionDeclarations[0].name).toBe(prefix);
  });
});
