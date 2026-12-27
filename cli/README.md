# Xrouter CLI

Xrouter is a private fork of 9Router. Install it from this checkout. The CLI
does not check the npm registry for application updates.

## Build and run

Use Node.js 20.18.1 or newer. From the project root, install the project
and CLI dependencies, build the standalone server, then launch it.

```sh
npm install
npm --prefix cli install
npm --prefix cli run build
node cli/cli.js
```

Open [the dashboard](http://127.0.0.1:21128/dashboard) to connect a
provider and create an API key. The local API endpoint is
`http://127.0.0.1:21128/v1`.

```sh
node cli/cli.js --help
node cli/cli.js --no-browser --log
node cli/cli.js --port 8080
node cli/cli.js --tray
```

The launcher listens on loopback by default. Use `--host 0.0.0.0` only
when you intend to expose the server on your network. An occupied port
causes launch to fail without terminating its owner.

## Connect tools to an existing server

The following commands run without starting a local server. Substitute the
address of the Xrouter server you control. Use HTTPS for remote connections.

```sh
node cli/cli.js connect https://router.example.org --tools claude,codex
node cli/cli.js connect --help
node cli/cli.js show claude codex
node cli/cli.js show claude --json
node cli/cli.js connect --reset --tools claude,codex
```

The connect command prompts for the dashboard password, then reuses or
creates an API key named `cli-<hostname>`. It writes settings to each
selected tool’s own configuration and saves the original once with the
suffix `.bak-xrouter`. Reset removes settings. Restore from the backup
if you need the exact original file.

Use `XROUTER_PASSWORD` for unattended connections or pass `--api-key`
and a model to skip password login. Use `--save` only if you want to
store a password in plain text in `connect.env`. The show command reads
local files and masks API keys.

## Local data

By default Xrouter uses `~/.xrouter` on macOS and Linux and
`%APPDATA%\\xrouter` on Windows. Set `DATA_DIR` to choose another
directory. Each instance needs its own directory and port.

The runtime directory holds SQLite dependencies and the optional
macOS/Linux tray helper. Windows uses NotifyIcon. On Apple Silicon, run
`npm --prefix cli run build:tray-arm64` on a Mac with Go and the
macOS SDK to build a native tray locally. Otherwise the Intel tray
requires Rosetta 2.

## License

Derived from 9Router under the [MIT license](LICENSE).
