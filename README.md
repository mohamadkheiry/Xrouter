# Xrouter

Xrouter is Mohammad Reza Kheiry’s personal AI gateway. Connect your local models and cloud providers through one address with APIs compatible with OpenAI, Gemini and Anthropic.

<div dir="ltr">

**English** · [فارسی](docs/readme/fa.md) · [العربية](docs/readme/ar.md) · [Deutsch](docs/readme/de.md) · [Español](docs/readme/es.md) · [Français](docs/readme/fr.md) · [Português (Brasil)](docs/readme/pt-BR.md) · [Русский](docs/readme/ru.md) · [简体中文](docs/readme/zh-CN.md) · [日本語](docs/readme/ja.md) · [한국어](docs/readme/ko.md) · [繁體中文](docs/readme/zh-TW.md) · [Tiếng Việt](docs/readme/vi.md) · [Türkçe](docs/readme/tr.md) · [Italiano](docs/readme/it.md) · [Nederlands](docs/readme/nl.md) · [Polski](docs/readme/pl.md) · [Українська](docs/readme/uk.md) · [Português (Portugal)](docs/readme/pt-PT.md) · [עברית](docs/readme/he.md) · [اردو](docs/readme/ur.md) · [हिन्दी](docs/readme/hi.md) · [বাংলা](docs/readme/bn.md) · [Bahasa Indonesia](docs/readme/id.md) · [ខ្មែរ](docs/readme/km.md) · [Tagalog](docs/readme/tl.md) · [ไทย](docs/readme/th.md) · [Čeština](docs/readme/cs.md) · [Dansk](docs/readme/da.md) · [Ελληνικά](docs/readme/el.md) · [Suomi](docs/readme/fi.md) · [Magyar](docs/readme/hu.md) · [Norsk](docs/readme/no.md) · [Română](docs/readme/ro.md) · [Svenska](docs/readme/sv.md)

</div>

## Install from source

Run these commands in the project directory with Node.js 22 and npm.

```sh
npm install
npm run build
npm start
```

After the build, Windows users can run [Start-Xrouter.cmd](Start-Xrouter.cmd) instead of `npm start`. Stop the server with `Ctrl+C`.

## First sign-in

1. Open the [Dashboard](http://127.0.0.1:21128/dashboard). The interface starts in Persian. Use the language menu to switch languages.
2. Find the initial password in `first-login.txt` in the data directory. Keep it private and set a new password in your profile.
3. Connect an account or a local service in [Providers](http://127.0.0.1:21128/dashboard/providers). Create a separate API key in [Endpoint](http://127.0.0.1:21128/dashboard/endpoint).
4. Set the base URL in your OpenAI-compatible client to `http://127.0.0.1:21128/v1` and enter the new API key. Available models depend on your providers and account permissions.
5. Use the [API explorer](http://127.0.0.1:21128/dashboard/xrouter) to copy a sample request. Examples do not run automatically. Sending a request to a paid provider may incur charges.

See the [live voice and direct API guide](docs/live-and-direct.md) for WebSocket sessions, speech, OCR and [usage by API key](docs/usage-by-key.md).

## Local settings

By default, the server listens only on this computer. Use `XROUTER_PORT` to change the port and `XROUTER_DATA_DIR` to change the data directory. To supply your own initial password, set `XROUTER_INITIAL_PASSWORD` before starting the server.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

This installation does not import accounts or data from 9Router. Automatic updates, telemetry to the upstream project and automatic publishing are disabled.

## Optional provider credentials

The public source omits third-party client credentials. For the integrations you use, set the relevant variables below before startup. Use the OAuth client ID for your registration. Never commit secrets.

```text
XROUTER_ANTIGRAVITY_CLIENT_ID
XROUTER_ANTIGRAVITY_CLIENT_SECRET
XROUTER_GOOGLE_AI_PLAN_CLIENT_ID
XROUTER_GOOGLE_AI_PLAN_CLIENT_SECRET
XROUTER_GOOGLE_CLIENT_ID
XROUTER_GOOGLE_CLIENT_SECRET
XROUTER_IFLOW_CLIENT_ID
XROUTER_IFLOW_CLIENT_SECRET
XROUTER_WINDSURF_FIREBASE_API_KEY
```

## Tests

Install the test dependencies separately. The last command requires a completed build and uses a local test server.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Contribute to Xrouter

We welcome bug fixes, features, documentation and translations.

1. [Fork](https://github.com/mohamadkheiry/Xrouter/fork) the repository, clone your fork and create a branch from the latest `main`.
2. Focus on one change. Add or update tests as needed and run the relevant checks above. Leave out secrets, local settings and private logs.
3. Commit your changes and push the branch to your fork. Open [the comparison page](https://github.com/mohamadkheiry/Xrouter/compare) and select **compare across forks**. Choose your fork and branch as the source and `mohamadkheiry/Xrouter:main` as the destination.
4. Select **Create pull request**. Give the pull request a short title, explain the problem and the benefit, and list your test results. For interface changes, include a screenshot without private data.

## Sources and license

Based on [decolua/9router](https://github.com/decolua/9router) v0.6.5. See the [included changes](XROUTER-SOURCES.md), [MIT license](LICENSE) and [original documentation](README.upstream.md). Use the Xrouter commands and port on this page.

Copyright (c) 2024–2026 decolua and contributors.
