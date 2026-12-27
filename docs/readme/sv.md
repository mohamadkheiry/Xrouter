# Xrouter

Xrouter är en personlig AI-gateway utvecklad av Mohammad Reza Kheiry. Anslut lokala modeller och molntjänster via en gemensam adress med API:er som är kompatibla med OpenAI, Gemini och Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · **Svenska**

</div>

## Installera från källkod

Du behöver Node.js 22 och npm. Kör följande kommandon i projektkatalogen.

```sh
npm install
npm run build
npm start
```

När bygget är klart kan du i Windows köra [Start-Xrouter.cmd](../../Start-Xrouter.cmd) i stället för `npm start`. Stoppa servern med `Ctrl+C`.

## Första inloggningen

1. Öppna [Kontrollpanelen](http://127.0.0.1:21128/dashboard). Gränssnittet visas först på persiska. Byt språk i språkmenyn.
2. Du hittar det första lösenordet i filen `first-login.txt` i datakatalogen. Håll det hemligt och ange ett nytt lösenord i din profil.
3. Anslut ett konto eller en lokal tjänst under [Leverantörer](http://127.0.0.1:21128/dashboard/providers). Skapa en separat API-nyckel under [Slutpunkt](http://127.0.0.1:21128/dashboard/endpoint).
4. Ange `http://127.0.0.1:21128/v1` som basadress i din OpenAI-kompatibla klient och fyll i den nya API-nyckeln. Vilka modeller du har tillgång till beror på dina leverantörer och kontots behörigheter.
5. Öppna [API-utforskaren](http://127.0.0.1:21128/dashboard/xrouter) och kopiera en exempelförfrågan. Exemplen körs inte automatiskt. Om du skickar en förfrågan till en betaltjänst kan det medföra en kostnad.

## Lokala inställningar

Som standard tar servern bara emot anslutningar från den här datorn. Ändra porten med `XROUTER_PORT` och datakatalogen med `XROUTER_DATA_DIR`. Om du vill välja det första lösenordet själv anger du `XROUTER_INITIAL_PASSWORD` innan du startar servern.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Installationen importerar inga konton eller data från 9Router. Automatiska uppdateringar, överföring av telemetri till ursprungsprojektet och automatisk publicering är avstängda.

## Valfria inloggningsuppgifter för leverantörer

Den offentliga källkoden innehåller inga klientuppgifter för tredjepartstjänster. Ange före start de variabler nedan som behövs för de integrationer du använder. Använd det klient-ID för OAuth som du fick vid registreringen. Spara aldrig hemligheter i versionshanteringen.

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

## Tester

Installera testberoendena separat. Det sista kommandot kräver att projektet har byggts och använder en lokal testserver.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Bidra till Xrouter

Vi välkomnar buggfixar, nya funktioner, dokumentation och översättningar.

1. [Skapa en fork](https://github.com/mohamadkheiry/Xrouter/fork) av kodförrådet, klona din fork och skapa en ny gren utifrån den senaste versionen av `main`.
2. Fokusera på en ändring i taget. Lägg till eller uppdatera tester vid behov och kör de kontroller ovan som är relevanta för ändringen. Ta inte med hemliga uppgifter, lokala inställningar eller privata loggar.
3. Gör en commit med dina ändringar och pusha grenen till din fork. Öppna sidan ”[Jämför grenar från olika forkar](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)”, välj din fork och gren som källa och ange `mohamadkheiry/Xrouter:main` som mål.
4. Välj **Create pull request**. Beskriv problemet, nyttan med ändringen och vad du har testat. Om du har ändrat gränssnittet ska du bifoga en skärmbild utan privata uppgifter.

## Källor och licens

Xrouter bygger på [decolua/9router](https://github.com/decolua/9router) v0.6.5. Se [ändringarna som ingår](../../XROUTER-SOURCES.md), [MIT-licensen](../../LICENSE) och [den ursprungliga dokumentationen](../../README.upstream.md). Använd de kommandon och den port för Xrouter som anges på den här sidan.

Copyright (c) 2024–2026 decolua and contributors.
