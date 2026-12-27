// Templates only. Never read or embed account credentials.
const prompt = "Explain how wind turbines work.";
const messages = [{ role: "user", content: prompt }];
const model = "<provider/model>";
export const endpoints = [
  ["Models", "GET", "/v1/models"],
  ["Chat Completions", "POST", "/v1/chat/completions", { model, messages, stream: true }],
  ["Responses", "POST", "/v1/responses", { model, input: prompt }],
  ["Input tokens", "POST", "/v1/responses/input_tokens", { model, input: prompt }],
  ["Anthropic Messages", "POST", "/v1/messages", { model, messages, max_tokens: 300 }],
  ["Gemini embeddings", "POST", "/v1beta/models/gemini-embedding-001:embedContent", { content: { parts: [{ text: prompt }] } }],
  ["Gemini countTokens", "POST", "/v1beta/models/gemini-2.5-flash:countTokens", { contents: [{ parts: [{ text: prompt }] }] }],
  ["Embeddings", "POST", "/v1/embeddings", { model, input: prompt }],
  ["Images", "POST", "/v1/images/generations", { model, prompt: "A wind farm at sunrise" }],
  ["Speech", "POST", "/v1/audio/speech", { model, input: prompt, voice: "<voice>", response_format: "mp3" }],
  ["DeepSeek Search", "POST", "/v1/search", { provider: "deepseek", query: "wind energy" }],
  ["Mistral FIM", "POST", "/v1/fim/completions", { model: "mistral/codestral-latest", prompt: "function sum(a,b) {", suffix: "}" }],
  ["Moderations", "POST", "/v1/moderations", { model, input: prompt }],
  ["Rerank", "POST", "/v1/rerank", { model, query: "wind", documents: ["Wind turbine", "Solar panel"] }],
  ["OpenAI Realtime", "WS", "/v1/realtime?model=gpt-realtime"],
  ["Gemini Live", "WS", "/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent"],
].map(([label, method, path, body]) => ({ label, method, path, body }));

export function buildTemplate(endpoint, origin) {
  const { path, method, body } = endpoint;
  const url = new URL(path, origin);
  if (method === "WS") {
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return { url: url.href, sample: [
      'import WebSocket from "ws";',
      'const socket = new WebSocket(' + JSON.stringify(url.href) + ', {',
      '  headers: { Authorization: "Bearer " + process.env.XROUTER_API_KEY }',
      '});',
      'socket.on("message", data => console.log(data.toString()));',
    ].join("\n") };
  }
  const lines = [
    "curl -sS " + JSON.stringify(url.href),
    '-H "Authorization: Bearer $XROUTER_API_KEY"',
  ];
  if (body) lines.push('-H "Content-Type: application/json"', "--data '" + JSON.stringify(body, null, 2) + "'");
  if (path === "/v1/audio/speech") lines.push("--output speech.mp3");
  return { url: url.href, sample: lines.join(" \\" + "\n  ") };
}
