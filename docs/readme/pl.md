# Xrouter

Xrouter to osobista brama AI, którą stworzył Mohammad Reza Kheiry. Korzystaj z lokalnych modeli i usług dostawców chmurowych pod jednym adresem za pośrednictwem interfejsów API zgodnych z OpenAI, Gemini i Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · **Polski** · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Instalacja z kodu źródłowego

Potrzebujesz Node.js 22 i npm. Wykonaj te polecenia w katalogu projektu.

```sh
npm install
npm run build
npm start
```

Po zbudowaniu projektu w systemie Windows możesz uruchomić [Start-Xrouter.cmd](../../Start-Xrouter.cmd) zamiast `npm start`. Aby zatrzymać serwer, użyj `Ctrl+C`.

## Pierwsze logowanie

1. Otwórz sekcję „[Pulpit](http://127.0.0.1:21128/dashboard)”. Domyślnym językiem interfejsu jest perski. Inny język możesz wybrać w menu języków.
2. Hasło początkowe znajdziesz w pliku `first-login.txt` w katalogu danych. Zachowaj je w tajemnicy i ustaw nowe hasło w swoim profilu.
3. W sekcji „[Dostawcy](http://127.0.0.1:21128/dashboard/providers)” połącz konto lub usługę lokalną. W sekcji „[Punkt końcowy](http://127.0.0.1:21128/dashboard/endpoint)” utwórz osobny klucz API.
4. W kliencie zgodnym z OpenAI ustaw bazowy adres URL na `http://127.0.0.1:21128/v1` i wpisz nowy klucz API. Dostępność modeli zależy od wybranych dostawców i uprawnień konta.
5. W sekcji „[Eksplorator API](http://127.0.0.1:21128/dashboard/xrouter)” skopiuj przykładowe żądanie. Przykłady nie uruchamiają się automatycznie. Wysłanie żądania do płatnej usługi może wiązać się z opłatą.

## Ustawienia lokalne

Domyślnie serwer przyjmuje połączenia tylko z tego komputera. Zmienna `XROUTER_PORT` pozwala zmienić port, a `XROUTER_DATA_DIR` — katalog danych. Aby ustawić własne hasło początkowe, nadaj wartość zmiennej `XROUTER_INITIAL_PASSWORD` przed uruchomieniem serwera.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Podczas instalacji konta i dane z 9Router nie są importowane. Automatyczne aktualizacje, wysyłanie danych telemetrycznych do projektu źródłowego i automatyczne publikowanie są wyłączone.

## Opcjonalne dane uwierzytelniające dostawców

Publiczny kod źródłowy nie zawiera danych uwierzytelniających klientów usług zewnętrznych. Przed uruchomieniem ustaw poniższe zmienne dla używanych integracji. Użyj identyfikatora klienta OAuth uzyskanego przy rejestracji. Nigdy nie zapisuj sekretów w repozytorium.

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

## Testy

Zainstaluj osobno zależności potrzebne do testów. Ostatnie polecenie wymaga wcześniejszego zbudowania projektu i korzysta z lokalnego serwera testowego.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Jak współtworzyć Xrouter

Chętnie przyjmujemy poprawki błędów, nowe funkcje, ulepszenia dokumentacji i tłumaczenia.

1. [Utwórz fork](https://github.com/mohamadkheiry/Xrouter/fork) repozytorium, sklonuj go i utwórz nową gałąź na podstawie najnowszej wersji gałęzi `main`.
2. Skup się na jednej zmianie. W razie potrzeby dodaj lub zaktualizuj testy i uruchom odpowiednie kontrole opisane powyżej. Nie dołączaj poufnych danych, ustawień lokalnych ani prywatnych logów.
3. Zatwierdź zmiany i wypchnij gałąź do swojego forka. Otwórz stronę „[Porównanie gałęzi z różnych forków](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)”, wybierz swój fork i swoją gałąź jako źródło, a `mohamadkheiry/Xrouter:main` jako cel.
4. Wybierz **Create pull request**. Opisz problem, korzyści ze zmiany i zakres przeprowadzonych testów. Jeśli zmiana dotyczy interfejsu, dodaj zrzut ekranu bez poufnych danych.

## Źródła i licencja

Xrouter powstał na podstawie [decolua/9router](https://github.com/decolua/9router) v0.6.5. Zobacz [wprowadzone zmiany](../../XROUTER-SOURCES.md), [licencję MIT](../../LICENSE) i [oryginalną dokumentację](../../README.upstream.md). Używaj poleceń i portu Xrouter podanych na tej stronie.

Copyright (c) 2024–2026 decolua and contributors.
