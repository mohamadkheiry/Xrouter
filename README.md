# Xrouter

<div dir="rtl">

دروازهٔ شخصی هوش مصنوعی محمدرضا خیری، با پنل فارسی و مسیرهای سازگار با OpenAI، Gemini و Anthropic.

## شروع روی ویندوز

۱. پس از ساخت، فایل [Start-Xrouter.cmd](Start-Xrouter.cmd) را اجرا کنید. اگر سرور از قبل روشن است، مستقیم وارد [داشبورد](http://127.0.0.1:21128/dashboard) شوید.
۲. رمز اولیه در فایل `%APPDATA%\xrouter\first-login.txt` است. این فایل را خصوصی نگه دارید. بعد از ورود از بخش پروفایل، یک رمز شخصی انتخاب کنید. تنظیم رمز در پروفایل، رمز اولیه را برای ورود عادی از اعتبار می‌اندازد.
۳. در قسمت [ارائه‌دهندگان](http://127.0.0.1:21128/dashboard/providers) حساب یا سرویس محلی خود را اضافه کنید. از قسمت [نشانی و کلید](http://127.0.0.1:21128/dashboard/endpoint) کلید API مستقل بسازید.
۴. در [راهنمای API](http://127.0.0.1:21128/dashboard/xrouter) مسیر دلخواه را جست‌وجو و نمونهٔ درخواست را کپی کنید. نمونه‌ها به‌طور خودکار اجرا نمی‌شوند. ارسال به سرویس پولی ممکن است هزینه داشته باشد.

نشانی پایه برای برنامه‌های سازگار با OpenAI برابر `http://127.0.0.1:21128/v1` است. فهرست مدل‌های فعال به سرویس‌ها و مجوزهای حساب شما وابسته است. ورود و اطلاعات 9Router به این نصب منتقل نشده‌اند.

## نصب از کد منبع

روی Node.js 22 با npm از پوشهٔ پروژه اجرا کنید.

</div>

```sh
npm install
npm run build
npm start
```

<div dir="rtl">

برای اجرای تست‌ها وابستگی‌های پوشهٔ tests را جدا نصب کنید. برای بررسی مستقل این نسخه از دستورهای زیر استفاده کنید.

</div>

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js
node tests/xrouter-loopback.cjs
```

<div dir="rtl">

اجرای محلی به رابط لوپ‌بک محدود است. پورت و پوشهٔ داده با `XROUTER_PORT` و `XROUTER_DATA_DIR` قابل تنظیم‌اند. مسیر پیش‌فرض لینوکس و مک `~/.xrouter` است. برای تعیین رمز ورود اولیه از متغیر `XROUTER_INITIAL_PASSWORD` استفاده کنید. برای توقف دستی در پنجرهٔ اجرا Ctrl+C بزنید. در این نسخه به‌روزرسانی خودکار برنامه، ارسال آمار به پروژهٔ اصلی و انتشار خودکار غیرفعال است.

[فهرست تغییرات واردشده](XROUTER-SOURCES.md) · [مجوز MIT](LICENSE)

</div>

Based on [decolua/9router](https://github.com/decolua/9router) v0.6.5. Copyright (c) 2024–2026 decolua and contributors. See [LICENSE](LICENSE). The original documentation is retained in [README.upstream.md](README.upstream.md) for reference. Use the local commands and port above for Xrouter.

## Optional provider credentials

The public source release omits the bundled third-party client credentials. To use the corresponding integrations, set your own environment variables before starting the process. Use a matching OAuth client ID for your registration. Never commit credentials. Other providers use their normal dashboard setup.

- XROUTER_ANTIGRAVITY_CLIENT_ID
- XROUTER_ANTIGRAVITY_CLIENT_SECRET
- XROUTER_GOOGLE_AI_PLAN_CLIENT_ID
- XROUTER_GOOGLE_AI_PLAN_CLIENT_SECRET
- XROUTER_GOOGLE_CLIENT_ID
- XROUTER_GOOGLE_CLIENT_SECRET
- XROUTER_IFLOW_CLIENT_ID
- XROUTER_IFLOW_CLIENT_SECRET
- XROUTER_WINDSURF_FIREBASE_API_KEY
