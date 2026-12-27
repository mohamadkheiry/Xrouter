# Xrouter

Xrouter er en personlig AI-gateway udviklet af Mohammad Reza Kheiry. Tilslut lokale modeller og cloudtjenester via én adresse med API'er, der er kompatible med OpenAI, Gemini og Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · **Dansk** · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Installer fra kildekoden

Du skal bruge Node.js 22 og npm. Kør disse kommandoer i projektmappen.

```sh
npm install
npm run build
npm start
```

Når projektet er bygget, kan du i Windows køre [Start-Xrouter.cmd](../../Start-Xrouter.cmd) i stedet for `npm start`. Stop serveren med `Ctrl+C`.

## Første login

1. Åbn [Kontrolpanelet](http://127.0.0.1:21128/dashboard). Brugerfladen vises først på persisk. Skift sprog i sprogmenuen.
2. Du finder den første adgangskode i filen `first-login.txt` i datamappen. Hold den hemmelig, og vælg en ny adgangskode i din profil.
3. Tilknyt en konto eller en lokal tjeneste under [Udbydere](http://127.0.0.1:21128/dashboard/providers). Opret en separat API-nøgle under [Slutpunkt](http://127.0.0.1:21128/dashboard/endpoint).
4. Angiv `http://127.0.0.1:21128/v1` som basis-URL i din OpenAI-kompatible klient, og indtast den nye API-nøgle. De tilgængelige modeller afhænger af dine udbydere og kontoens rettigheder.
5. Åbn [API-stifinderen](http://127.0.0.1:21128/dashboard/xrouter), og kopiér et eksempel på en forespørgsel. Eksemplerne køres ikke automatisk. Udbydere af betalte tjenester kan opkræve et gebyr for forespørgsler.

## Lokale indstillinger

Som standard accepterer serveren kun forbindelser fra denne computer. Skift porten med `XROUTER_PORT` og datamappen med `XROUTER_DATA_DIR`. Hvis du selv vil vælge den første adgangskode, skal du angive `XROUTER_INITIAL_PASSWORD`, før du starter serveren.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Installationen importerer hverken konti eller data fra 9Router. Automatiske opdateringer, overførsel af telemetri til det oprindelige projekt og automatisk udgivelse er slået fra.

## Valgfrie loginoplysninger til udbydere

Den offentlige kildekode indeholder ingen klientoplysninger til tredjepartstjenester. Før opstart skal du angive de variabler nedenfor, der er relevante for de integrationer, du bruger. Brug det OAuth-klient-id, du fik ved registreringen. Gem aldrig hemmeligheder i versionsstyringen.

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

## Test

Installer testafhængighederne separat. Den sidste kommando kræver, at projektet er bygget, og bruger en lokal testserver.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Bidrag til Xrouter

Vi tager gerne imod fejlrettelser, nye funktioner, dokumentation og oversættelser.

1. [Opret en fork](https://github.com/mohamadkheiry/Xrouter/fork) af kodelageret, klon din fork, og opret en ny gren ud fra den seneste version af `main`.
2. Fokusér på én ændring ad gangen. Tilføj eller opdater test efter behov, og kør de relevante kontroller ovenfor. Undlad at medtage hemmelige oplysninger, lokale indstillinger og private logfiler.
3. Lav et commit med dine ændringer, og push grenen til din fork. Åbn siden »[Sammenlign grene på tværs af forks](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)«, vælg din fork og gren som kilde, og angiv `mohamadkheiry/Xrouter:main` som mål.
4. Vælg **Create pull request**. Beskriv problemet, fordelene ved ændringen og hvad du har testet. Hvis du har ændret brugergrænsefladen, skal du vedhæfte et skærmbillede uden private oplysninger.

## Kilder og licens

Xrouter er baseret på [decolua/9router](https://github.com/decolua/9router) v0.6.5. Se [de medfølgende ændringer](../../XROUTER-SOURCES.md), [MIT-licensen](../../LICENSE) og [den oprindelige dokumentation](../../README.upstream.md). Brug de kommandoer og den port til Xrouter, der er angivet på denne side.

Copyright (c) 2024–2026 decolua and contributors.
