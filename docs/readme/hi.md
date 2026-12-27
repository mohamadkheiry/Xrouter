# Xrouter

Xrouter, Mohammad Reza Kheiry का निजी एआई गेटवे है। OpenAI, Gemini और Anthropic के साथ संगत API के ज़रिए एक ही पते से अपने स्थानीय मॉडल और क्लाउड सेवाओं से जुड़ें।

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · **हिन्दी** · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## सोर्स कोड से इंस्टॉल करें

प्रोजेक्ट फ़ोल्डर में Node.js 22 और npm के साथ ये कमांड चलाएँ।

```sh
npm install
npm run build
npm start
```

बिल्ड पूरा होने के बाद Windows पर `npm start` की जगह [Start-Xrouter.cmd](../../Start-Xrouter.cmd) चला सकते हैं। सर्वर रोकने के लिए `Ctrl+C` दबाएँ।

## पहली बार साइन इन करें

1. [डैशबोर्ड](http://127.0.0.1:21128/dashboard) खोलें। शुरुआत में इंटरफ़ेस फ़ारसी में दिखता है। भाषा बदलने के लिए भाषा मेन्यू का इस्तेमाल करें।
2. शुरुआती पासवर्ड डेटा फ़ोल्डर की `first-login.txt` फ़ाइल में मिलेगा। इसे निजी रखें और अपनी प्रोफ़ाइल में नया पासवर्ड सेट करें।
3. [सेवा प्रदाता](http://127.0.0.1:21128/dashboard/providers) में कोई खाता या स्थानीय सेवा जोड़ें। [एंडपॉइंट](http://127.0.0.1:21128/dashboard/endpoint) में एक अलग API कुंजी बनाएँ।
4. अपने OpenAI-संगत क्लाइंट में बेस URL के लिए `http://127.0.0.1:21128/v1` सेट करें और नई कुंजी डालें। उपलब्ध मॉडल आपके सेवा प्रदाताओं और खाते की अनुमतियों पर निर्भर हैं।
5. नमूना अनुरोध कॉपी करने के लिए [API एक्सप्लोरर](http://127.0.0.1:21128/dashboard/xrouter) खोलें। उदाहरण अपने आप नहीं चलते। सशुल्क सेवा को अनुरोध भेजने पर शुल्क लग सकता है।

## स्थानीय सेटिंग

डिफ़ॉल्ट रूप से सर्वर सिर्फ़ इसी कंप्यूटर से कनेक्शन स्वीकार करता है। पोर्ट बदलने के लिए `XROUTER_PORT` और डेटा फ़ोल्डर बदलने के लिए `XROUTER_DATA_DIR` का इस्तेमाल करें। अपना शुरुआती पासवर्ड तय करने के लिए सर्वर शुरू करने से पहले `XROUTER_INITIAL_PASSWORD` सेट करें।

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

यह इंस्टॉलेशन 9Router से खाते या डेटा आयात नहीं करता। अपने आप अपडेट करना, मूल प्रोजेक्ट को उपयोग के आँकड़े भेजना और अपने आप प्रकाशित करना बंद है।

## सेवा प्रदाताओं के वैकल्पिक क्रेडेंशियल

सार्वजनिक सोर्स कोड में तीसरे पक्ष के क्लाइंट क्रेडेंशियल शामिल नहीं हैं। सर्वर शुरू करने से पहले अपनी सेवाओं के लिए नीचे दिए गए संबंधित वेरिएबल सेट करें। अपने पंजीकरण की OAuth क्लाइंट आईडी इस्तेमाल करें। गोपनीय जानकारी कभी भी रिपॉज़िटरी में कमिट न करें।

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

## टेस्ट

टेस्ट के लिए ज़रूरी पैकेज अलग से इंस्टॉल करें। आखिरी कमांड के लिए बिल्ड पूरा होना चाहिए। यह एक स्थानीय टेस्ट सर्वर का इस्तेमाल करती है।

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Xrouter के विकास में योगदान दें

बग ठीक करने, नई सुविधाएँ जोड़ने, दस्तावेज़ सुधारने और अनुवाद करने में आपका स्वागत है।

1. [Fork](https://github.com/mohamadkheiry/Xrouter/fork) से अपने खाते में रिपॉज़िटरी की कॉपी बनाएँ। अपने फ़ोर्क को क्लोन करें और `main` के ताज़ा संस्करण से नई ब्रांच बनाएँ।
2. एक बार में एक बदलाव पर ध्यान दें। ज़रूरत के मुताबिक टेस्ट जोड़ें या अपडेट करें और ऊपर दिए गए संबंधित टेस्ट चलाएँ। गोपनीय जानकारी, स्थानीय सेटिंग और निजी लॉग शामिल न करें।
3. बदलाव कमिट करें और ब्रांच अपने फ़ोर्क पर पुश करें। [फ़ोर्क की तुलना](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**) खोलें। स्रोत के तौर पर अपना फ़ोर्क और ब्रांच चुनें और लक्ष्य के तौर पर `mohamadkheiry/Xrouter:main` चुनें।
4. **Create pull request** चुनें। समस्या, बदलाव का फ़ायदा और आपने क्या जाँचा है, यह बताएँ। इंटरफ़ेस में बदलाव के लिए ऐसा स्क्रीनशॉट जोड़ें जिसमें निजी जानकारी न हो।

## स्रोत और लाइसेंस

यह प्रोजेक्ट [decolua/9router](https://github.com/decolua/9router) के संस्करण v0.6.5 पर आधारित है। [शामिल बदलाव](../../XROUTER-SOURCES.md), [MIT लाइसेंस](../../LICENSE) और [मूल दस्तावेज़](../../README.upstream.md) देखें। Xrouter के लिए इसी पेज पर दिए गए कमांड और पोर्ट का इस्तेमाल करें।

Copyright (c) 2024–2026 decolua and contributors.
