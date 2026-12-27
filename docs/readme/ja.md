# Xrouter

Xrouter は Mohammad Reza Kheiry の個人用 AI ゲートウェイです。OpenAI、Gemini、Anthropic と互換性のある API を使って、1 つのアドレスからローカルモデルやクラウドプロバイダーに接続できます。

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · **日本語** · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## ソースからインストールする

Node.js 22 と npm を用意し、プロジェクトのディレクトリで次のコマンドを実行します。

```sh
npm install
npm run build
npm start
```

ビルド後、Windows では `npm start` の代わりに [Start-Xrouter.cmd](../../Start-Xrouter.cmd) を実行できます。サーバーを停止するには `Ctrl+C` を実行します。

## 初回ログイン

1. [ダッシュボード](http://127.0.0.1:21128/dashboard)を開きます。初期表示はペルシャ語です。言語メニューから表示言語を切り替えられます。
2. データディレクトリ内の `first-login.txt` で初期パスワードを確認します。パスワードは他人に教えず、プロフィールで新しいパスワードを設定してください。
3. [プロバイダー](http://127.0.0.1:21128/dashboard/providers)でアカウントまたはローカルサービスを接続します。次に、[エンドポイント](http://127.0.0.1:21128/dashboard/endpoint)で専用の API キーを作成します。
4. OpenAI 互換クライアントのベース URL を `http://127.0.0.1:21128/v1` に設定し、作成した API キーを入力します。利用できるモデルはプロバイダーとアカウントの権限によって異なります。
5. [API エクスプローラー](http://127.0.0.1:21128/dashboard/xrouter)からリクエスト例をコピーできます。サンプルは自動では実行されません。有料のプロバイダーにリクエストを送信すると、料金が発生する場合があります。

## ローカル設定

既定では、サーバーはこのコンピューターからの接続のみを受け付けます。ポートを変更するには `XROUTER_PORT`、データディレクトリを変更するには `XROUTER_DATA_DIR` を指定します。初期パスワードを自分で決める場合は、サーバーの起動前に `XROUTER_INITIAL_PASSWORD` を設定します。

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

インストール時に 9Router からアカウントやデータが取り込まれることはありません。自動更新、上流プロジェクトへのテレメトリーデータの送信、自動公開は無効です。

## プロバイダーの認証情報（任意）

公開ソースコードにはサードパーティーのクライアント認証情報が含まれていません。利用する連携サービスに応じて、起動前に以下の該当する変数を設定してください。OAuth クライアント ID はご自身のアプリ登録時に発行されたものを使用します。機密情報は決してコミットしないでください。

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

## テスト

テスト用の依存パッケージは別途インストールします。最後のコマンドはビルド完了後に実行してください。このコマンドはローカルのテストサーバーを使用します。

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Xrouter に貢献する

バグ修正、新機能の追加、ドキュメントの改善、翻訳を歓迎します。

1. リポジトリを[フォーク](https://github.com/mohamadkheiry/Xrouter/fork)し、フォークしたリポジトリをクローンして、最新の `main` からブランチを作成します。
2. 変更は 1 件に絞ります。必要に応じてテストを追加または更新し、上記のチェックのうち該当するものを実行します。機密情報、ローカル設定、非公開のログは含めないでください。
3. 変更をコミットし、ブランチを自分のフォークにプッシュします。「[フォーク間で比較](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)」を開き、自分のフォークとブランチをマージ元に、`mohamadkheiry/Xrouter:main` をマージ先に指定します。
4. 「**Create pull request**」を選択します。解決したい問題、変更の利点、テストした内容を説明してください。画面を変更した場合は、非公開の情報が写っていないスクリーンショットを添付してください。

## 出典とライセンス

[decolua/9router](https://github.com/decolua/9router) v0.6.5 をベースにしています。[この版での変更点](../../XROUTER-SOURCES.md)、[MIT ライセンス](../../LICENSE)、[オリジナルのドキュメント](../../README.upstream.md)をご覧ください。Xrouter では、このページに記載のコマンドとポートを使用してください。

Copyright (c) 2024–2026 decolua and contributors.
