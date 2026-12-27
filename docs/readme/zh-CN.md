# Xrouter

Xrouter 是 Mohammad Reza Kheiry 的个人 AI 网关。通过同一个地址即可接入本地模型和云服务商，API 兼容 OpenAI、Gemini 和 Anthropic。

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · **简体中文** · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## 从源码安装

使用 Node.js 22 和 npm，在项目目录中运行以下命令。

```sh
npm install
npm run build
npm start
```

构建完成后，Windows 用户可以运行 [Start-Xrouter.cmd](../../Start-Xrouter.cmd) 来代替 `npm start`。运行 `Ctrl+C` 可停止服务器。

## 首次登录

1. 打开[控制面板](http://127.0.0.1:21128/dashboard)。界面默认使用波斯语，可通过语言菜单切换语言。
2. 在数据目录下的 `first-login.txt` 中查看初始密码。请妥善保管密码，并在个人资料中设置新密码。
3. 在[服务商](http://127.0.0.1:21128/dashboard/providers)中连接账号或本地服务，然后在[端点](http://127.0.0.1:21128/dashboard/endpoint)中创建单独的 API 密钥。
4. 将兼容 OpenAI 的客户端的基础 URL 设为 `http://127.0.0.1:21128/v1`，并输入新建的 API 密钥。可用模型取决于所接入的服务商和账号权限。
5. 从[API 浏览器](http://127.0.0.1:21128/dashboard/xrouter)中复制示例请求。示例不会自动运行。向收费服务商发送请求可能会产生费用。

## 本地设置

默认情况下，服务器仅监听本机连接。使用 `XROUTER_PORT` 更改端口，使用 `XROUTER_DATA_DIR` 更改数据目录。如需自定义初始密码，请在启动服务器前设置 `XROUTER_INITIAL_PASSWORD`。

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

此安装过程不会从 9Router 导入账号或数据。自动更新、向上游项目发送遥测数据和自动发布功能均已禁用。

## 服务商凭据（可选）

公开的源码不包含第三方客户端凭据。请根据所用的集成服务，在启动前设置下方对应的变量。请使用注册应用时获得的 OAuth 客户端 ID。切勿将密钥等敏感信息提交到代码仓库。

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

## 测试

请单独安装测试依赖。最后一条命令需要在构建完成后运行，并会使用本地测试服务器。

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## 为 Xrouter 做贡献

欢迎修复错误、开发新功能、完善文档或参与翻译。

1. 先[派生此仓库](https://github.com/mohamadkheiry/Xrouter/fork)，将你派生的仓库克隆到本地，再基于最新的 `main` 创建分支。
2. 每次只做一项改动。按需添加或更新测试，并运行上文列出的相关检查。不要提交密钥等敏感信息、本地配置或私密日志。
3. 提交改动，并将分支推送到你派生的仓库。打开“[跨派生仓库比较](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)”，将你派生的仓库和分支选为来源，将目标设为 `mohamadkheiry/Xrouter:main`。
4. 点击“**Create pull request**”。说明要解决的问题、改动的好处以及你做了哪些测试。如果改动涉及界面，请附上不含隐私信息的截图。

## 来源与许可证

基于 [decolua/9router](https://github.com/decolua/9router) v0.6.5。请参阅[本版改动](../../XROUTER-SOURCES.md)、[MIT 许可证](../../LICENSE)和[原始文档](../../README.upstream.md)。使用 Xrouter 时，请以本页列出的命令和端口为准。

Copyright (c) 2024–2026 decolua and contributors.
