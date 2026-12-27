# Xrouter

Xrouter er en personlig KI-gateway utviklet av Mohammad Reza Kheiry. Koble til lokale modeller og skytjenester via én adresse med API-er som er kompatible med OpenAI, Gemini og Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · **Norsk** · [Română](ro.md) · [Svenska](sv.md)

</div>

## Installer fra kildekoden

Du trenger Node.js 22 og npm. Kjør disse kommandoene i prosjektmappen.

```sh
npm install
npm run build
npm start
```

Når prosjektet er bygd, kan du i Windows kjøre [Start-Xrouter.cmd](../../Start-Xrouter.cmd) i stedet for `npm start`. Stopp serveren med `Ctrl+C`.

## Første innlogging

1. Åpne [Kontrollpanelet](http://127.0.0.1:21128/dashboard). Grensesnittet vises først på persisk. Bytt språk i språkmenyen.
2. Du finner det første passordet i filen `first-login.txt` i datamappen. Hold det hemmelig, og velg et nytt passord i profilen din.
3. Koble til en konto eller en lokal tjeneste under [Leverandører](http://127.0.0.1:21128/dashboard/providers). Opprett en egen API-nøkkel under [Endepunkt](http://127.0.0.1:21128/dashboard/endpoint).
4. Angi `http://127.0.0.1:21128/v1` som basis-URL i den OpenAI-kompatible klienten, og skriv inn den nye API-nøkkelen. Hvilke modeller du har tilgang til, avhenger av leverandørene dine og rettighetene til kontoen.
5. Åpne [API-utforskeren](http://127.0.0.1:21128/dashboard/xrouter) og kopier et eksempel på en forespørsel. Eksemplene kjøres ikke automatisk. Det kan koste penger å sende en forespørsel til en betalt tjeneste.

## Lokale innstillinger

Som standard godtar serveren bare tilkoblinger fra denne datamaskinen. Endre porten med `XROUTER_PORT` og datamappen med `XROUTER_DATA_DIR`. Hvis du vil velge det første passordet selv, angir du `XROUTER_INITIAL_PASSWORD` før du starter serveren.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Installasjonen importerer verken kontoer eller data fra 9Router. Automatiske oppdateringer, overføring av telemetri til det opprinnelige prosjektet og automatisk publisering er slått av.

## Valgfri påloggingsinformasjon for leverandører

Den offentlige kildekoden inneholder ingen klientlegitimasjon for tredjepartstjenester. Før oppstart angir du de variablene nedenfor som er relevante for integrasjonene du bruker. Bruk klient-ID-en for OAuth som du fikk ved registrering. Lagre aldri hemmeligheter i versjonskontrollen.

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

Installer testavhengighetene separat. Den siste kommandoen krever at prosjektet er bygd, og bruker en lokal testserver.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Bidra til Xrouter

Vi tar gjerne imot feilrettinger, nye funksjoner, dokumentasjon og oversettelser.

1. [Opprett en fork](https://github.com/mohamadkheiry/Xrouter/fork) av kodelageret, klon din egen fork og opprett en ny gren fra den nyeste versjonen av `main`.
2. Fokuser på én endring om gangen. Legg til eller oppdater tester etter behov, og kjør de relevante kontrollene ovenfor. Utelat hemmelige opplysninger, lokale innstillinger og private loggfiler.
3. Lag en commit med endringene dine og push grenen til din egen fork. Åpne siden «[Sammenlign grener på tvers av forker](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)», velg din egen fork og gren som kilde, og angi `mohamadkheiry/Xrouter:main` som mål.
4. Velg **Create pull request**. Beskriv problemet, nytten av endringen og hva du har testet. Hvis du har endret brukergrensesnittet, legger du ved et skjermbilde uten private opplysninger.

## Kilder og lisens

Xrouter er basert på [decolua/9router](https://github.com/decolua/9router) v0.6.5. Se [endringene som er tatt med](../../XROUTER-SOURCES.md), [MIT-lisensen](../../LICENSE) og [den opprinnelige dokumentasjonen](../../README.upstream.md). Bruk kommandoene og porten for Xrouter som er oppgitt på denne siden.

Copyright (c) 2024–2026 decolua and contributors.
