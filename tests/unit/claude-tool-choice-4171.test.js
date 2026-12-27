import { describe, expect, it } from "vitest";
import "../translator/registerAll.js";
import { translateRequest } from "../../open-sse/translator/index.js";
import { FORMATS } from "../../open-sse/translator/formats.js";

const fn = (name) => ({ type: "function", function: { name } });
const allowed = (mode, ...names) => ({
  type: "allowed_tools", allowed_tools: { mode, tools: names.map(fn) },
});
const toClaude = (options, model = "claude-sonnet-4.5") =>
  translateRequest(FORMATS.OPENAI, FORMATS.CLAUDE, model, {
    messages: [{ role: "user", content: "Hello" }],
    tools: [fn("read"), fn("write"), fn("list")],
    ...options,
  }, false, null, "anthropic-compatible-x");
const toChat = (tool_choice) =>
  translateRequest(FORMATS.CLAUDE, FORMATS.OPENAI, "m", {
    messages: [{ role: "user", content: "Hello" }],
    tools: [{ name: "read", input_schema: { type: "object", properties: {} } }],
    tool_choice,
  }, false, null, "openai");

describe("Claude and Chat tool restrictions (#4171)", () => {
  it("keeps none without adding a parallel flag to Claude none", () => {
    expect(toClaude({ tool_choice: "none", parallel_tool_calls: false }).tool_choice)
      .toEqual({ type: "none" });
  });

  it("keeps a Claude prohibition in Chat", () => {
    expect(toChat({ type: "none" }).tool_choice).toBe("none");
  });

  it.each([
    [undefined, { type: "auto" }],
    ["required", { type: "any" }],
    [fn("read"), { type: "tool", name: "read" }],
  ])("restricts parallel calls for Chat choice %#", (tool_choice, choice) => {
    expect(toClaude({ tool_choice, parallel_tool_calls: false }).tool_choice)
      .toEqual({ ...choice, disable_parallel_tool_use: true });
  });

  it("does not invent a choice if no tools are declared", () => {
    expect(toClaude({ tools: [], parallel_tool_calls: false }).tool_choice).toBeUndefined();
  });

  it.each([
    [{ type: "auto" }, "auto"],
    [{ type: "any" }, "required"],
    [{ type: "tool", name: "read" }, fn("read")],
  ])("restricts parallel calls for Claude choice %#", (choice, expected) => {
    expect(toChat({ ...choice, disable_parallel_tool_use: true }))
      .toMatchObject({ tool_choice: expected, parallel_tool_calls: false });
    expect(toChat(choice).parallel_tool_calls).toBeUndefined();
  });

  it.each([
    ["auto", ["read"], { type: "auto" }],
    ["required", ["read"], { type: "tool", name: "read" }],
    ["required", ["read", "list"], { type: "any" }],
  ])("keeps only the selected functions and preserves the mode %#", (mode, names, expected) => {
    const out = toClaude({ tool_choice: allowed(mode, ...names), parallel_tool_calls: false });
    expect(out.tools.map(tool => tool.name)).toEqual(names);
    expect(out.tool_choice).toEqual({ ...expected, disable_parallel_tool_use: true });
    expect(out._toolNameMap.has("write")).toBe(false);
  });

  it.each([
    allowed("auto", "missing"),
    allowed("required", "missing"),
    { type: "allowed_tools", allowed_tools: { mode: "auto" } },
  ])("exposes no tools for unmatched or malformed lists %#", (tool_choice) => {
    const out = toClaude({ tool_choice, parallel_tool_calls: false });
    expect(out.tools).toBeUndefined();
    expect(out.tool_choice).toBeUndefined();
  });

  it("does not grant a built-in tool with the same name as a permitted function", () => {
    const out = toClaude({
      tools: [{ type: "web_search_20250305", name: "read" }, fn("read"), fn("write")],
      tool_choice: allowed("auto", "read"),
    });
    expect(out.tools).toHaveLength(1);
    expect(out.tools[0].input_schema).toBeDefined();
  });

  it("keeps the subset even when the model cannot force a tool", () => {
    const out = toClaude({
      tool_choice: allowed("required", "read"), parallel_tool_calls: false,
    }, "claude-opus-5-5");
    expect(out.tools.map(tool => tool.name)).toEqual(["read"]);
    expect(out.tool_choice).toEqual({ type: "auto", disable_parallel_tool_use: true });
  });
});
