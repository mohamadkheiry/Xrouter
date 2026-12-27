# Xrouter

<div dir="rtl" lang="fa">

Xrouter دروازهٔ شخصی هوش مصنوعی محمدرضا خیری است. با یک نشانی به مدل‌های محلی و سرویس‌های ابری متصل شوید و از رابط‌های سازگار با OpenAI، Gemini و Anthropic استفاده کنید.

</div>

<div dir="ltr">

[English](../../README.md) · **فارسی** · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

<div dir="rtl" lang="fa">

## نصب از کد منبع

دستورهای زیر را با Node.js 22 و npm در پوشهٔ پروژه اجرا کنید.

</div>

```sh
npm install
npm run build
npm start
```

<div dir="rtl" lang="fa">

در ویندوز، پس از ساخت برنامه می‌توانید به‌جای <span dir="ltr">`npm start`</span> فایل <span dir="ltr">[Start-Xrouter.cmd](../../Start-Xrouter.cmd)</span> را اجرا کنید. برای توقف سرور <span dir="ltr">`Ctrl+C`</span> را بزنید.

## اولین ورود

1. [داشبورد](http://127.0.0.1:21128/dashboard) را باز کنید. زبان اولیهٔ پنل فارسی است. برای تغییر آن از منوی زبان استفاده کنید.
2. رمز اولیه را در فایل <span dir="ltr">`first-login.txt`</span> در پوشهٔ داده‌ها پیدا کنید. آن را محرمانه نگه دارید و پس از ورود در پروفایل خود رمز تازه‌ای تعیین کنید.
3. در بخش [ارائه‌دهندگان](http://127.0.0.1:21128/dashboard/providers) یک حساب یا سرویس محلی اضافه کنید. در بخش [نشانی و کلید](http://127.0.0.1:21128/dashboard/endpoint) یک کلید API جداگانه بسازید.
4. در برنامهٔ سازگار با OpenAI، نشانی پایه را روی <span dir="ltr">`http://127.0.0.1:21128/v1`</span> تنظیم و کلید تازه را وارد کنید. مدل‌های در دسترس به سرویس‌ها و مجوزهای حساب شما بستگی دارند.
5. از [راهنمای API](http://127.0.0.1:21128/dashboard/xrouter) نمونهٔ درخواست را کپی کنید. نمونه‌ها خودکار اجرا نمی‌شوند. ارسال درخواست به سرویس پولی ممکن است هزینه داشته باشد.

</div>

<div dir="rtl" lang="fa">

در [راهنمای ارتباط زنده و سرویس‌های مستقیم](../live-and-direct.md) مسیرهای مکالمهٔ صوتی، تبدیل گفتار به متن و استخراج متن از اسناد را ببینید. برای بررسی تعداد درخواست‌ها، توکن‌ها و هزینهٔ هر کلید، [گزارش مصرف به تفکیک کلید](../usage-by-key.md) را بخوانید.

## تنظیمات محلی

در حالت پیش‌فرض فقط از همین رایانه می‌توانید به سرور متصل شوید. برای تغییر پورت از <span dir="ltr">`XROUTER_PORT`</span> و برای تغییر پوشهٔ داده‌ها از <span dir="ltr">`XROUTER_DATA_DIR`</span> استفاده کنید. برای تعیین رمز اولیهٔ دلخواه، پیش از اجرای سرور متغیر <span dir="ltr">`XROUTER_INITIAL_PASSWORD`</span> را تنظیم کنید.

</div>

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

<div dir="rtl" lang="fa">

این نسخه حساب‌ها و داده‌های 9Router را وارد نمی‌کند. به‌روزرسانی خودکار، ارسال آمار به پروژهٔ اصلی و انتشار خودکار غیرفعال‌اند.

## اطلاعات اختیاری اتصال به سرویس‌ها

کد منبع عمومی شامل اطلاعات محرمانهٔ اتصال به سرویس‌های دیگر نیست. پیش از اجرا، فقط متغیرهای مربوط به سرویس‌های مورد استفاده‌تان را از فهرست زیر تنظیم کنید. شناسهٔ کلاینت OAuth باید مربوط به برنامهٔ ثبت‌شدهٔ خودتان باشد. هرگز اطلاعات محرمانه را در مخزن ثبت نکنید.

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

<div dir="rtl" lang="fa">

## آزمون‌ها

وابستگی‌های آزمون‌ها را جداگانه نصب کنید. دستور آخر به نسخهٔ ساخته‌شدهٔ برنامه نیاز دارد و از یک سرور آزمایشی محلی استفاده می‌کند.

</div>

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

<div dir="rtl" lang="fa">

## مشارکت در توسعهٔ Xrouter

از رفع باگ، افزودن قابلیت، بهبود مستندات و ترجمه استقبال می‌کنیم.

1. با گزینهٔ [Fork](https://github.com/mohamadkheiry/Xrouter/fork) یک کپی از مخزن در حساب خودتان بسازید. آن را روی رایانهٔ خود کلون کنید و از آخرین نسخهٔ شاخهٔ <span dir="ltr">`main`</span> یک شاخهٔ جدید بسازید.
2. در هر پول‌ریکوئست روی یک تغییر تمرکز کنید. در صورت نیاز تست بنویسید یا تست‌های قبلی را به‌روز کنید و آزمون‌های مرتبط بالا را اجرا کنید. رمزها، کلیدها، تنظیمات محلی و گزارش‌های خصوصی را وارد مخزن نکنید.
3. تغییرات را کامیت کنید و شاخه را به فورک خودتان بفرستید. در صفحهٔ [مقایسهٔ فورک‌ها](https://github.com/mohamadkheiry/Xrouter/compare) (<span dir="ltr">**compare across forks**</span>)، فورک و شاخهٔ خود را به‌عنوان مبدأ و <span dir="ltr">`mohamadkheiry/Xrouter:main`</span> را به‌عنوان مقصد انتخاب کنید.
4. روی <span dir="ltr">**Create pull request**</span> بزنید. مشکل، فایدهٔ تغییر و نتیجهٔ تست‌ها را کوتاه توضیح بدهید. برای تغییرات ظاهری، تصویری از صفحه بگذارید که اطلاعات خصوصی در آن دیده نشود.

## منابع و مجوز

این پروژه بر پایهٔ نسخهٔ v0.6.5 از <span dir="ltr">[decolua/9router](https://github.com/decolua/9router)</span> ساخته شده است. [فهرست تغییرات](../../XROUTER-SOURCES.md)، [مجوز MIT](../../LICENSE) و [مستندات اصلی](../../README.upstream.md) را ببینید. برای اجرای Xrouter از دستورها و پورت همین صفحه استفاده کنید.

</div>

Copyright (c) 2024–2026 decolua and contributors.
