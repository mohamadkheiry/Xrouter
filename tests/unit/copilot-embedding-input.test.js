import { describe, expect, it } from "vitest";
import github from "../../open-sse/handlers/embeddingProviders/github.js";
import createOpenAIEmbeddingAdapter from "../../open-sse/handlers/embeddingProviders/openai.js";

const model = "text-embedding-3-small";

describe("Copilot embeddings input", () => {
  it("wraps a single text without changing options or the caller's input", () => {
    const options = Object.freeze({ input: "hello", encoding_format: "float", dimensions: "256" });
    expect(github.buildBody(model, options)).toEqual({
      model, input: ["hello"], encoding_format: "float", dimensions: 256,
    });
  });

  it("keeps a batch flat and ordered", () => {
    const input = ["one", "two"];
    expect(github.buildBody(model, { input })).toEqual({ model, input });
  });

  it("keeps scalar input for other OpenAI-compatible providers", () => {
    const openai = createOpenAIEmbeddingAdapter("openai");
    expect(openai.buildBody(model, { input: "hello" })).toEqual({ model, input: "hello" });
  });
});
