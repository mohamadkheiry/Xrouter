# Xrouter

Ang Xrouter ang personal na AI gateway ni Mohammad Reza Kheiry. Sa iisang address, kumonekta sa mga lokal na modelo at cloud provider gamit ang mga API na tugma sa OpenAI, Gemini at Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · **Tagalog** · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Pag-install mula sa source code

Patakbuhin ang mga utos na ito sa folder ng proyekto gamit ang Node.js 22 at npm.

```sh
npm install
npm run build
npm start
```

Pagkatapos ng build, puwedeng patakbuhin ang [Start-Xrouter.cmd](../../Start-Xrouter.cmd) sa Windows sa halip na `npm start`. Pindutin ang `Ctrl+C` para ihinto ang server.

## Unang pag-sign in

1. Buksan ang [Dashboard](http://127.0.0.1:21128/dashboard). Persian ang unang wika ng interface. Maaari itong palitan sa menu ng wika.
2. Makikita ang unang password sa file na `first-login.txt` sa folder ng data. Itago ito at magtakda ng bagong password sa iyong profile.
3. Magdagdag ng account o lokal na serbisyo sa [Mga provider](http://127.0.0.1:21128/dashboard/providers). Gumawa ng hiwalay na API key sa [Endpoint](http://127.0.0.1:21128/dashboard/endpoint).
4. Sa client na tugma sa OpenAI, itakda ang base URL sa `http://127.0.0.1:21128/v1` at ilagay ang bagong key. Nakadepende sa mga provider at pahintulot ng iyong account ang mga modelong magagamit mo.
5. Kumopya ng halimbawang kahilingan mula sa [API explorer](http://127.0.0.1:21128/dashboard/xrouter). Hindi awtomatikong ipinapadala ang mga halimbawa. Maaaring may singil kapag nagpadala ka ng kahilingan sa bayad na serbisyo.

## Mga lokal na setting

Bilang default, tumatanggap lang ang server ng koneksiyon mula sa computer na ito. Gamitin ang `XROUTER_PORT` para baguhin ang port at `XROUTER_DATA_DIR` para baguhin ang folder ng data. Para pumili ng sarili mong unang password, itakda ang `XROUTER_INITIAL_PASSWORD` bago simulan ang server.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Hindi nag-i-import ang instalasyong ito ng mga account o data mula sa 9Router. Naka-off ang awtomatikong pag-update, pagpapadala ng datos ng paggamit sa orihinal na proyekto at awtomatikong paglalathala.

## Opsyonal na kredensiyal para sa mga provider

Hindi kasama sa pampublikong source code ang mga kredensiyal ng mga third-party client. Bago paandarin ang server, itakda ang mga variable sa ibaba para sa mga serbisyong gamit mo. Gamitin ang OAuth client ID mula sa iyong pagpaparehistro. Huwag kailanman mag-commit ng mga lihim na datos.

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

## Mga pagsubok

I-install nang hiwalay ang mga dependency para sa pagsubok. Kailangan ng kumpletong build para sa huling utos, na gumagamit ng lokal na server para sa pagsubok.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Mag-ambag sa Xrouter

Malugod naming tinatanggap ang mga pag-aayos ng bug, bagong feature, pagpapahusay sa dokumentasyon, at pagsasalin.

1. [Gumawa ng fork](https://github.com/mohamadkheiry/Xrouter/fork) ng repository, i-clone ang iyong fork, at gumawa ng branch mula sa pinakabagong bersyon ng `main`.
2. Tumutok sa isang pagbabago lang sa bawat pagkakataon. Magdagdag o mag-update ng mga test kung kailangan at patakbuhin ang mga kaugnay na pagsusuri sa itaas. Huwag isama ang kumpidensiyal na impormasyon, mga lokal na setting, o mga pribadong log.
3. I-commit ang mga pagbabago at i-push ang branch sa iyong fork. Buksan ang [Paghambingin ang mga fork](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), piliin ang iyong fork at branch bilang pinagmulan, at itakda ang `mohamadkheiry/Xrouter:main` bilang destinasyon.
4. Piliin ang **Create pull request**. Ipaliwanag ang problema, ang pakinabang ng pagbabago, at kung ano ang sinubukan mo. Kung binago mo ang interface, maglakip ng screenshot na walang pribadong datos.

## Pinagmulan at lisensiya

Nakabatay sa [decolua/9router](https://github.com/decolua/9router) v0.6.5. Tingnan ang [mga kasamang pagbabago](../../XROUTER-SOURCES.md), [lisensiyang MIT](../../LICENSE) at [orihinal na dokumentasyon](../../README.upstream.md). Para sa Xrouter, gamitin ang mga utos at port na nasa pahinang ito.

Copyright (c) 2024–2026 decolua and contributors.
