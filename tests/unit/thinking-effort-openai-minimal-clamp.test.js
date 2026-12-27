import { describe, expect, it } from "vitest";
import { applyThinking } from "../../open-sse/translator/concerns/thinkingUnified.js";
import { FORMATS } from "../../open-sse/translator/formats.js";

describe("OpenAI reasoning effort floor", () => {
  const provider = "openai-compatible-test";
  const model = "gemini-4-hydrogen";

  it.each(["none", "minimal"])("uses low for %s on always-on Gemini 4 over Chat", (effort) => {
    const body = applyThinking(FORMATS.OPENAI, model, { reasoning_effort: effort }, provider);
    expect(body).toEqual({ reasoning_effort: "low" });
  });

  it("uses the same floor on a transport with nested Responses effort", () => {
    const body = applyThinking(FORMATS.OPENAI_RESPONSES, model, { reasoning: { effort: "none" } }, "opencode-go");
    expect(body).toEqual({ reasoning: { effort: "low", summary: "auto" } });
  });

  it("keeps minimal on models that support it", () => {
    const body = applyThinking(FORMATS.OPENAI, "gpt-5", { reasoning_effort: "minimal" }, provider);
    expect(body.reasoning_effort).toBe("minimal");
  });

  it("leaves an unspecified effort unset", () => {
    const body = applyThinking(FORMATS.OPENAI, model, { response_format: { type: "json_schema" } }, provider);
    expect(body).toEqual({ response_format: { type: "json_schema" } });
  });
});
