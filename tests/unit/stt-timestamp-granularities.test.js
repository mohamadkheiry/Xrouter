import { afterEach, expect, it, vi } from "vitest";
import { handleSttCore } from "open-sse/handlers/sttCore.js";
import groq from "open-sse/providers/registry/groq.js";

afterEach(() => vi.unstubAllGlobals());

const field = "timestamp_granularities";
const arrayField = field + "[]";

it.each([
  { name: "word", entries: [[arrayField, "word"]], expected: ["word"] },
  { name: "both levels", entries: [[arrayField, "word"], [arrayField, "segment"]], expected: ["word", "segment"] },
  { name: "mixed spellings", entries: [[field, "segment"], [arrayField, "word"]], expected: ["segment", "word"] },
  { name: "empty values", entries: [[field, ""], [arrayField, new Blob(["bytes"])]], expected: [] },
  { name: "no timestamps", entries: [], expected: [] },
])("forwards Groq timestamp requests in order ($name)", async ({ entries, expected }) => {
  const formData = new FormData();
  formData.set("file", new Blob(["audio"]), "test.wav");
  formData.set("response_format", "verbose_json");
  formData.set("unrelated", "private");
  for (const [key, value] of entries) formData.append(key, value);

  const transcript = { text: "Hello" };
  if (expected.includes("word")) transcript.words = [{ word: "Hello", start: 0, end: 0.5 }];
  const send = vi.fn(async () => Response.json(transcript));
  vi.stubGlobal("fetch", send);
  const result = await handleSttCore({
    provider: "groq", model: "whisper-large-v3", sttConfig: groq.sttConfig,
    credentials: { apiKey: "fixture" }, formData,
  });

  expect(send).toHaveBeenCalledOnce();
  const { body } = send.mock.calls[0][1];
  expect(body.getAll(arrayField)).toEqual(expected);
  expect(body.has(field)).toBe(false);
  expect(body.has("unrelated")).toBe(false);
  expect(body.get("response_format")).toBe("verbose_json");
  expect(await result.response.json()).toEqual(transcript);
});
