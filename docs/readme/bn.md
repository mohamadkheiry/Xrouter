# Xrouter

Xrouter হলো Mohammad Reza Kheiry-এর ব্যক্তিগত এআই গেটওয়ে। OpenAI, Gemini ও Anthropic-এর সঙ্গে সামঞ্জস্যপূর্ণ API ব্যবহার করে একই ঠিকানা থেকে স্থানীয় মডেল ও ক্লাউড পরিষেবার সঙ্গে সংযোগ করুন।

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · **বাংলা** · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## সোর্স কোড থেকে ইনস্টল

প্রকল্পের ফোল্ডারে Node.js 22 ও npm দিয়ে নিচের কমান্ডগুলো চালান।

```sh
npm install
npm run build
npm start
```

বিল্ড শেষ হলে Windows-এ `npm start` এর বদলে [Start-Xrouter.cmd](../../Start-Xrouter.cmd) চালাতে পারেন। সার্ভার বন্ধ করতে `Ctrl+C` চাপুন।

## প্রথমবার সাইন ইন

1. [ড্যাশবোর্ড](http://127.0.0.1:21128/dashboard) খুলুন। প্রথমে ইন্টারফেসটি ফারসি ভাষায় দেখা যাবে। ভাষা বদলাতে ভাষার মেনু ব্যবহার করুন।
2. ডেটা ফোল্ডারের `first-login.txt` ফাইলে প্রাথমিক পাসওয়ার্ড পাবেন। এটি গোপন রাখুন এবং নিজের প্রোফাইলে নতুন পাসওয়ার্ড সেট করুন।
3. [পরিষেবা প্রদানকারী](http://127.0.0.1:21128/dashboard/providers) বিভাগে একটি অ্যাকাউন্ট বা স্থানীয় পরিষেবা যুক্ত করুন। [এন্ডপয়েন্ট](http://127.0.0.1:21128/dashboard/endpoint) বিভাগে আলাদা একটি API কী তৈরি করুন।
4. OpenAI-এর সঙ্গে সামঞ্জস্যপূর্ণ ক্লায়েন্টে বেস URL হিসেবে `http://127.0.0.1:21128/v1` সেট করে নতুন কীটি দিন। কোন মডেলগুলো ব্যবহার করতে পারবেন তা পরিষেবা প্রদানকারী ও অ্যাকাউন্টের অনুমতির ওপর নির্ভর করে।
5. নমুনা অনুরোধ কপি করতে [API এক্সপ্লোরার](http://127.0.0.1:21128/dashboard/xrouter) ব্যবহার করুন। উদাহরণগুলো স্বয়ংক্রিয়ভাবে চলে না। সশুল্ক পরিষেবায় অনুরোধ পাঠালে খরচ হতে পারে।

## স্থানীয় সেটিংস

ডিফল্টভাবে সার্ভার শুধু এই কম্পিউটার থেকে সংযোগ গ্রহণ করে। পোর্ট বদলাতে `XROUTER_PORT` এবং ডেটা ফোল্ডার বদলাতে `XROUTER_DATA_DIR` ব্যবহার করুন। নিজের পছন্দের প্রাথমিক পাসওয়ার্ড দিতে সার্ভার চালুর আগে `XROUTER_INITIAL_PASSWORD` সেট করুন।

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

এই ইনস্টলেশন 9Router থেকে অ্যাকাউন্ট বা ডেটা আমদানি করে না। স্বয়ংক্রিয় আপডেট, মূল প্রকল্পে ব্যবহারের তথ্য পাঠানো এবং স্বয়ংক্রিয় প্রকাশ বন্ধ রয়েছে।

## পরিষেবা প্রদানকারীর ঐচ্ছিক পরিচয়পত্র

সর্বজনীন সোর্স কোডে তৃতীয় পক্ষের ক্লায়েন্টের পরিচয়পত্র নেই। চালুর আগে আপনার ব্যবহৃত পরিষেবার জন্য নিচের প্রাসঙ্গিক ভেরিয়েবলগুলো সেট করুন। নিবন্ধনের সময় পাওয়া OAuth ক্লায়েন্ট আইডি ব্যবহার করুন। গোপন তথ্য কখনো রিপোজিটরিতে কমিট করবেন না।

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

## পরীক্ষা

পরীক্ষার জন্য প্রয়োজনীয় প্যাকেজগুলো আলাদাভাবে ইনস্টল করুন। শেষ কমান্ডটি চালানোর আগে বিল্ড শেষ করতে হবে। এটি একটি স্থানীয় পরীক্ষামূলক সার্ভার ব্যবহার করে।

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Xrouter-এ অবদান রাখুন

বাগ ঠিক করা, নতুন ফিচার যোগ করা, ডকুমেন্টেশন উন্নত করা ও অনুবাদের কাজে আপনার অবদানকে আমরা স্বাগত জানাই।

1. রিপোজিটরির একটি [ফর্ক তৈরি করুন](https://github.com/mohamadkheiry/Xrouter/fork)। আপনার ফর্কটি ক্লোন করে `main`-এর সর্বশেষ সংস্করণ থেকে একটি ব্রাঞ্চ তৈরি করুন।
2. একবারে একটি পরিবর্তনে মন দিন। প্রয়োজন অনুযায়ী টেস্ট যোগ বা হালনাগাদ করুন এবং উপরে উল্লেখ করা প্রাসঙ্গিক পরীক্ষাগুলো চালান। গোপন তথ্য, স্থানীয় সেটিংস ও ব্যক্তিগত লগ বাদ দিন।
3. পরিবর্তনগুলো কমিট করে ব্রাঞ্চটি আপনার ফর্কে পুশ করুন। ‘[বিভিন্ন ফর্কের মধ্যে তুলনা করুন](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)’ খুলে উৎস হিসেবে আপনার ফর্ক ও ব্রাঞ্চ বেছে নিন এবং গন্তব্য হিসেবে `mohamadkheiry/Xrouter:main` নির্ধারণ করুন।
4. **Create pull request** বেছে নিন। সমস্যাটি কী, পরিবর্তনটি কীভাবে সাহায্য করবে এবং আপনি কী কী পরীক্ষা করেছেন তা ব্যাখ্যা করুন। ইন্টারফেসে পরিবর্তন করলে ব্যক্তিগত তথ্য নেই এমন একটি স্ক্রিনশট সংযুক্ত করুন।

## উৎস ও লাইসেন্স

এই প্রকল্পটি [decolua/9router](https://github.com/decolua/9router) সংস্করণ v0.6.5-এর ওপর ভিত্তি করে তৈরি। [অন্তর্ভুক্ত পরিবর্তন](../../XROUTER-SOURCES.md), [MIT লাইসেন্স](../../LICENSE) ও [মূল নথি](../../README.upstream.md) দেখুন। Xrouter চালাতে এই পৃষ্ঠার কমান্ড ও পোর্ট ব্যবহার করুন।

Copyright (c) 2024–2026 decolua and contributors.
