# Xrouter

Xrouter on henkilökohtainen tekoäly-yhdyskäytävä, jonka on kehittänyt Mohammad Reza Kheiry. Käytä paikallisia malleja ja pilvipalveluja samasta osoitteesta OpenAI-, Gemini- ja Anthropic-yhteensopivien rajapintojen kautta.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · **Suomi** · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Asennus lähdekoodista

Tarvitset Node.js 22:n ja npm:n. Suorita seuraavat komennot projektihakemistossa.

```sh
npm install
npm run build
npm start
```

Kun koonti on valmis, voit Windowsissa käynnistää palvelimen komennon `npm start` sijaan tiedostolla [Start-Xrouter.cmd](../../Start-Xrouter.cmd). Pysäytä palvelin suorittamalla `Ctrl+C`.

## Ensimmäinen kirjautuminen

1. Avaa [Hallintapaneeli](http://127.0.0.1:21128/dashboard). Käyttöliittymän kieli on aluksi persia. Voit vaihtaa kielen kielivalikosta.
2. Alkusalasana on datahakemiston tiedostossa `first-login.txt`. Pidä se salassa ja aseta uusi salasana profiilissasi.
3. Liitä tili tai paikallinen palvelu kohdassa [Palveluntarjoajat](http://127.0.0.1:21128/dashboard/providers). Luo erillinen API-avain kohdassa [Päätepiste](http://127.0.0.1:21128/dashboard/endpoint).
4. Aseta OpenAI-yhteensopivan asiakasohjelman perusosoitteeksi `http://127.0.0.1:21128/v1` ja anna uusi API-avain. Käytettävissä olevat mallit riippuvat palveluntarjoajista ja tilisi käyttöoikeuksista.
5. Avaa [API-selain](http://127.0.0.1:21128/dashboard/xrouter) ja kopioi esimerkkipyyntö. Esimerkkejä ei suoriteta automaattisesti. Pyynnön lähettämisestä maksulliseen palveluun voi aiheutua kuluja.

## Paikalliset asetukset

Oletuksena palvelin hyväksyy yhteyksiä vain tältä tietokoneelta. Vaihda portti muuttujalla `XROUTER_PORT` ja datahakemisto muuttujalla `XROUTER_DATA_DIR`. Jos haluat valita alkusalasanan itse, aseta `XROUTER_INITIAL_PASSWORD` ennen palvelimen käynnistämistä.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Asennus ei tuo tilejä tai tietoja 9Routerista. Automaattiset päivitykset, telemetriatietojen lähetys alkuperäiseen projektiin ja automaattinen julkaisu on poistettu käytöstä.

## Palveluntarjoajien valinnaiset tunnistetiedot

Julkinen lähdekoodi ei sisällä kolmansien osapuolten palveluiden asiakassovellusten tunnistetietoja. Aseta ennen käynnistystä alla olevista muuttujista ne, joita käyttämäsi integraatiot tarvitsevat. Käytä rekisteröinnin yhteydessä saamaasi OAuth-asiakastunnusta. Älä koskaan tallenna salaisuuksia versionhallintaan.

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

## Testit

Asenna testien riippuvuudet erikseen. Viimeinen komento edellyttää valmista koontia ja käyttää paikallista testipalvelinta.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Näin osallistut Xrouterin kehittämiseen

Otamme mielellämme vastaan virheenkorjauksia, uusia ominaisuuksia, dokumentaatiota ja käännöksiä.

1. [Luo oma forkki](https://github.com/mohamadkheiry/Xrouter/fork) arkistosta, kloonaa oma forkkisi ja luo uusi haara `main`-haaran uusimmasta versiosta.
2. Keskity yhteen muutokseen. Lisää tai päivitä testejä tarpeen mukaan ja suorita yllä luetelluista tarkistuksista ne, jotka koskevat muutostasi. Jätä salaiset tiedot, paikalliset asetukset ja yksityiset lokit pois muutoksista.
3. Tee muutoksista commit ja lähetä haara omaan forkkiisi. Avaa sivu ”[Haarojen vertailu eri forkkien välillä](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)”, valitse lähteeksi oma forkkisi ja haarasi sekä kohteeksi `mohamadkheiry/Xrouter:main`.
4. Valitse **Create pull request**. Kerro, mikä ongelma on, mitä hyötyä muutoksesta on ja mitä testasit. Jos muutit käyttöliittymää, liitä mukaan kuvakaappaus, jossa ei näy luottamuksellisia tietoja.

## Lähteet ja lisenssi

Xrouter perustuu versioon [decolua/9router](https://github.com/decolua/9router) v0.6.5. Katso [mukana olevat muutokset](../../XROUTER-SOURCES.md), [MIT-lisenssi](../../LICENSE) ja [alkuperäinen dokumentaatio](../../README.upstream.md). Käytä tällä sivulla annettuja Xrouterin komentoja ja porttia.

Copyright (c) 2024–2026 decolua and contributors.
