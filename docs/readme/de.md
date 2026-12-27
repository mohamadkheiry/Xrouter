# Xrouter

Xrouter ist das persönliche KI-Gateway von Mohammad Reza Kheiry. Über eine einzige Adresse greifen Sie auf lokale Modelle und Cloud-Anbieter zu. Die APIs sind mit OpenAI, Gemini und Anthropic kompatibel.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · **Deutsch** · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Installation aus dem Quellcode

Führen Sie diese Befehle mit Node.js 22 und npm im Projektverzeichnis aus.

```sh
npm install
npm run build
npm start
```

Nach dem Build können Sie unter Windows statt `npm start` auch [Start-Xrouter.cmd](../../Start-Xrouter.cmd) ausführen. Mit `Ctrl+C` stoppen Sie den Server.

## Erste Anmeldung

1. Öffnen Sie das [Dashboard](http://127.0.0.1:21128/dashboard). Die Oberfläche ist zunächst auf Persisch eingestellt. Über das Sprachmenü können Sie die Sprache wechseln.
2. Das ursprüngliche Passwort finden Sie im Datenverzeichnis in der Datei `first-login.txt`. Halten Sie es geheim und legen Sie in Ihrem Profil ein neues Passwort fest.
3. Verbinden Sie unter [Anbieter](http://127.0.0.1:21128/dashboard/providers) ein Konto oder einen lokalen Dienst. Erstellen Sie unter [Endpunkt](http://127.0.0.1:21128/dashboard/endpoint) einen separaten API-Schlüssel.
4. Legen Sie in Ihrem OpenAI-kompatiblen Client `http://127.0.0.1:21128/v1` als Basis-URL fest und geben Sie den neuen API-Schlüssel ein. Welche Modelle verfügbar sind, hängt von Ihren Anbietern und Ihren Kontoberechtigungen ab.
5. Kopieren Sie mit dem [API-Explorer](http://127.0.0.1:21128/dashboard/xrouter) eine Beispielanfrage. Die Beispiele werden nicht automatisch ausgeführt. Bei Anfragen an kostenpflichtige Anbieter können Gebühren anfallen.

## Lokale Einstellungen

Standardmäßig nimmt der Server nur Verbindungen von diesem Computer an. Mit `XROUTER_PORT` ändern Sie den Port und mit `XROUTER_DATA_DIR` das Datenverzeichnis. Um ein eigenes Startpasswort festzulegen, setzen Sie vor dem Serverstart die Variable `XROUTER_INITIAL_PASSWORD`.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Diese Installation übernimmt weder Konten noch Daten aus 9Router. Automatische Updates, die Übermittlung von Telemetriedaten an das Ursprungsprojekt und die automatische Veröffentlichung sind deaktiviert.

## Optionale Zugangsdaten für Anbieter

Der öffentliche Quellcode enthält keine Client-Zugangsdaten von Drittanbietern. Setzen Sie vor dem Start die unten aufgeführten Variablen für die von Ihnen genutzten Integrationen. Verwenden Sie die Client-ID aus Ihrer OAuth-Registrierung. Speichern Sie niemals vertrauliche Zugangsdaten im Repository.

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

Installieren Sie die Testabhängigkeiten separat. Der letzte Befehl setzt einen abgeschlossenen Build voraus und verwendet einen lokalen Testserver.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Zu Xrouter beitragen

Wir freuen uns über Fehlerbehebungen, neue Funktionen, Beiträge zur Dokumentation und Übersetzungen.

1. Wähle [Fork erstellen](https://github.com/mohamadkheiry/Xrouter/fork), klone deinen Fork und lege einen Branch auf Basis des aktuellen Stands von `main` an.
2. Konzentriere dich auf eine Änderung. Ergänze oder aktualisiere bei Bedarf die Tests und führe die passenden Prüfungen aus dem vorherigen Abschnitt aus. Lass vertrauliche Daten, lokale Einstellungen und private Protokolle weg.
3. Erstelle einen Commit mit deinen Änderungen und pushe den Branch in deinen Fork. Öffne [Forks vergleichen](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), wähle deinen Fork und deinen Branch als Quelle und `mohamadkheiry/Xrouter:main` als Ziel.
4. Wähle **Create pull request**. Beschreibe das Problem, den Nutzen der Änderung und was du getestet hast. Füge bei Änderungen an der Benutzeroberfläche einen Screenshot ohne private Daten hinzu.

## Quellen und Lizenz

Grundlage ist [decolua/9router](https://github.com/decolua/9router) v0.6.5. Siehe auch [enthaltene Änderungen](../../XROUTER-SOURCES.md), [MIT-Lizenz](../../LICENSE) und [ursprüngliche Dokumentation](../../README.upstream.md). Verwenden Sie die auf dieser Seite angegebenen Xrouter-Befehle und den hier genannten Port.

Copyright (c) 2024–2026 decolua and contributors.
