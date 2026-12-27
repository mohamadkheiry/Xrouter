// Private, loopback-only launcher. Keep secrets outside the source and build.
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const crypto = require("node:crypto");

const root = path.join(__dirname, "..");
const server = path.join(root, ".next", "standalone", "custom-server.js");
if (!fs.existsSync(server)) throw new Error("Run npm run build before starting Xrouter.");
const base = process.platform === "win32"
  ? path.join(process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming"), "xrouter")
  : path.join(os.homedir(), ".xrouter");
const data = path.resolve(process.env.XROUTER_DATA_DIR || base);
fs.mkdirSync(data, { recursive: true, mode: 0o700 });
const firstLogin = path.join(data, "first-login.txt");
if (!process.env.XROUTER_INITIAL_PASSWORD) {
  try {
    fs.writeFileSync(firstLogin, crypto.randomBytes(18).toString("base64url") + "\n", { flag: "wx", mode: 0o600 });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
}
const initial = process.env.XROUTER_INITIAL_PASSWORD || fs.readFileSync(firstLogin, "utf8").trim();
if (!initial) throw new Error("Set XROUTER_INITIAL_PASSWORD to a nonempty value.");
const port = process.env.XROUTER_PORT || "21128";
if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) throw new Error("Invalid XROUTER_PORT");
Object.assign(process.env, {
  NODE_ENV: "production",
  NEXT_TELEMETRY_DISABLED: "1",
  HOSTNAME: "127.0.0.1",
  PORT: port,
  BASE_URL: "http://127.0.0.1:" + port,
  DATA_DIR: data,
  INITIAL_PASSWORD: initial,
  REQUIRE_API_KEY: "true",
  CLOUD_URL: "",
  NEXT_PUBLIC_CLOUD_URL: "",
});
if (!process.env.XROUTER_INITIAL_PASSWORD) console.log("Initial dashboard password file:", firstLogin);
require(server);
require(path.join(path.dirname(server), "server.js"));
