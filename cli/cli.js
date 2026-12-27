#!/usr/bin/env node

const { spawn, exec, execSync } = require("child_process");
const path = require("path");
const fs = require("fs");
const net = require("net");
const os = require("os");

// Poll until the server accepts TCP connections on port, or timeout — avoids blind fixed waits.
function waitServerReady(port, { timeoutMs = 15000, intervalMs = 150 } = {}) {
  const deadline = Date.now() + timeoutMs;
  return new Promise((resolve) => {
    const tryConnect = () => {
      const socket = net.connect({ host: getProbeHost(), port }, () => {
        socket.destroy();
        resolve(true);
      });
      socket.on("error", () => {
        socket.destroy();
        if (Date.now() >= deadline) return resolve(false);
        setTimeout(tryConnect, intervalMs);
      });
    };
    tryConnect();
  });
}

// Native spinner - no external dependency
function createSpinner(text) {
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  let i = 0;
  let interval = null;
  let currentText = text;
  return {
    start() {
      if (process.stdout.isTTY) {
        process.stdout.write(`\r${frames[0]} ${currentText}`);
        interval = setInterval(() => {
          process.stdout.write(`\r${frames[i++ % frames.length]} ${currentText}`);
        }, 80);
      }
      return this;
    },
    stop() {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
      if (process.stdout.isTTY) {
        process.stdout.write("\r\x1b[K");
      }
    },
    succeed(msg) {
      this.stop();
      console.log(`✅ ${msg}`);
    },
    fail(msg) {
      this.stop();
      console.log(`❌ ${msg}`);
    }
  };
}

const pkg = require("./package.json");
const {
  getPidFilePath,
  writePidRecord,
  readPidRecord,
  removePidRecordIfOwner,
  isPidAlive,
  isPortInUse,
  waitForPortFree,
} = require("./src/cli/utils/launcherProcess");
const { ensureSqliteRuntime, buildEnvWithRuntime, getDataDir } = require("./hooks/sqliteRuntime");
const { ensureTrayRuntime } = require("./hooks/trayRuntime");
const args = process.argv.slice(2);

// Subcommands (`xrouter xai video …`) run against an already-running gateway
// and bypass the launcher flow (no runtime self-heal, no server spawn).
if (args[0] === "xai" && args[1] === "video") {
  const { run } = require("./src/cli/commands/xaiVideo");
  run(args.slice(2))
    .then((code) => process.exit(code))
    .catch((err) => {
      console.error(`❌ ${err?.message || err}`);
      process.exit(1);
    });
  return;
}

// `xrouter connect <url>` configures local CLI tools against a remote server, and
// `xrouter show` prints what they're currently set to — no local server, no
// runtime deps. Usable via `node cli.js …`.
if (args[0] === "connect" || args[0] === "show") {
  const { run } = require(args[0] === "show" ? "./src/cli/commands/show" : "./src/cli/commands/connect");
  run(args.slice(1))
    .then((code) => process.exit(code))
    .catch((err) => {
      console.error(`❌ ${err?.message || err}`);
      process.exit(1);
    });
  return;
}

const APP_NAME = pkg.name;
const DEFAULT_PORT = 21128;
const DEFAULT_HOST = "127.0.0.1";

// First non-internal IPv4 — the address remote peers actually reach when bound to 0.0.0.0.
function getLanIp() {
  for (const ifaces of Object.values(os.networkInterfaces())) {
    for (const i of ifaces || []) {
      if (i.family === "IPv4" && !i.internal) return i.address;
    }
  }
  return null;
}

function getProbeHost() {
  if (host === "0.0.0.0") return "127.0.0.1";
  if (host === "::") return "::1";
  return host;
}

function getDisplayHost() {
  const localHost = getProbeHost();
  return net.isIPv6(localHost) ? `[${localHost}]` : localHost;
}

// Parse arguments
let port = DEFAULT_PORT;
let host = DEFAULT_HOST;
let noBrowser = false;
let showLog = false;
let trayMode = false;

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--port" || args[i] === "-p") {
    port = Number(args[i + 1]);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      console.error("Choose a port between 1 and 65535.");
      process.exit(1);
    }
    i++;
  } else if (args[i] === "--host" || args[i] === "-H") {
    host = args[i + 1];
    if (!host || (!net.isIP(host) && !/^[a-z0-9][a-z0-9.-]*$/i.test(host))) {
      console.error("Enter a host name or IP address.");
      process.exit(1);
    }
    i++;
  } else if (args[i] === "--no-browser" || args[i] === "-n") {
    noBrowser = true;
  } else if (args[i] === "--log" || args[i] === "-l") {
    showLog = true;
  } else if (args[i] === "--skip-update") {
    continue; // Accepted for older startup scripts. Updates are always manual.
  } else if (args[i] === "--tray" || args[i] === "-t") {
    trayMode = true;
    process.env.TRAY_MODE = "1";
  } else if (args[i] === "--help" || args[i] === "-h") {
    console.log(`
Usage: ${APP_NAME} [options]

Options:
  -p, --port <port>   Port to run the server (default: ${DEFAULT_PORT})
  -H, --host <host>   Host to bind (default: ${DEFAULT_HOST})
  -n, --no-browser    Run without browser or interactive menu
  -l, --log           Show server logs (default: hidden)
  -t, --tray          Run in system tray mode (background)
  -h, --help          Show this help message
  -v, --version       Show version

Commands:
  connect <server-url> Configure CLI tools for a remote Xrouter server
                      (xrouter connect http://host:21128)
  show [tool…]        Show each CLI tool's current xrouter config and models
                      (e.g. xrouter show claude)
  xai video --prompt "..." --output video.mp4
                      Generate a Grok Imagine video via the running gateway
                      (see: ${APP_NAME} xai video --help)
`);
    process.exit(0);
  } else if (args[i] === "--version" || args[i] === "-v") {
    console.log(pkg.version);
    process.exit(0);
  } else {
    console.error(`Unknown option: ${args[i]}. Run xrouter --help.`);
    process.exit(1);
  }
}

const RUNTIME = process.execPath;
const dataDir = getDataDir();

// Kill PID from file (best-effort, removes file after)
function killByPidFile(pidFile) {
  try {
    if (!fs.existsSync(pidFile)) return;
    const pid = parseInt(fs.readFileSync(pidFile, "utf8").trim(), 10);
    if (!Number.isSafeInteger(pid) || pid <= 1 || pid === process.pid) return;
    try {
      if (process.platform === "win32") {
        execSync(`taskkill /F /T /PID ${pid}`, { stdio: "ignore", windowsHide: true, timeout: 3000 });
      } else {
        process.kill(pid, "SIGKILL");
      }
    } catch { }
    try { fs.unlinkSync(pidFile); } catch { }
  } catch { }
}

// Kill tunnel processes (cloudflared/tailscale) by their PID files
function killTunnelByPidFile() {
  const tunnelDir = path.join(dataDir, "tunnel");
  killByPidFile(path.join(tunnelDir, "cloudflared.pid"));
  killByPidFile(path.join(tunnelDir, "tailscale.pid"));
}

// Sleep helper using SharedArrayBuffer wait (sync, no busy-loop)
function sleepSync(ms) {
  try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); } catch { /* ignore */ }
}

// Wait until process dies or timeout reached
function waitForExit(pid, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try { process.kill(pid, 0); } catch { return true; }
    sleepSync(100);
  }
  return false;
}

// Kill MIT server by PID file (runs privileged, needs special handling)
// Sends SIGTERM first so MIT can clean up host entries before dying.
function killProxyByPidFile() {
  try {
    const pidFile = path.join(dataDir, "mitm", ".mitm.pid");
    if (!fs.existsSync(pidFile)) return;
    const pid = parseInt(fs.readFileSync(pidFile, "utf8").trim(), 10);
    if (!Number.isSafeInteger(pid) || pid <= 1 || pid === process.pid) return;

    if (process.platform === "win32") {
      // Graceful first (lets server cleanup hosts), then force
      try { execSync(`taskkill /T /PID ${pid}`, { stdio: "ignore", windowsHide: true, timeout: 2000 }); } catch { }
      if (!waitForExit(pid, 1500)) {
        try { execSync(`taskkill /F /T /PID ${pid}`, { stdio: "ignore", windowsHide: true, timeout: 3000 }); } catch { }
      }
      // Last-resort: PowerShell Stop-Process (sometimes succeeds where taskkill fails on admin processes)
      if (!waitForExit(pid, 500)) {
        try { execSync(`powershell -NonInteractive -WindowStyle Hidden -Command "Stop-Process -Id ${pid} -Force"`, { stdio: "ignore", windowsHide: true, timeout: 3000 }); } catch { }
      }
    } else {
      // SIGTERM via cached sudo token first
      try { execSync(`sudo -n kill -TERM ${pid} 2>/dev/null`, { stdio: "ignore", timeout: 2000 }); }
      catch { try { process.kill(pid, "SIGTERM"); } catch { } }
      if (!waitForExit(pid, 1500)) {
        try { execSync(`sudo -n kill -9 ${pid} 2>/dev/null`, { stdio: "ignore", timeout: 2000 }); }
        catch { try { process.kill(pid, "SIGKILL"); } catch { } }
      }
    }
    try { fs.unlinkSync(pidFile); } catch { }
  } catch { }
}

// Open browser
function openBrowser(url) {
  const platform = process.platform;
  let cmd;

  if (platform === "darwin") {
    cmd = `open "${url}"`;
  } else if (platform === "win32") {
    cmd = `start "" "${url}"`;
  } else {
    cmd = `xdg-open "${url}"`;
  }

  exec(cmd, { windowsHide: true }, (err) => {
    if (err) {
      console.log(`Open browser manually: ${url}`);
    }
  });
}

// Find standalone server (bundled in bin/app for published package).
// Prefer custom-server.js (injects real socket IP) when present.
const standaloneDir = path.join(__dirname, "app");
const customServerPath = path.join(standaloneDir, "custom-server.js");
const serverPath = fs.existsSync(customServerPath)
  ? customServerPath
  : path.join(standaloneDir, "server.js");

if (!fs.existsSync(serverPath)) {
  console.error("Error: Standalone build not found.");
  console.error("From the project root run 'npm --prefix cli run build' first.");
  process.exit(1);
}

const launcherPidFile = getPidFilePath(dataDir);

// Fail closed if this directory or port is already in use. A matching port,
// PID or Node executable alone cannot identify another Xrouter instance.
async function launch() {
  const previous = readPidRecord(launcherPidFile);
  if (previous && (isPidAlive(previous.cliPid) || isPidAlive(previous.serverPid))) {
    throw new Error(`Xrouter is already using ${dataDir}. Stop it first or choose another DATA_DIR.`);
  }
  if (await isPortInUse(port, getProbeHost())) {
    throw new Error(`Port ${port} is already in use. Choose another port with --port.`);
  }

  // Help, version and remote commands never install runtime dependencies.
  try { ensureSqliteRuntime({ silent: true }); } catch {}
  if (trayMode || (process.stdin.isTTY && !noBrowser)) {
    try { ensureTrayRuntime({ silent: true }); } catch {}
  }
  startServer();
}

launch().catch((err) => {
  console.error(`Xrouter: ${err.message}`);
  process.exitCode = 1;
});

// Show interface selection menu
async function showInterfaceMenu() {
  const { selectMenu } = require("./src/cli/utils/input");
  const { clearScreen } = require("./src/cli/utils/display");
  const { getEndpoint } = require("./src/cli/utils/endpoint");

  clearScreen();

  const displayHost = getDisplayHost();

  // Detect tunnel/local mode for server URL display
  let serverUrl;
  try {
    const { endpoint, tunnelEnabled } = await getEndpoint(port);
    serverUrl = tunnelEnabled ? endpoint.replace(/\/v1$/, "") : `http://${displayHost}:${port}`;
  } catch (e) {
    serverUrl = `http://${displayHost}:${port}`;
  }

  const subtitle = `🚀 Server: \x1b[32m${serverUrl}\x1b[0m`;

  const menuItems = [
    { label: "Web UI (Open in Browser)", icon: "🌐" },
    { label: "Terminal UI (Interactive CLI)", icon: "💻" },
    { label: "Hide to Tray (Background)", icon: "🔔" },
    { label: "Exit", icon: "🚪" }
  ];

  const selected = await selectMenu(`Choose Interface (v${pkg.version})`, menuItems, 0, subtitle);

  if (selected === 0) return "web";
  if (selected === 1) return "terminal";
  if (selected === 2) return "hide";
  return "exit";
}

const MAX_RESTARTS = 2;
const RESTART_RESET_MS = 30000; // Reset counter if alive > 30s

function startServer() {
  const displayHost = getDisplayHost();
  const url = `http://${displayHost}:${port}/dashboard`;
  if (host === "0.0.0.0") {
    const lanIp = getLanIp();
    if (lanIp) console.log(`\x1b[33m⚠ Network-exposed: reachable at http://${lanIp}:${port} (bound 0.0.0.0). Use --host 127.0.0.1 for local-only.\x1b[0m`);
  }

  let restartCount = 0;
  let serverStartTime = Date.now();

  const CRASH_LOG_LINES = 50;
  let crashLog = [];

  function spawnServer() {
    serverStartTime = Date.now();
    crashLog = [];
    const child = spawn(RUNTIME, ["--max-old-space-size=6144", serverPath], {
      cwd: standaloneDir,
      stdio: showLog ? "inherit" : ["ignore", "ignore", "pipe"],
      detached: true,
      windowsHide: true,
      env: {
        ...buildEnvWithRuntime(process.env),
        NEXT_TELEMETRY_DISABLED: "1",
        DATA_DIR: dataDir,
        PORT: port.toString(),
        HOSTNAME: host
      }
    });
    if (!showLog && child.stderr) {
      child.stderr.on("data", (data) => {
        const lines = data.toString().split("\n").filter(Boolean);
        crashLog.push(...lines);
        if (crashLog.length > CRASH_LOG_LINES) crashLog = crashLog.slice(-CRASH_LOG_LINES);
      });
    }
    // The next launch can detect this instance without a process scan.
    try {
      writePidRecord(launcherPidFile, { cliPid: process.pid, serverPid: child.pid || null, port, exe: path.basename(RUNTIME) });
    } catch { /* non-fatal: next launch falls back to the port check */ }
    return child;
  }

  let server = spawnServer();
  const bootSpinner = createSpinner("Starting server...");

  // Cleanup function - force kill server process
  let isCleaningUp = false;
  function cleanup() {
    if (isCleaningUp) return;
    isCleaningUp = true;
    bootSpinner.stop();
    removePidRecordIfOwner(launcherPidFile, process.pid);
    try {
      // Kill tray if running
      try {
        const { killTray } = require("./src/cli/tray/tray");
        killTray();
      } catch (e) { }
      // Kill MIT server (privileged process) via PID file
      killProxyByPidFile();
      // Kill cloudflared/tailscale via PID file (only this app's tunnel)
      killTunnelByPidFile();
      // Kill server process directly
      if (server.pid) {
        process.kill(server.pid, "SIGKILL");
      }
      // Also try to kill process group
      process.kill(-server.pid, "SIGKILL");
    } catch (e) { }
  }

  // Suppress all errors during shutdown (systray lib throws JSON parse errors)
  let isShuttingDown = false;
  process.on("uncaughtException", (err) => {
    if (isShuttingDown) return;
    console.error("Error:", err.message);
  });

  // Handle all exit scenarios
  process.on("SIGINT", () => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    console.log("\nExiting...");
    cleanup();
    setTimeout(() => process.exit(0), 100);
  });
  process.on("SIGTERM", () => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    cleanup();
    setTimeout(() => process.exit(0), 100);
  });
  process.on("SIGHUP", () => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    cleanup();
    setTimeout(() => process.exit(0), 100);
  });

  // Initialize tray icon (runs alongside TUI)
  const initTrayIcon = (callbacks = {}) => {
    try {
      const { initTray } = require("./src/cli/tray/tray");
      initTray({
        port,
        onQuit: () => {
          isShuttingDown = true;
          console.log("\n👋 Shutting down from tray...");
          cleanup();
          setTimeout(() => process.exit(0), 100);
        },
        onOpenDashboard: () => openBrowser(url),
        ...callbacks
      });
    } catch (err) {
      // Tray not available - continue without it
      if (typeof callbacks.onError === "function") callbacks.onError(err);
    }
  };

  if (!trayMode && (noBrowser || !process.stdin.isTTY)) {
    waitServerReady(port).then((ready) => {
      if (ready) console.log(`Xrouter v${pkg.version} running at ${url}`);
      else console.warn("Xrouter is taking longer than expected to start.");
    });
  } else if (trayMode) {
    // Ignore SIGHUP so macOS terminal close doesn't kill the background tray process
    process.removeAllListeners("SIGHUP");
    process.on("SIGHUP", () => {});

    console.log(`\n🚀 ${pkg.name} v${pkg.version}`);
    console.log(`Server: http://${displayHost}:${port}`);

    bootSpinner.start();
    waitServerReady(port).then(() => {
      bootSpinner.stop();
      // Only claim the tray is running once the tray process actually became
      // ready. Reporting it up front hid every failure (missing
      // libappindicator, EACCES, wrong architecture) behind a success message.
      initTrayIcon({
        onReady: () => {
          console.log("\n💡 Xrouter is now running in system tray. Close this terminal if you want.");
          console.log("   Right-click tray icon to open dashboard or quit.\n");
        },
        onError: (err) => {
          console.log("\n⚠️  No tray icon — the server keeps running.");
          if (err?.message) console.log(`   ${err.message.split("\n").join("\n   ")}`);
          console.log(`   Dashboard: http://${displayHost}:${port}\n`);
        }
      });
    });
  } else {
    // Wait for server to be ready, then show interface menu loop + tray
    bootSpinner.start();
    waitServerReady(port).then(async () => {
      bootSpinner.stop();
      require("./src/cli/api/client").configure({ port, host: getProbeHost() });
      // Start tray icon alongside TUI
      initTrayIcon();

      try {
        while (true) {
          const choice = await showInterfaceMenu();

          if (choice === "web") {
            openBrowser(url);
            // Wait for user to come back
            const { pause } = require("./src/cli/utils/input");
            await pause("\nPress Enter to go back to menu...");
          } else if (choice === "terminal") {
            // Start Terminal UI - it will return when user selects Back
            const { startTerminalUI } = require("./src/cli/terminalUI");
            await startTerminalUI(port);
            // Loop continues, show menu again
          } else if (choice === "hide") {
            const { clearScreen } = require("./src/cli/utils/display");
            clearScreen();

            if (process.platform === "darwin") {
              // macOS: keep current process alive — spawning a detached child puts
              // it outside the login session so NSStatusItem silently fails.
              process.removeAllListeners("SIGHUP");
              process.on("SIGHUP", () => {});

              console.log(`\n⏳ Switching to tray mode... (icon already visible in menu bar)`);
              console.log(`🔔 Xrouter is running in tray (PID: ${process.pid})`);
              console.log(`   Server: http://${displayHost}:${port}`);
              console.log(`\n💡 You can close this terminal. Right-click tray icon to quit.\n`);

              // Tray already init'd at startup — just keep event loop alive.
              return;
            }

            // Windows/Linux: spawn detached bgProcess (systray works fine in child)
            console.log(`\n⏳ Starting background process... (tray icon will appear in ~3s)`);

            isShuttingDown = true;
            cleanup();
            await waitForPortFree(port);
            const bgProcess = spawn(process.execPath, [__filename, "--tray", "-p", port.toString(), "-H", host], {
              detached: true,
              stdio: "ignore",
              windowsHide: true,
              env: { ...process.env }
            });
            bgProcess.unref();

            console.log(`🔔 Xrouter is now running in background (PID: ${bgProcess.pid})`);
            console.log(`   Server: http://${displayHost}:${port}`);
            console.log(`\n💡 You can close this terminal. Right-click tray icon to quit.\n`);

            process.exit(0);
          } else if (choice === "exit") {
            isShuttingDown = true;
            console.log("\nExiting...");
            cleanup();
            setTimeout(() => process.exit(0), 100);
            return;
          }
        }
      } catch (err) {
        console.error("Error:", err.message);
        cleanup();
        process.exit(1);
      }
    });
  }

  function attachServerEvents() {
    server.on("error", (err) => {
      console.error("Failed to start server:", err.message);
      // The close event follows a failed spawn and owns the retry.
    });

    server.on("close", (code) => {
      if (isShuttingDown) return;
      if (code === 0) {
        removePidRecordIfOwner(launcherPidFile, process.pid);
        process.exit(code || 0);
        return;
      }
      tryRestart(code);
    });
  }

  function tryRestart(code) {
    const aliveMs = Date.now() - serverStartTime;
    // Reset counter if last run was stable
    if (aliveMs >= RESTART_RESET_MS) restartCount = 0;

    if (restartCount >= MAX_RESTARTS) {
      console.error(`Xrouter failed to start after ${MAX_RESTARTS} retries.`);
      isShuttingDown = true;
      cleanup();
      process.exit(1);
    }

    restartCount++;
    const delay = Math.min(1000 * restartCount, 10000);
    console.error(`\n⚠️  Server exited (code=${code ?? "unknown"}). Restarting in ${delay / 1000}s... (${restartCount}/${MAX_RESTARTS})`);
    if (crashLog.length) {
      console.error("\n--- Server crash log ---");
      crashLog.forEach(l => console.error(l));
      console.error("--- End crash log ---\n");
    }

    setTimeout(() => {
      server = spawnServer();
      attachServerEvents();
    }, delay);
  }

  attachServerEvents();
}
