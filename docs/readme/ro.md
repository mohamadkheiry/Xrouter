# Xrouter

Xrouter este gateway-ul personal de inteligență artificială al lui Mohammad Reza Kheiry. Accesează modelele locale și furnizorii de servicii cloud de la o singură adresă, prin API-uri compatibile cu OpenAI, Gemini și Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · **Română** · [Svenska](sv.md)

</div>

## Instalare din codul sursă

Rulează aceste comenzi în directorul proiectului cu Node.js 22 și npm.

```sh
npm install
npm run build
npm start
```

După compilare, pe Windows poți rula [Start-Xrouter.cmd](../../Start-Xrouter.cmd) în loc de `npm start`. Oprește serverul cu `Ctrl+C`.

## Prima autentificare

1. Deschide secțiunea [Panou de control](http://127.0.0.1:21128/dashboard). Interfața este afișată inițial în persană. Alege altă limbă din meniul de limbi.
2. Găsești parola inițială în fișierul `first-login.txt` din directorul de date. Păstreaz-o secretă și setează o parolă nouă în profilul tău.
3. Conectează un cont sau un serviciu local în secțiunea [Furnizori](http://127.0.0.1:21128/dashboard/providers). Creează o cheie API separată în secțiunea [Punct final](http://127.0.0.1:21128/dashboard/endpoint).
4. În clientul compatibil cu OpenAI, setează adresa URL de bază la `http://127.0.0.1:21128/v1` și introdu noua cheie API. Modelele disponibile depind de furnizorii tăi și de permisiunile contului tău.
5. În secțiunea [Explorator API](http://127.0.0.1:21128/dashboard/xrouter), copiază un exemplu de cerere. Exemplele nu se execută automat. Trimiterea unei cereri către un furnizor de servicii cu plată poate genera costuri.

## Setări locale

În mod implicit, serverul acceptă conexiuni numai de pe acest calculator. Folosește `XROUTER_PORT` pentru a schimba portul și `XROUTER_DATA_DIR` pentru a schimba directorul de date. Dacă vrei să alegi parola inițială, setează `XROUTER_INITIAL_PASSWORD` înainte de a porni serverul.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Această instalare nu importă conturi sau date din 9Router. Actualizările automate, trimiterea datelor de telemetrie către proiectul original și publicarea automată sunt dezactivate.

## Date de autentificare opționale pentru furnizori

Codul sursă public nu include datele de autentificare ale clienților pentru servicii terțe. Înainte de pornire, setează variabilele de mai jos pentru integrările pe care le folosești. Utilizează ID-ul de client obținut la înregistrarea OAuth. Nu include niciodată date secrete în commituri.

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

## Teste

Instalează separat dependențele pentru teste. Ultima comandă necesită finalizarea compilării și folosește un server local de testare.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Cum să contribui la Xrouter

Apreciem corecturile de erori, funcționalitățile noi, contribuțiile la documentație și traducerile.

1. Creează un [fork](https://github.com/mohamadkheiry/Xrouter/fork) al depozitului, clonează-l și creează o ramură pornind de la cea mai recentă versiune a ramurii `main`.
2. Concentrează-te pe o singură modificare. Adaugă sau actualizează testele după caz și rulează verificările relevante de mai sus. Exclude secretele, setările locale și jurnalele private.
3. Fă un commit cu modificările tale și trimite ramura în fork-ul tău printr-un push. Deschide [Compară fork-urile](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), alege fork-ul și ramura ta ca sursă și `mohamadkheiry/Xrouter:main` ca destinație.
4. Selectează **Create pull request**. Explică problema, avantajul modificării și ce ai testat. Dacă ai modificat interfața, atașează o captură de ecran fără date private.

## Surse și licență

Xrouter se bazează pe [decolua/9router](https://github.com/decolua/9router) v0.6.5. Consultă [modificările incluse](../../XROUTER-SOURCES.md), [licența MIT](../../LICENSE) și [documentația originală](../../README.upstream.md). Folosește comenzile și portul pentru Xrouter indicate pe această pagină.

Copyright (c) 2024–2026 decolua and contributors.
