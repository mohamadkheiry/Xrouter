// Run from the project root after npm run build. All requests stay on loopback.
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { randomUUID } = require("node:crypto");
const { once } = require("node:events");
const { setTimeout: delay } = require("node:timers/promises");

const listen = async server => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server.address().port;
};

async function main() {
  let upstreamCalls = 0;
  const mock = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = JSON.parse(Buffer.concat(chunks).toString());
    assert.equal(req.url, "/v1/chat/completions");
    assert.equal(req.headers.authorization, "Bearer fixture-upstream");
    assert.equal(body.model, "echo");
    upstreamCalls++;
    const token = "local-reply";
    const base = { id: "chatcmpl-fixture", model: "echo", created: 1 };
    if (body.stream) {
      res.writeHead(200, { "Content-Type": "text/event-stream" });
      const chunk = { ...base, object: "chat.completion.chunk", choices: [
        { index: 0, delta: { role: "assistant", content: token }, finish_reason: null },
      ] };
      res.write("data: " + JSON.stringify(chunk) + "\n\n");
      chunk.choices = [{ index: 0, delta: {}, finish_reason: "stop" }];
      res.end("data: " + JSON.stringify(chunk) + "\n\ndata: [DONE]\n\n");
    } else {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ...base, object: "chat.completion", choices: [
        { index: 0, message: { role: "assistant", content: token }, finish_reason: "stop" },
      ], usage: { prompt_tokens: 3, completion_tokens: 2, total_tokens: 5 } }));
    }
  });
  const mockPort = await listen(mock);
  const probe = http.createServer();
  const port = await listen(probe);
  await new Promise(resolve => probe.close(resolve));
  const origin = "http://127.0.0.1:" + port;
  const password = randomUUID();
  process.env.XROUTER_INITIAL_PASSWORD = password;
  process.env.XROUTER_PORT = String(port);
  process.env.XROUTER_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "xrouter-fixture-"));
  require("../scripts/start-xrouter.cjs");

  async function send(route, body, extraHeaders = {}, method = body ? "POST" : "GET") {
    return fetch(origin + route, {
      method, headers: { "Content-Type": "application/json", ...extraHeaders },
      body: body && JSON.stringify(body), signal: AbortSignal.timeout(30000),
    });
  }
  for (let i = 0; i < 50; i++) {
    if (await send("/api/health").then(r => r.ok, () => false)) break;
    await delay(200);
  }
  const login = await send("/api/auth/login", { password });
  assert.equal(login.status, 200);
  const cookie = login.headers.get("set-cookie").split(";")[0];
  assert.ok(cookie.startsWith("xrouter_auth_token="));
  const admin = { cookie };
  const status = await (await send("/api/auth/status", null, admin)).json();
  assert.ok(status.hasPassword && status.authenticated);
  const { node } = await (await send("/api/provider-nodes", {
    name: "Local fixture", prefix: "fixture", apiType: "chat",
    baseUrl: "http://127.0.0.1:" + mockPort + "/v1",
  }, admin)).json();
  const connection = await send("/api/providers", {
    provider: node.id, apiKey: "fixture-upstream", name: "Mock", testStatus: "active",
  }, admin);
  assert.ok(connection.ok);
  const key = await (await send("/api/keys", { name: "Local only" }, admin)).json();
  assert.ok(key.key);
  const prompt = { model: "fixture/echo", messages: [{ role: "user", content: "Hi" }] };
  const route = "/v1/chat/completions";
  assert.equal((await send(route, prompt)).status, 401);
  assert.equal(upstreamCalls, 0);
  const headers = { Authorization: "Bearer " + key.key };
  for (const stream of [false, true]) {
    const response = await send(route, { ...prompt, stream }, headers);
    assert.equal(response.status, 200);
    if (stream) {
      const events = await response.text();
      assert.ok(events.includes("local-reply") && events.includes("[DONE]"));
    } else {
      assert.equal((await response.json()).choices[0].message.content, "local-reply");
    }
  }
  assert.equal(upstreamCalls, 2);
  const passwordChange = await send("/api/settings", {
    currentPassword: password, newPassword: randomUUID(),
  }, admin, "PATCH");
  assert.ok(passwordChange.ok);
  console.log("PASS auth, key enforcement, isolated upstream, JSON, SSE, password rotation");
}
main().then(() => process.exit(0), err => {
  console.error(err.name, err.message, err.stack?.split("\n").find(line => line.includes("xrouter-loopback.cjs")));
  process.exit(1);
});
