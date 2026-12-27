import { describe, expect, it } from "vitest";
import { openaiToKiroRequest } from "../../open-sse/translator/request/openai-to-kiro.js";
import { claudeToKiroRequest } from "../../open-sse/translator/request/claude-to-kiro.js";
import { buildKiroAdditionalModelRequestFieldsForModel as fields } from "../../open-sse/config/kiroConstants.js";

const model = "claude-sonnet-5.5";
const messages = [{ role: "user", content: "Hello" }];

describe("Kiro Sonnet 5.5 adaptive thinking", () => {
  it.each([model, model + "-thinking", "claude-sonnet-5-5-agentic"])(
    "converts Chat Completions effort to adaptive fields for %s", (id) => {
      const request = openaiToKiroRequest(id, { messages, reasoning_effort: "high" }, true, {});
      expect(request.additionalModelRequestFields).toEqual({
        thinking: { type: "adaptive" }, output_config: { effort: "high" },
      });
    },
  );

  it("uses adaptive thinking for a Claude budget without inventing a tier", () => {
    const thinking = { type: "enabled", budget_tokens: 8192 };
    const request = claudeToKiroRequest(model, { messages, thinking }, true, {});
    expect(request.additionalModelRequestFields).toEqual({ thinking: { type: "adaptive" } });
    expect(thinking).toEqual({ type: "enabled", budget_tokens: 8192 });
  });

  it("keeps the explicit native effort over injected effort", () => {
    expect(fields({ output_config: { effort: "low" }, reasoning_effort: "high" }, model))
      .toEqual({ thinking: { type: "adaptive" }, output_config: { effort: "low" } });
  });

  it.each([{}, { thinking: { type: "disabled" } }, { reasoning_effort: "none" }])(
    "does not force thinking for %j", (body) => {
      expect(fields(body, model)).toBeUndefined();
    },
  );

  it.each(["claude-sonnet-5", "claude-opus-5.5"])("retains budget thinking for %s", (id) => {
    expect(fields({ reasoning_effort: "high" }, id)?.thinking).toMatchObject({
      type: "enabled", budget_tokens: 24576,
    });
  });
});
