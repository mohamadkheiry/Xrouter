# Xrouter

Xrouter 是 Mohammad Reza Kheiry 的個人 AI 閘道。透過同一個網址即可連接本機模型與雲端服務供應商，API 相容於 OpenAI、Gemini 和 Anthropic。

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · **繁體中文** · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## 從原始碼安裝

使用 Node.js 22 和 npm，在專案目錄中執行以下指令。

```sh
npm install
npm run build
npm start
```

建置完成後，Windows 使用者可執行 [Start-Xrouter.cmd](../../Start-Xrouter.cmd) 來取代 `npm start`。執行 `Ctrl+C` 即可停止伺服器。

## 首次登入

1. 開啟[儀表板](http://127.0.0.1:21128/dashboard)。介面預設使用波斯語，可透過語言選單切換語言。
2. 在資料目錄下的 `first-login.txt` 中查看初始密碼。請妥善保管密碼，並在個人資料中設定新密碼。
3. 在[服務供應商](http://127.0.0.1:21128/dashboard/providers)中連接帳號或本機服務，然後在[端點](http://127.0.0.1:21128/dashboard/endpoint)中另外建立一組 API 金鑰。
4. 將相容於 OpenAI 的用戶端的基底 URL 設為 `http://127.0.0.1:21128/v1`，並輸入新建立的 API 金鑰。可用的模型取決於您連接的服務供應商和帳號權限。
5. 從[API 總管](http://127.0.0.1:21128/dashboard/xrouter)複製範例請求。範例不會自動執行。向付費服務供應商傳送請求可能會產生費用。

## 本機設定

伺服器預設只接聽來自本機的連線。使用 `XROUTER_PORT` 變更連接埠，使用 `XROUTER_DATA_DIR` 變更資料目錄。如要自訂初始密碼，請在啟動伺服器前設定 `XROUTER_INITIAL_PASSWORD`。

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

安裝時不會從 9Router 匯入帳號或資料。自動更新、向上游專案傳送遙測資料及自動發布功能均已停用。

## 服務供應商憑證（選用）

公開的原始碼不含第三方用戶端憑證。請依您使用的整合服務，在啟動前設定下方對應的變數。請使用註冊應用程式時取得的 OAuth 用戶端 ID。切勿將金鑰等機密資訊提交至程式碼儲存庫。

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

## 測試

請另外安裝測試所需的相依套件。最後一個指令須在建置完成後執行，並會使用本機測試伺服器。

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## 參與 Xrouter 開發

歡迎修正錯誤、開發新功能、改善文件或協助翻譯。

1. 先[建立此儲存庫的 Fork](https://github.com/mohamadkheiry/Xrouter/fork)，將你的 Fork 複製到本機，再從最新的 `main` 建立新分支。
2. 每次只處理一項變更。視需要新增或更新測試，並執行上文列出的相關檢查。請勿提交金鑰等機密資訊、本機設定或私人日誌。
3. 提交變更，並將分支推送到你的 Fork。開啟「[比較不同的 Fork](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)」，選取你的 Fork 及其分支作為來源，並將目標設為 `mohamadkheiry/Xrouter:main`。
4. 選取「**Create pull request**」。說明要解決的問題、變更帶來的好處，以及你做了哪些測試。若有修改介面，請附上不含私人資料的螢幕截圖。

## 來源與授權條款

以 [decolua/9router](https://github.com/decolua/9router) v0.6.5 為基礎。請參閱[本版變更](../../XROUTER-SOURCES.md)、[MIT 授權條款](../../LICENSE)及[原始說明文件](../../README.upstream.md)。使用 Xrouter 時，請以本頁列出的指令和連接埠為準。

Copyright (c) 2024–2026 decolua and contributors.
