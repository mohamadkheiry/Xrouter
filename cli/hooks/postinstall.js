#!/usr/bin/env node

// Postinstall: warm-up SQLite deps into ~/.xrouter/runtime so the first
// `xrouter` start doesn't need network. Failure here is non-fatal —
// cli.js will retry at runtime if anything is missing.
// Skip warm-up for one-shot npm exec commands.
if (process.env.npm_command === "exec") process.exit(0);

const { ensureSqliteRuntime } = require("./sqliteRuntime");
const { ensureTrayRuntime } = require("./trayRuntime");

try {
  ensureSqliteRuntime({ silent: false });
  console.log("[xrouter] runtime SQLite deps ready");
} catch (e) {
  console.warn(`[xrouter] runtime warm-up skipped: ${e.message}`);
}

try {
  ensureTrayRuntime({ silent: false });
} catch (e) {
  console.warn(`[xrouter] tray runtime skipped: ${e.message}`);
}

process.exit(0);
