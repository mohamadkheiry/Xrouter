# Xrouter

Xrouter — персональний ШІ-шлюз, який розробив Mohammad Reza Kheiry. Підключайте локальні моделі й хмарні сервіси за однією адресою через API, сумісні з OpenAI, Gemini та Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · **Українська** · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Встановлення з вихідного коду

Для встановлення потрібні Node.js 22 і npm. Виконайте ці команди в каталозі проєкту.

```sh
npm install
npm run build
npm start
```

Після збирання у Windows замість `npm start` можна запустити [Start-Xrouter.cmd](../../Start-Xrouter.cmd). Щоб зупинити сервер, скористайтеся `Ctrl+C`.

## Перший вхід

1. Відкрийте розділ «[Панель керування](http://127.0.0.1:21128/dashboard)». Початкова мова інтерфейсу — перська. Іншу мову можна вибрати в мовному меню.
2. Початковий пароль міститься у файлі `first-login.txt` у каталозі даних. Нікому його не повідомляйте й задайте новий пароль у профілі.
3. У розділі «[Постачальники](http://127.0.0.1:21128/dashboard/providers)» підключіть обліковий запис або локальний сервіс. У розділі «[Кінцева точка](http://127.0.0.1:21128/dashboard/endpoint)» створіть окремий ключ API.
4. У клієнті, сумісному з OpenAI, укажіть `http://127.0.0.1:21128/v1` як базову URL-адресу та введіть новий ключ API. Доступні моделі залежать від підключених постачальників і прав вашого облікового запису.
5. Відкрийте розділ «[Оглядач API](http://127.0.0.1:21128/dashboard/xrouter)» і скопіюйте приклад запиту. Приклади не запускаються автоматично. За надсилання запиту до платного сервісу може стягуватися плата.

## Локальні налаштування

За замовчуванням сервер приймає підключення лише з цього комп’ютера. Щоб змінити порт, задайте `XROUTER_PORT`, а щоб змінити каталог даних — `XROUTER_DATA_DIR`. Щоб указати власний початковий пароль, задайте `XROUTER_INITIAL_PASSWORD` до запуску сервера.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Під час встановлення облікові записи й дані з 9Router не імпортуються. Автоматичні оновлення, надсилання телеметрії до вихідного проєкту й автоматичну публікацію вимкнено.

## Необов’язкові облікові дані постачальників

Відкритий вихідний код не містить облікових даних клієнтів сторонніх сервісів. Перед запуском задайте наведені нижче змінні для потрібних інтеграцій. Використовуйте ідентифікатор клієнта OAuth, отриманий під час реєстрації. Ніколи не додавайте секрети до комітів.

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

## Тести

Установіть залежності для тестів окремо. Остання команда потребує готової збірки й використовує локальний тестовий сервер.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Як долучитися до розробки Xrouter

Ми вітаємо виправлення помилок, нові функції, поліпшення документації та переклади.

1. [Створіть форк](https://github.com/mohamadkheiry/Xrouter/fork) репозиторію, клонуйте свій форк і створіть гілку на основі останньої версії `main`.
2. Зосередьтеся на одній зміні. За потреби додайте або оновіть тести й виконайте відповідні перевірки з наведеного вище переліку. Не додавайте до коміту секретні дані, локальні налаштування та приватні журнали.
3. Зафіксуйте зміни й надішліть гілку до свого форку. Відкрийте сторінку «[Порівняння гілок із різних форків](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)», виберіть свій форк і гілку як джерело, а `mohamadkheiry/Xrouter:main` — як ціль.
4. Натисніть **Create pull request**. Опишіть проблему, користь від змін і те, що ви перевірили. Якщо ви змінили інтерфейс, додайте знімок екрана без конфіденційних даних.

## Вихідний проєкт і ліцензія

В основі Xrouter — [decolua/9router](https://github.com/decolua/9router) v0.6.5. Перегляньте [внесені зміни](../../XROUTER-SOURCES.md), [ліцензію MIT](../../LICENSE) та [оригінальну документацію](../../README.upstream.md). Використовуйте команди й порт Xrouter, зазначені на цій сторінці.

Copyright (c) 2024–2026 decolua and contributors.
