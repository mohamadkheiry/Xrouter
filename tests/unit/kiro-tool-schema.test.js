import { describe, expect, it } from "vitest";
import { normalizeKiroToolSpecs } from "../../open-sse/translator/concerns/kiroConversation.js";

function normalizedSchema(tool) {
  const { specs } = normalizeKiroToolSpecs([tool]);
  return specs[0].toolSpecification.inputSchema.json;
}

describe("Kiro tool schema normalization", () => {
  it("keeps a required parameter named additionalProperties while removing the keyword", () => {
    const schema = {
      type: "object",
      properties: { additionalProperties: { type: "string" } },
      required: ["additionalProperties"],
    };
    const tool = { name: "demo", input_schema: { ...schema, additionalProperties: false } };

    expect(normalizedSchema(tool)).toEqual(schema);
    expect(tool.input_schema.additionalProperties).toBe(false);
  });

  it("cleans nested schemas without rewriting names or literal data", () => {
    const literal = { additionalProperties: true, required: [] };
    const parameters = {
      type: "object",
      $defs: { additionalProperties: { type: "object", ...literal } },
      properties: {
        items: { type: "array", items: { anyOf: [{ type: "object", ...literal }] } },
        example: { default: literal, const: literal, enum: [literal], examples: [literal] },
      },
    };
    const result = normalizedSchema({ function: { name: "demo", parameters } });

    expect(result.$defs).toEqual({ additionalProperties: { type: "object" } });
    expect(result.properties.items.items.anyOf).toEqual([{ type: "object" }]);
    expect(result.properties.example).toEqual(parameters.properties.example);
    expect(parameters.$defs.additionalProperties.additionalProperties).toBe(true);
  });
});
