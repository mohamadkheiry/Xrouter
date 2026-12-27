# Xrouter

<div dir="rtl" lang="he">

Xrouter הוא שער הבינה המלאכותית האישי של Mohammad Reza Kheiry. אפשר להתחבר למודלים מקומיים ולספקי ענן דרך כתובת אחת באמצעות ממשקים תואמי OpenAI, Gemini ו־Anthropic.

</div>

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · **עברית** · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

<div dir="rtl" lang="he">

## התקנה מקוד המקור

יש להריץ את הפקודות הבאות בתיקיית הפרויקט באמצעות Node.js 22 ו־npm.

</div>

```sh
npm install
npm run build
npm start
```

<div dir="rtl" lang="he">

לאחר הבנייה, ב־Windows אפשר להפעיל את <span dir="ltr">[Start-Xrouter.cmd](../../Start-Xrouter.cmd)</span> במקום <span dir="ltr">`npm start`</span>. לעצירת השרת יש ללחוץ על <span dir="ltr">`Ctrl+C`</span>.

## כניסה ראשונה

1. פותחים את [לוח הבקרה](http://127.0.0.1:21128/dashboard). הממשק עולה לראשונה בפרסית. ניתן להחליף שפה בתפריט השפות.
2. הסיסמה הראשונית נמצאת בקובץ <span dir="ltr">`first-login.txt`</span> בתיקיית הנתונים. יש לשמור עליה בסוד ולהגדיר סיסמה חדשה בפרופיל.
3. מחברים חשבון או שירות מקומי במסך [ספקים](http://127.0.0.1:21128/dashboard/providers). במסך [נקודת קצה](http://127.0.0.1:21128/dashboard/endpoint) יוצרים מפתח API נפרד.
4. ביישום תואם OpenAI מגדירים את <span dir="ltr">`http://127.0.0.1:21128/v1`</span> ככתובת הבסיס ומזינים את המפתח החדש. המודלים הזמינים תלויים בספקים ובהרשאות החשבון.
5. אפשר להעתיק בקשה לדוגמה מתוך [סייר ה־API](http://127.0.0.1:21128/dashboard/xrouter). הדוגמאות אינן נשלחות אוטומטית. שליחת בקשה לספק בתשלום עלולה להיות כרוכה בחיוב.

</div>

<div dir="rtl" lang="he">

## הגדרות מקומיות

כברירת מחדל השרת מקבל חיבורים מהמחשב הזה בלבד. לשינוי היציאה משתמשים במשתנה <span dir="ltr">`XROUTER_PORT`</span> ולשינוי תיקיית הנתונים במשתנה <span dir="ltr">`XROUTER_DATA_DIR`</span>. כדי לבחור סיסמה ראשונית יש להגדיר את <span dir="ltr">`XROUTER_INITIAL_PASSWORD`</span> לפני הפעלת השרת.

</div>

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

<div dir="rtl" lang="he">

התקנה זו אינה מייבאת חשבונות או נתונים מ־9Router. עדכונים אוטומטיים, שליחת נתוני שימוש לפרויקט המקורי ופרסום אוטומטי מושבתים.

## פרטי גישה אופציונליים לספקים

קוד המקור הציבורי אינו כולל פרטי גישה של יישומי צד שלישי. לפני ההפעלה יש להגדיר את המשתנים שלהלן בהתאם לשירותים שבשימוש. יש להשתמש במזהה לקוח OAuth שהתקבל ברישום היישום. אין לשמור סודות במאגר.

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

<div dir="rtl" lang="he">

## בדיקות

יש להתקין את תלויות הבדיקות בנפרד. הפקודה האחרונה דורשת בנייה שהושלמה ומשתמשת בשרת בדיקות מקומי.

</div>

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

<div dir="rtl" lang="he">

## איך לתרום לפיתוח Xrouter

נשמח לקבל תיקוני באגים, תכונות חדשות, שיפורים בתיעוד ותרגומים.

1. יוצרים עותק של המאגר בחשבון שלכם באמצעות [Fork](https://github.com/mohamadkheiry/Xrouter/fork). משכפלים את העותק למחשב ויוצרים ענף חדש מהגרסה העדכנית של <span dir="ltr">`main`</span>.
2. מתמקדים בשינוי אחד. מוסיפים או מעדכנים בדיקות לפי הצורך ומריצים את הבדיקות המתאימות שמופיעות למעלה. אין לכלול סודות, הגדרות מקומיות או יומנים פרטיים.
3. מבצעים קומיט ודוחפים את הענף לעותק שלכם. פותחים את [השוואה בין עותקים](https://github.com/mohamadkheiry/Xrouter/compare) (<span dir="ltr">**compare across forks**</span>), בוחרים את העותק ואת הענף שלכם כמקור ואת <span dir="ltr">`mohamadkheiry/Xrouter:main`</span> כיעד.
4. בוחרים באפשרות <span dir="ltr">**Create pull request**</span>. מתארים את הבעיה, את התועלת בשינוי ואת הבדיקות שביצעתם. לשינויים בממשק מצרפים צילום מסך ללא מידע פרטי.

## מקורות ורישיון

הפרויקט מבוסס על <span dir="ltr">[decolua/9router](https://github.com/decolua/9router)</span> בגרסה v0.6.5. ראו את [השינויים שנכללו](../../XROUTER-SOURCES.md), את [רישיון MIT](../../LICENSE) ואת [התיעוד המקורי](../../README.upstream.md). להפעלת Xrouter יש להשתמש בפקודות וביציאה המופיעות בדף זה.

</div>

Copyright (c) 2024–2026 decolua and contributors.
