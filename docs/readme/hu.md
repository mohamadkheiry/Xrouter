# Xrouter

Az Xrouter Mohammad Reza Kheiry személyes AI-átjárója. Egyetlen címen érheti el helyi modelljeit és felhőszolgáltatóit az OpenAI, a Gemini és az Anthropic szolgáltatásaival kompatibilis API-kon keresztül.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · **Magyar** · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Telepítés forráskódból

A telepítéshez Node.js 22 és npm szükséges. Futtassa az alábbi parancsokat a projekt könyvtárában.

```sh
npm install
npm run build
npm start
```

A projekt összeállítása után Windows alatt `npm start` helyett [Start-Xrouter.cmd](../../Start-Xrouter.cmd) is futtatható. A szervert a `Ctrl+C` futtatásával állíthatja le.

## Első bejelentkezés

1. Nyissa meg a „[Vezérlőpult](http://127.0.0.1:21128/dashboard)” oldalt. A felület kezdetben perzsa nyelvű. A nyelvválasztó menüben válthat másik nyelvre.
2. A kezdeti jelszót az adatkönyvtárban található `first-login.txt` fájlban találja. Tartsa titokban, és állítson be új jelszót a profiljában.
3. A „[Szolgáltatók](http://127.0.0.1:21128/dashboard/providers)” oldalon csatlakoztasson egy fiókot vagy helyi szolgáltatást. A „[Végpont](http://127.0.0.1:21128/dashboard/endpoint)” oldalon hozzon létre külön API-kulcsot.
4. Az OpenAI-kompatibilis kliensben állítsa be a `http://127.0.0.1:21128/v1` címet alap URL-ként, és adja meg az új API-kulcsot. Az elérhető modellek a szolgáltatóktól és a fiók jogosultságaitól függenek.
5. Az „[API-böngésző](http://127.0.0.1:21128/dashboard/xrouter)” oldalon másoljon ki egy mintakérést. A példák nem futnak le automatikusan. Fizetős szolgáltatás esetén a szolgáltató díjat számíthat fel a kérés elküldéséért.

## Helyi beállítások

A szerver alapértelmezés szerint csak erről a számítógépről fogad kapcsolatokat. A portot a `XROUTER_PORT`, az adatkönyvtárat a `XROUTER_DATA_DIR` változóval módosíthatja. Saját kezdeti jelszó használatához állítsa be a `XROUTER_INITIAL_PASSWORD` változót a szerver indítása előtt.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

A telepítés nem importál fiókokat vagy adatokat a 9Router rendszerből. Az automatikus frissítés, a telemetriai adatok továbbítása az eredeti projektnek és az automatikus közzététel ki van kapcsolva.

## A szolgáltatók opcionális hitelesítési adatai

A nyilvános forráskód nem tartalmazza a külső szolgáltatások klienseinek hitelesítési adatait. Indítás előtt állítsa be az alábbi változók közül azokat, amelyek a használt integrációkhoz szükségesek. Használja a regisztrációkor kapott OAuth-kliensazonosítót. Soha ne mentse a titkos adatokat a verziókezelőbe.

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

## Tesztek

A tesztek függőségeit külön telepítse. Az utolsó parancs futtatásához előbb össze kell állítani a projektet. A parancs helyi tesztszervert használ.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Hogyan járulhatsz hozzá az Xrouter fejlesztéséhez?

Szívesen fogadunk hibajavításokat, új funkciókat, dokumentációt és fordításokat.

1. [Készíts forkot](https://github.com/mohamadkheiry/Xrouter/fork) a tárolóról, klónozd a saját forkodat, majd hozz létre egy új ágat a `main` ág legfrissebb változatából.
2. Egyszerre egy módosításra összpontosíts. Szükség szerint adj hozzá új teszteket vagy frissítsd a meglévőket, majd futtasd a fent felsorolt ellenőrzések közül a módosításhoz kapcsolódókat. A commitba ne kerüljenek bizalmas adatok, helyi beállítások vagy privát naplófájlok.
3. Készíts commitot a módosításokról, majd küldd fel az ágat a saját forkodba. Nyisd meg a „[Különböző forkok ágainak összehasonlítása](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)” oldalt, forrásként válaszd ki a saját forkodat és ágadat, célként pedig a `mohamadkheiry/Xrouter:main` ágat.
4. Kattints a **Create pull request** gombra. Írd le, mi a probléma, milyen előnnyel jár a módosítás, és mit teszteltél. Ha módosítottad a felhasználói felületet, mellékelj egy bizalmas adatoktól mentes képernyőképet.

## Források és licenc

Az Xrouter alapja a [decolua/9router](https://github.com/decolua/9router) v0.6.5. Tekintse át a [beépített módosítások](../../XROUTER-SOURCES.md), a [MIT-licenc](../../LICENSE) és az [eredeti dokumentáció](../../README.upstream.md) részleteit. Az Xrouterhez az ezen az oldalon megadott parancsokat és portot használja.

Copyright (c) 2024–2026 decolua and contributors.
