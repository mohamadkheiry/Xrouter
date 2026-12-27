import { describe, expect, it } from "vitest";
import { openaiToOpenAIResponsesRequest } from "../../open-sse/translator/request/openai-responses.js";
import { OpenCodeGoExecutor } from "../../open-sse/executors/opencode-go.js";

const model = "muse-spark-1.3-contributor";
const executor = new OpenCodeGoExecutor();
const tool = (name) => ({ type: "function", function: { name } });

function translate(options) {
  return openaiToOpenAIResponsesRequest(model, {
    messages: [{ role: "user", content: "Call ping." }],
    tools: [tool("ping"), tool("read")],
    ...options,
  }, true, {});
}

describe("Chat to Responses tool choice (#5718)", () => {
  it.each(["required", "none", "auto"])("preserves %s and accepts its shorthand", (mode) => {
    for (const choice of [mode, { type: mode }]) {
      const out = translate({ tool_choice: choice });
      expect(out.tool_choice).toBe(mode);
      expect(executor.transformRequest(model, out).tool_choice).toBe(mode);
    }
  });

  it.each(["ping", " " + "x".repeat(130)])("uses the same flat name as the selected declaration %#", (name) => {
    const out = translate({ tools: [tool("read"), tool(name)], tool_choice: tool(name) });
    const expected = { type: "function", name: out.tools[1].name };
    expect(out.tool_choice).toEqual(expected);
    expect(executor.transformRequest(model, out).tool_choice).toEqual(expected);
  });

  it("does not invent a choice", () => {
    const out = translate();
    expect(out).not.toHaveProperty("tool_choice");
    expect(executor.transformRequest(model, out)).not.toHaveProperty("tool_choice");
  });

  it("passes through Responses choices", () => {
    for (const choice of [{ type: "function", name: "ping" }, { type: "web_search" }]) {
      expect(translate({ tool_choice: choice }).tool_choice).toEqual(choice);
    }
  });

  it("flattens the selector when the Chat endpoint receives Responses input", () => {
    const out = translate({ input: "Call ping.", tool_choice: tool("ping") });
    expect(out.tool_choice).toEqual({ type: "function", name: "ping" });
  });

  it("normalizes a native request with a nested choice even when translation is skipped", () => {
    const out = executor.transformRequest(model, {
      input: "Call ping.", tools: [tool("ping")], tool_choice: tool("ping"),
    });
    expect(out.tool_choice).toEqual({ type: "function", name: "ping" });
  });

  it("removes a reference to a missing function after filtering the tool list", () => {
    const out = executor.transformRequest(model, {
      input: "Call ping.", tools: [tool("read")], tool_choice: tool("ping"),
    });
    expect(out).not.toHaveProperty("tool_choice");
  });
});
