const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const net = require("node:net");
const { spawnSync } = require("node:child_process");
const { __test__: connect } = require("../src/cli/commands/connect");
const pkg = require("../package.json");

const cliDir = path.resolve(__dirname, "..");

function sandbox(t) {
  const dir = fs.mkdtempSync(path.join(__dirname, ".xrouter-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function run(dir, args, entry = path.join(cliDir, "cli.js")) {
  const result = spawnSync(process.execPath, [entry, ...args], {
    cwd: dir,
    windowsHide: true,
    timeout: 60000,
    encoding: "utf8",
    env: {
      ...process.env,
      DATA_DIR: path.join(dir, "data"),
      APPDATA: dir,
      HOME: dir,
      USERPROFILE: dir,
      npm_config_offline: "true",
    },
  });
  assert.ifError(result.error);
  return result;
}

test("private Xrouter CLI help, version and command help need no runtime setup", (t) => {
  const dir = sandbox(t);
  assert.equal(pkg.private, true);
  assert.equal(pkg.bin.xrouter, "./cli.js");
  assert.equal(run(dir, ["--version"]).stdout.trim(), pkg.version);
  for (const command of [[], ["connect"], ["show"], ["xai", "video"]]) {
    const result = run(dir, [...command, "--help"]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Usage: xrouter/);
    if (!command.length) {
      assert.match(result.stdout, /default: 21128/);
      assert.match(result.stdout, /default: 127\.0\.0\.1/);
    }
  }
  assert.deepEqual(fs.readdirSync(dir), []);
});

test("remote login uses only the Xrouter dashboard cookie", () => {
  const h = new Headers();
  h.append("set-cookie", "auth_token=other; Path=/");
  assert.equal(connect.extractAuthCookie(h), null);
  h.append("set-cookie", "xrouter_auth_token=example; Path=/");
  assert.equal(connect.extractAuthCookie(h), "xrouter_auth_token=example");
});

function launcherFixture(t) {
  const dir = sandbox(t);
  for (const file of ["cli.js", "package.json", "src/cli/utils/launcherProcess.js",
    "hooks/sqliteRuntime.js", "hooks/trayRuntime.js"]) {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.copyFileSync(path.join(cliDir, file), path.join(dir, file));
  }
  fs.mkdirSync(path.join(dir, "app"));
  return dir;
}

test("a busy local port is left alone, and no server or setup is started", async (t) => {
  const dir = launcherFixture(t);
  fs.writeFileSync(path.join(dir, "app", "server.js"), "throw new Error('unexpected launch');");
  const server = net.createServer((socket) => socket.end());
  t.after(() => server.close());
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const result = run(dir, ["--no-browser", "--port", String(server.address().port)],
    path.join(dir, "cli.js"));
  assert.equal(result.status, 1, result.stdout);
  assert.match(result.stderr, /already in use/);
  assert.equal(server.listening, true);
  assert.equal(fs.existsSync(path.join(dir, "data")), false);
});

test("headless startup passes isolated settings to the server and cleans up its PID", async (t) => {
  const dir = launcherFixture(t);
  fs.appendFileSync(path.join(dir, "hooks", "sqliteRuntime.js"),
    "\nmodule.exports.ensureSqliteRuntime = () => {};\n");
  fs.writeFileSync(path.join(dir, "app", "custom-server.js"), `
    const { HOSTNAME, DATA_DIR, PORT, NEXT_TELEMETRY_DISABLED } = process.env;
    console.log(JSON.stringify({ HOSTNAME, DATA_DIR, PORT, NEXT_TELEMETRY_DISABLED }));
  `);
  const server = net.createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const port = String(server.address().port);
  await new Promise((resolve) => server.close(resolve));
  const result = run(dir, ["--no-browser", "--log", "--port", port], path.join(dir, "cli.js"));
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout.trim()), {
    HOSTNAME: "127.0.0.1", PORT: port, DATA_DIR: path.join(dir, "data"), NEXT_TELEMETRY_DISABLED: "1",
  });
  assert.equal(fs.existsSync(path.join(dir, "data", "launcher.pid")), false);
});
