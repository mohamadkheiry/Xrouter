# Xrouter

<div dir="rtl" lang="ar">

Xrouter هو بوابة الذكاء الاصطناعي الشخصية التي طوّرها محمد رضا خيري. اتصل بالنماذج المحلية والخدمات السحابية عبر عنوان واحد باستخدام واجهات متوافقة مع OpenAI وGemini وAnthropic.

</div>

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · **العربية** · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

<div dir="rtl" lang="ar">

## التثبيت من الشيفرة المصدرية

نفّذ الأوامر التالية في مجلد المشروع باستخدام Node.js 22 وnpm.

</div>

```sh
npm install
npm run build
npm start
```

<div dir="rtl" lang="ar">

بعد بناء التطبيق على Windows، يمكنك تشغيل <span dir="ltr">[Start-Xrouter.cmd](../../Start-Xrouter.cmd)</span> بدلًا من <span dir="ltr">`npm start`</span>. لإيقاف الخادم اضغط على <span dir="ltr">`Ctrl+C`</span>.

## تسجيل الدخول لأول مرة

1. افتح [لوحة التحكم](http://127.0.0.1:21128/dashboard). تظهر الواجهة بالفارسية عند التشغيل الأول. يمكنك تغييرها من قائمة اللغات.
2. ستجد كلمة المرور الأولية في ملف <span dir="ltr">`first-login.txt`</span> داخل مجلد البيانات. احتفظ بها سرًا وعيّن كلمة مرور جديدة من ملفك الشخصي.
3. أضف حسابًا أو خدمة محلية في قسم [مزوّدو الخدمة](http://127.0.0.1:21128/dashboard/providers). أنشئ مفتاح API مستقلًا في قسم [نقطة الاتصال](http://127.0.0.1:21128/dashboard/endpoint).
4. اضبط العنوان الأساسي في تطبيقك المتوافق مع OpenAI على <span dir="ltr">`http://127.0.0.1:21128/v1`</span> وأدخل المفتاح الجديد. تعتمد النماذج المتاحة على مزوّدي الخدمة وصلاحيات حسابك.
5. انسخ نموذج طلب من [مستكشف API](http://127.0.0.1:21128/dashboard/xrouter). لا تُنفّذ الأمثلة تلقائيًا. قد يترتب على إرسال طلب إلى خدمة مدفوعة رسوم.

</div>

<div dir="rtl" lang="ar">

## الإعدادات المحلية

يقبل الخادم افتراضيًا الاتصالات من هذا الحاسوب فقط. استخدم <span dir="ltr">`XROUTER_PORT`</span> لتغيير المنفذ و<span dir="ltr">`XROUTER_DATA_DIR`</span> لتغيير مجلد البيانات. لتحديد كلمة مرور أولية بنفسك، اضبط <span dir="ltr">`XROUTER_INITIAL_PASSWORD`</span> قبل تشغيل الخادم.

</div>

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

<div dir="rtl" lang="ar">

لا يستورد هذا التثبيت حسابات أو بيانات من 9Router. التحديث التلقائي وإرسال إحصاءات الاستخدام إلى المشروع الأصلي والنشر التلقائي كلها معطّلة.

## بيانات اعتماد اختيارية لمزوّدي الخدمة

لا تتضمن الشيفرة العامة بيانات اعتماد التطبيقات التابعة لجهات خارجية. اضبط المتغيرات المناسبة أدناه قبل التشغيل للخدمات التي تستخدمها. استخدم معرّف عميل OAuth الخاص بتسجيل تطبيقك. لا تحفظ أسرارًا في المستودع.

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

<div dir="rtl" lang="ar">

## الاختبارات

ثبّت تبعيات الاختبارات بشكل منفصل. يتطلب الأمر الأخير اكتمال بناء التطبيق ويستخدم خادم اختبار محليًا.

</div>

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

<div dir="rtl" lang="ar">

## المساهمة في تطوير Xrouter

نرحّب بإصلاح الأخطاء وإضافة الميزات وتحسين التوثيق والترجمة.

1. استخدم [Fork](https://github.com/mohamadkheiry/Xrouter/fork) لإنشاء نسخة من المستودع في حسابك. استنسخها على جهازك وأنشئ فرعًا جديدًا من أحدث نسخة من <span dir="ltr">`main`</span>.
2. ركّز على تغيير واحد. أضف الاختبارات أو حدّثها عند الحاجة وشغّل الاختبارات المناسبة أعلاه. لا ترفع الأسرار أو الإعدادات المحلية أو السجلات الخاصة.
3. سجّل تغييراتك وارفع الفرع إلى نسختك من المستودع. افتح [مقارنة النسخ المتفرعة](https://github.com/mohamadkheiry/Xrouter/compare) (<span dir="ltr">**compare across forks**</span>) وحدّد نسختك وفرعك كمصدر و<span dir="ltr">`mohamadkheiry/Xrouter:main`</span> كوجهة.
4. اختر <span dir="ltr">**Create pull request**</span>. اشرح المشكلة وفائدة التغيير وما اختبرته. عند تعديل الواجهة، أرفق لقطة شاشة خالية من البيانات الخاصة.

## المصادر والترخيص

يعتمد Xrouter على الإصدار v0.6.5 من <span dir="ltr">[decolua/9router](https://github.com/decolua/9router)</span>. راجع [التغييرات المضمّنة](../../XROUTER-SOURCES.md) و[ترخيص MIT](../../LICENSE) و[الوثائق الأصلية](../../README.upstream.md). استخدم أوامر Xrouter والمنفذ الموضّح في هذه الصفحة.

</div>

Copyright (c) 2024–2026 decolua and contributors.
