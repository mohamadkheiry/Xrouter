# Xrouter

Xrouter je osobní brána pro AI, kterou vytvořil Mohammad Reza Kheiry. Připojte místní modely a cloudové služby přes jedinou adresu pomocí rozhraní API kompatibilních s OpenAI, Gemini a Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · **Čeština** · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Instalace ze zdrojového kódu

Potřebujete Node.js 22 a npm. V adresáři projektu spusťte tyto příkazy.

```sh
npm install
npm run build
npm start
```

Po sestavení projektu můžete ve Windows místo `npm start` spustit [Start-Xrouter.cmd](../../Start-Xrouter.cmd). Server zastavíte pomocí `Ctrl+C`.

## První přihlášení

1. Otevřete sekci „[Ovládací panel](http://127.0.0.1:21128/dashboard)“. Výchozím jazykem rozhraní je perština. Jiný jazyk vyberete v nabídce jazyků.
2. Počáteční heslo najdete v souboru `first-login.txt` v datovém adresáři. Nikomu ho nesdělujte a ve svém profilu si nastavte nové heslo.
3. V sekci „[Poskytovatelé](http://127.0.0.1:21128/dashboard/providers)“ připojte účet nebo místní službu. V sekci „[Koncový bod](http://127.0.0.1:21128/dashboard/endpoint)“ vytvořte samostatný klíč API.
4. V klientu kompatibilním s OpenAI nastavte základní URL na `http://127.0.0.1:21128/v1` a zadejte nový klíč API. Dostupnost modelů závisí na poskytovatelích a oprávněních vašeho účtu.
5. V sekci „[Průzkumník API](http://127.0.0.1:21128/dashboard/xrouter)“ si zkopírujte ukázkový požadavek. Ukázky se nespouštějí automaticky. Za odeslání požadavku do placené služby vám může poskytovatel účtovat poplatek.

## Místní nastavení

Ve výchozím nastavení server přijímá připojení pouze z tohoto počítače. Port změníte pomocí proměnné `XROUTER_PORT` a datový adresář pomocí `XROUTER_DATA_DIR`. Chcete-li použít vlastní počáteční heslo, nastavte před spuštěním serveru proměnnou `XROUTER_INITIAL_PASSWORD`.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Při instalaci se neimportují účty ani data z 9Router. Automatické aktualizace, odesílání telemetrie původnímu projektu a automatické publikování jsou vypnuté.

## Volitelné přihlašovací údaje poskytovatelů

Veřejně dostupný zdrojový kód neobsahuje přihlašovací údaje klientů služeb třetích stran. Před spuštěním nastavte níže uvedené proměnné pro integrace, které používáte. Použijte ID klienta OAuth získané při registraci. Nikdy neukládejte tajné údaje do repozitáře.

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

Závislosti pro testy nainstalujte zvlášť. Poslední příkaz vyžaduje sestavený projekt a používá místní testovací server.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Jak přispět do projektu Xrouter

Uvítáme opravy chyb, nové funkce, vylepšení dokumentace i překlady.

1. [Vytvořte fork](https://github.com/mohamadkheiry/Xrouter/fork) repozitáře, naklonujte ho a z nejnovější verze větve `main` vytvořte novou větev.
2. Zaměřte se na jednu změnu. Podle potřeby přidejte nebo aktualizujte testy a spusťte příslušné kontroly uvedené výše. Do commitu nezahrnujte citlivé údaje, místní nastavení ani soukromé protokoly.
3. Proveďte commit změn a odešlete větev do svého forku. Otevřete stránku „[Porovnání větví z různých forků](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)“, jako zdroj vyberte svůj fork a větev a jako cíl nastavte `mohamadkheiry/Xrouter:main`.
4. Vyberte **Create pull request**. Popište problém, přínos změny a co jste otestovali. Pokud jste upravili uživatelské rozhraní, přiložte snímek obrazovky bez citlivých údajů.

## Zdroje a licence

Xrouter vychází z projektu [decolua/9router](https://github.com/decolua/9router) v0.6.5. Projděte si [provedené změny](../../XROUTER-SOURCES.md), [licenci MIT](../../LICENSE) a [původní dokumentaci](../../README.upstream.md). Používejte příkazy a port pro Xrouter uvedené na této stránce.

Copyright (c) 2024–2026 decolua and contributors.
