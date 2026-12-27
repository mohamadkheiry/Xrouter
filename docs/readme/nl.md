# Xrouter

Xrouter is de persoonlijke AI-gateway van Mohammad Reza Kheiry. Via één adres krijgt u toegang tot uw lokale modellen en cloudproviders met API’s die compatibel zijn met OpenAI, Gemini en Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · **Nederlands** · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Installeren vanuit de broncode

Voer deze opdrachten uit in de projectmap met Node.js 22 en npm.

```sh
npm install
npm run build
npm start
```

Na de build kunt u in Windows [Start-Xrouter.cmd](../../Start-Xrouter.cmd) uitvoeren in plaats van `npm start`. Met `Ctrl+C` stopt u de server.

## Eerste keer aanmelden

1. Open het [Dashboard](http://127.0.0.1:21128/dashboard). De interface wordt eerst in het Perzisch weergegeven. Kies een andere taal in het taalmenu.
2. Het eerste wachtwoord staat in het bestand `first-login.txt` in de gegevensmap. Houd het geheim en stel in uw profiel een nieuw wachtwoord in.
3. Koppel een account of lokale dienst onder [Providers](http://127.0.0.1:21128/dashboard/providers). Maak onder [Eindpunt](http://127.0.0.1:21128/dashboard/endpoint) een aparte API-sleutel aan.
4. Stel in uw OpenAI-compatibele client de basis-URL in op `http://127.0.0.1:21128/v1` en voer de nieuwe API-sleutel in. Welke modellen beschikbaar zijn, hangt af van uw providers en de rechten van uw account.
5. Gebruik de [API-verkenner](http://127.0.0.1:21128/dashboard/xrouter) om een voorbeeldverzoek te kopiëren. De voorbeelden worden niet automatisch uitgevoerd. Als u een verzoek naar een betaalde provider stuurt, kunnen er kosten in rekening worden gebracht.

## Lokale instellingen

De server accepteert standaard alleen verbindingen vanaf deze computer. Gebruik `XROUTER_PORT` om de poort te wijzigen en `XROUTER_DATA_DIR` om de gegevensmap te wijzigen. Wilt u zelf het eerste wachtwoord kiezen, stel dan `XROUTER_INITIAL_PASSWORD` in voordat u de server start.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Deze installatie importeert geen accounts of gegevens uit 9Router. Automatische updates, het verzenden van telemetrie naar het oorspronkelijke project en automatisch publiceren zijn uitgeschakeld.

## Optionele aanmeldgegevens voor providers

De openbare broncode bevat geen aanmeldgegevens voor clients van derden. Stel vóór het opstarten de onderstaande variabelen in voor de integraties die u gebruikt. Gebruik de client-ID die u bij de OAuth-registratie hebt ontvangen. Neem nooit geheime gegevens op in een commit.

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

Installeer de afhankelijkheden voor de tests afzonderlijk. De laatste opdracht vereist een voltooide build en gebruikt een lokale testserver.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Bijdragen aan Xrouter

We verwelkomen bugfixes, nieuwe functies, bijdragen aan de documentatie en vertalingen.

1. Maak een [fork](https://github.com/mohamadkheiry/Xrouter/fork) van de repository, kloon je fork en maak een branch op basis van de nieuwste versie van `main`.
2. Beperk je tot één wijziging. Voeg waar nodig tests toe of werk ze bij en voer de relevante controles hierboven uit. Laat geheime gegevens, lokale instellingen en privélogboeken weg.
3. Commit je wijzigingen en push de branch naar je fork. Open [Forks vergelijken](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), kies je fork en je branch als bron en `mohamadkheiry/Xrouter:main` als doel.
4. Selecteer **Create pull request**. Leg uit wat het probleem is, wat de wijziging oplevert en wat je hebt getest. Voeg bij wijzigingen aan de gebruikersinterface een schermafbeelding zonder privégegevens toe.

## Bronnen en licentie

Xrouter is gebaseerd op [decolua/9router](https://github.com/decolua/9router) v0.6.5. Bekijk de [opgenomen wijzigingen](../../XROUTER-SOURCES.md), de [MIT-licentie](../../LICENSE) en de [oorspronkelijke documentatie](../../README.upstream.md). Gebruik de opdrachten en de poort voor Xrouter die op deze pagina staan.

Copyright (c) 2024–2026 decolua and contributors.
