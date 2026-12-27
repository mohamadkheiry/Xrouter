# Xrouter

Xrouter — персональный ИИ-шлюз, который разработал Mohammad Reza Kheiry. Подключайте локальные модели и облачные сервисы через единый адрес с API, совместимыми с OpenAI, Gemini и Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · **Русский** · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Установка из исходного кода

Для установки нужны Node.js 22 и npm. Выполните эти команды в каталоге проекта.

```sh
npm install
npm run build
npm start
```

После сборки в Windows вместо `npm start` можно запустить [Start-Xrouter.cmd](../../Start-Xrouter.cmd). Чтобы остановить сервер, используйте `Ctrl+C`.

## Первый вход

1. Откройте раздел «[Панель управления](http://127.0.0.1:21128/dashboard)». По умолчанию интерфейс на персидском языке. Выбрать другой язык можно в языковом меню.
2. Начальный пароль находится в файле `first-login.txt` в каталоге данных. Никому его не сообщайте и задайте новый пароль в профиле.
3. В разделе «[Провайдеры](http://127.0.0.1:21128/dashboard/providers)» подключите учётную запись или локальный сервис. В разделе «[Конечная точка](http://127.0.0.1:21128/dashboard/endpoint)» создайте отдельный ключ API.
4. В клиенте, совместимом с OpenAI, укажите `http://127.0.0.1:21128/v1` в качестве базового URL и введите новый ключ API. Набор доступных моделей зависит от подключённых провайдеров и прав вашей учётной записи.
5. Откройте раздел «[Обозреватель API](http://127.0.0.1:21128/dashboard/xrouter)» и скопируйте пример запроса. Примеры не запускаются автоматически. Платный провайдер может взимать плату за отправку запроса.

## Локальные настройки

По умолчанию сервер принимает подключения только с этого компьютера. Чтобы изменить порт, задайте `XROUTER_PORT`, а чтобы изменить каталог данных — `XROUTER_DATA_DIR`. Чтобы указать собственный начальный пароль, задайте `XROUTER_INITIAL_PASSWORD` до запуска сервера.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

При установке учётные записи и данные из 9Router не импортируются. Автоматические обновления, отправка телеметрии в исходный проект и автоматическая публикация отключены.

## Необязательные учётные данные провайдеров

В открытом исходном коде нет учётных данных клиентов сторонних сервисов. Перед запуском задайте перечисленные ниже переменные для нужных интеграций. Используйте идентификатор клиента OAuth, полученный при регистрации. Никогда не добавляйте секреты в коммиты.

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

## Тесты

Установите зависимости для тестов отдельно. Последняя команда требует готовой сборки и использует локальный тестовый сервер.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Как внести вклад в Xrouter

Мы приветствуем исправления ошибок, новые функции, улучшения документации и переводы.

1. [Создайте форк](https://github.com/mohamadkheiry/Xrouter/fork) репозитория, клонируйте свой форк и создайте ветку на основе последней версии `main`.
2. Сосредоточьтесь на одном изменении. При необходимости добавьте или обновите тесты и выполните подходящие проверки из списка выше. Не включайте в коммит секретные данные, локальные настройки и приватные журналы.
3. Зафиксируйте изменения и отправьте ветку в свой форк. Откройте страницу «[Сравнение веток из разных форков](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)», выберите свой форк и ветку в качестве источника, а `mohamadkheiry/Xrouter:main` — в качестве цели.
4. Нажмите **Create pull request**. Опишите проблему, пользу от изменений и то, что вы проверили. Если вы изменили интерфейс, приложите снимок экрана без конфиденциальных данных.

## Исходный проект и лицензия

В основе Xrouter лежит [decolua/9router](https://github.com/decolua/9router) v0.6.5. См. также [внесённые изменения](../../XROUTER-SOURCES.md), [лицензию MIT](../../LICENSE) и [исходную документацию](../../README.upstream.md). Используйте команды и порт Xrouter, указанные на этой странице.

Copyright (c) 2024–2026 decolua and contributors.
