# Xrouter

<div dir="rtl" lang="ur">

Xrouter محمد رضا خیری کا ذاتی اے آئی گیٹ وے ہے۔ ایک ہی پتے سے مقامی ماڈلز اور کلاؤڈ سروسز تک رسائی حاصل کریں۔ اس کے انٹرفیس OpenAI، Gemini اور Anthropic کے ساتھ مطابقت رکھتے ہیں۔

</div>

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · **اردو** · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

<div dir="rtl" lang="ur">

## سورس کوڈ سے تنصیب

پروجیکٹ کے فولڈر میں Node.js 22 اور npm کے ساتھ یہ کمانڈز چلائیں۔

</div>

```sh
npm install
npm run build
npm start
```

<div dir="rtl" lang="ur">

بلڈ مکمل ہونے کے بعد Windows پر <span dir="ltr">`npm start`</span> کے بجائے <span dir="ltr">[Start-Xrouter.cmd](../../Start-Xrouter.cmd)</span> چلا سکتے ہیں۔ سرور روکنے کے لیے <span dir="ltr">`Ctrl+C`</span> دبائیں۔

## پہلی بار لاگ اِن

1. [ڈیش بورڈ](http://127.0.0.1:21128/dashboard) کھولیں۔ ابتدا میں انٹرفیس فارسی میں ہوتا ہے۔ زبان بدلنے کے لیے زبانوں کا مینو استعمال کریں۔
2. ابتدائی پاس ورڈ ڈیٹا فولڈر کی فائل <span dir="ltr">`first-login.txt`</span> میں ہے۔ اسے خفیہ رکھیں اور پروفائل میں نیا پاس ورڈ مقرر کریں۔
3. [سروس فراہم کنندگان](http://127.0.0.1:21128/dashboard/providers) میں اپنا اکاؤنٹ یا مقامی سروس شامل کریں۔ [اینڈ پوائنٹ](http://127.0.0.1:21128/dashboard/endpoint) میں ایک الگ API کلید بنائیں۔
4. OpenAI سے مطابقت رکھنے والی ایپ میں بنیادی پتا <span dir="ltr">`http://127.0.0.1:21128/v1`</span> رکھیں اور نئی کلید درج کریں۔ دستیاب ماڈلز کا انحصار آپ کے سروس فراہم کنندگان اور اکاؤنٹ کی اجازتوں پر ہے۔
5. نمونہ درخواست [API ایکسپلورر](http://127.0.0.1:21128/dashboard/xrouter) سے کاپی کریں۔ مثالیں خود بخود نہیں چلتیں۔ معاوضہ لینے والی سروس کو درخواست بھیجنے پر فیس لگ سکتی ہے۔

</div>

<div dir="rtl" lang="ur">

## مقامی ترتیبات

پہلے سے طے شدہ ترتیبات میں سرور صرف اسی کمپیوٹر سے کنکشن قبول کرتا ہے۔ پورٹ بدلنے کے لیے <span dir="ltr">`XROUTER_PORT`</span> اور ڈیٹا فولڈر بدلنے کے لیے <span dir="ltr">`XROUTER_DATA_DIR`</span> استعمال کریں۔ اپنی پسند کا ابتدائی پاس ورڈ رکھنے کے لیے سرور شروع کرنے سے پہلے <span dir="ltr">`XROUTER_INITIAL_PASSWORD`</span> مقرر کریں۔

</div>

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

<div dir="rtl" lang="ur">

اس تنصیب میں 9Router سے اکاؤنٹ یا ڈیٹا درآمد نہیں ہوتا۔ خودکار اپ ڈیٹ، اصل پروجیکٹ کو استعمال کے اعداد و شمار بھیجنے اور خودکار اشاعت کی سہولتیں بند ہیں۔

## سروسز کے لیے اختیاری اسناد

عوامی سورس کوڈ میں تیسرے فریق کی ایپس کی اسناد شامل نہیں ہیں۔ سرور شروع کرنے سے پہلے ذیل میں اپنی سروسز سے متعلق متغیرات مقرر کریں۔ اپنی رجسٹریشن کی OAuth کلائنٹ آئی ڈی استعمال کریں۔ خفیہ معلومات کبھی ریپوزٹری میں محفوظ نہ کریں۔

</div>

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

<div dir="rtl" lang="ur">

## ٹیسٹ

ٹیسٹ کے لیے درکار پیکیج الگ سے انسٹال کریں۔ آخری کمانڈ کے لیے بلڈ مکمل ہونا ضروری ہے۔ اس میں مقامی ٹیسٹ سرور استعمال ہوتا ہے۔

</div>

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

<div dir="rtl" lang="ur">

## Xrouter کی ترقی میں حصہ لیں

آپ خرابیوں کو دور کرنے، نئی خصوصیات شامل کرنے، دستاویزات بہتر بنانے یا ترجمہ کرنے میں مدد کر سکتے ہیں۔

1. [Fork](https://github.com/mohamadkheiry/Xrouter/fork) کے ذریعے اپنے اکاؤنٹ میں ریپوزٹری کی نقل بنائیں۔ اسے اپنے کمپیوٹر پر کلون کریں اور <span dir="ltr">`main`</span> کے تازہ ترین ورژن سے نئی برانچ بنائیں۔
2. ایک وقت میں ایک تبدیلی پر توجہ دیں۔ ضرورت کے مطابق ٹیسٹ شامل یا اپ ڈیٹ کریں اور اوپر دیے گئے متعلقہ ٹیسٹ چلائیں۔ خفیہ معلومات، مقامی ترتیبات اور نجی لاگز شامل نہ کریں۔
3. تبدیلیاں کمیٹ کریں اور برانچ اپنے فورک پر پش کریں۔ [فورکس کا موازنہ](https://github.com/mohamadkheiry/Xrouter/compare) (<span dir="ltr">**compare across forks**</span>) کھولیں، اپنے فورک اور برانچ کو ماخذ اور <span dir="ltr">`mohamadkheiry/Xrouter:main`</span> کو منزل کے طور پر منتخب کریں۔
4. <span dir="ltr">**Create pull request**</span> منتخب کریں۔ مسئلہ، تبدیلی کا فائدہ اور ٹیسٹ کی تفصیل لکھیں۔ انٹرفیس میں تبدیلی کی صورت میں ایسا اسکرین شاٹ شامل کریں جس میں نجی معلومات نہ ہوں۔

## ماخذ اور لائسنس

یہ پروجیکٹ <span dir="ltr">[decolua/9router](https://github.com/decolua/9router)</span> کے ورژن v0.6.5 پر مبنی ہے۔ [شامل تبدیلیاں](../../XROUTER-SOURCES.md)، [MIT لائسنس](../../LICENSE) اور [اصل دستاویزات](../../README.upstream.md) دیکھیں۔ Xrouter کے لیے اسی صفحے پر دی گئی کمانڈز اور پورٹ استعمال کریں۔

</div>

Copyright (c) 2024–2026 decolua and contributors.
