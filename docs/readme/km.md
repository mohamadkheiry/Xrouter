# Xrouter

Xrouter ជាច្រកចូល AI ផ្ទាល់ខ្លួនរបស់ Mohammad Reza Kheiry។ អ្នកអាចភ្ជាប់ទៅម៉ូដែលនៅលើម៉ាស៊ីនរបស់អ្នក និងអ្នកផ្តល់សេវាក្លោដតាមអាសយដ្ឋានតែមួយ ដោយប្រើ API ដែលត្រូវគ្នាជាមួយ OpenAI, Gemini និង Anthropic។

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · **ខ្មែរ** · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## ដំឡើងពីកូដប្រភព

ប្រើ Node.js 22 និង npm ដើម្បីដំណើរការពាក្យបញ្ជាខាងក្រោមក្នុងថតគម្រោង។

```sh
npm install
npm run build
npm start
```

បន្ទាប់ពីបញ្ចប់ការ build អ្នកប្រើ Windows អាចដំណើរការ [Start-Xrouter.cmd](../../Start-Xrouter.cmd) ជំនួស `npm start` បាន។ ដើម្បីបញ្ឈប់ម៉ាស៊ីនមេ សូមដំណើរការ `Ctrl+C`។

## ចូលប្រើលើកដំបូង

1. បើក[ផ្ទាំងគ្រប់គ្រង](http://127.0.0.1:21128/dashboard)។ ដំបូង ផ្ទាំងកម្មវិធីបង្ហាញជាភាសាពែរ្ស។ អ្នកអាចប្តូរភាសាតាមម៉ឺនុយភាសា។
2. រកមើលពាក្យសម្ងាត់ដំបូងក្នុងឯកសារ `first-login.txt` នៅក្នុងថតទិន្នន័យ។ សូមរក្សាវាជាការសម្ងាត់ ហើយកំណត់ពាក្យសម្ងាត់ថ្មីក្នុងប្រវត្តិរូបរបស់អ្នក។
3. ភ្ជាប់គណនី ឬសេវានៅលើម៉ាស៊ីនរបស់អ្នកក្នុងផ្នែក [អ្នកផ្តល់សេវា](http://127.0.0.1:21128/dashboard/providers)។ បង្កើតសោ API ដាច់ដោយឡែកក្នុងផ្នែក [ចំណុចចុង](http://127.0.0.1:21128/dashboard/endpoint)។
4. ក្នុងកម្មវិធីភ្ញៀវដែលត្រូវគ្នាជាមួយ OpenAI សូមកំណត់ URL គោលជា `http://127.0.0.1:21128/v1` រួចបញ្ចូលសោ API ថ្មី។ ម៉ូដែលដែលអ្នកអាចប្រើបានអាស្រ័យលើអ្នកផ្តល់សេវា និងសិទ្ធិរបស់គណនីអ្នក។
5. ប្រើ [ឧបករណ៍រុករក API](http://127.0.0.1:21128/dashboard/xrouter) ដើម្បីចម្លងសំណើគំរូ។ ប្រព័ន្ធមិនដំណើរការឧទាហរណ៍ដោយស្វ័យប្រវត្តិទេ។ ការផ្ញើសំណើទៅអ្នកផ្តល់សេវាដែលគិតថ្លៃអាចនាំឱ្យមានការចំណាយ។

## ការកំណត់នៅលើម៉ាស៊ីន

តាមលំនាំដើម ម៉ាស៊ីនមេទទួលតែការតភ្ជាប់ពីកុំព្យូទ័រនេះប៉ុណ្ណោះ។ ប្រើ `XROUTER_PORT` ដើម្បីប្តូរច្រក និង `XROUTER_DATA_DIR` ដើម្បីប្តូរថតទិន្នន័យ។ បើចង់កំណត់ពាក្យសម្ងាត់ដំបូងដោយខ្លួនឯង សូមកំណត់ `XROUTER_INITIAL_PASSWORD` មុនពេលចាប់ផ្តើមម៉ាស៊ីនមេ។

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

ការដំឡើងនេះមិននាំចូលគណនី ឬទិន្នន័យពី 9Router ទេ។ មុខងារធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិ ការផ្ញើទិន្នន័យអំពីដំណើរការទៅគម្រោងដើម និងការចេញផ្សាយដោយស្វ័យប្រវត្តិត្រូវបានបិទ។

## ព័ត៌មានសម្គាល់អត្តសញ្ញាណសម្រាប់អ្នកផ្តល់សេវា (មិនតម្រូវ)

កូដប្រភពដែលផ្សព្វផ្សាយជាសាធារណៈមិនមានព័ត៌មានសម្គាល់អត្តសញ្ញាណរបស់កម្មវិធីភ្ញៀវភាគីទីបីទេ។ មុនពេលចាប់ផ្តើមម៉ាស៊ីនមេ សូមកំណត់អថេរខាងក្រោមដែលទាក់ទងនឹងសេវាដែលអ្នកភ្ជាប់។ ប្រើលេខសម្គាល់កម្មវិធីភ្ញៀវ OAuth ដែលអ្នកទទួលបានពេលចុះឈ្មោះកម្មវិធីរបស់អ្នក។ ដាច់ខាតកុំដាក់ព័ត៌មានសម្ងាត់ក្នុង commit។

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

## ការធ្វើតេស្ត

ដំឡើងកញ្ចប់ដែលចាំបាច់សម្រាប់ការធ្វើតេស្តដោយឡែក។ ពាក្យបញ្ជាចុងក្រោយត្រូវដំណើរការបន្ទាប់ពីបញ្ចប់ការ build ហើយប្រើម៉ាស៊ីនមេសាកល្បងនៅលើកុំព្យូទ័ររបស់អ្នក។

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## ចូលរួមអភិវឌ្ឍ Xrouter

យើងស្វាគមន៍ការចូលរួមកែកំហុស បន្ថែមមុខងារ កែលម្អឯកសារ និងបកប្រែ។

1. [បង្កើត fork](https://github.com/mohamadkheiry/Xrouter/fork) ពីឃ្លាំងកូដនេះ រួចក្លូន fork របស់អ្នកមកកាន់កុំព្យូទ័រ ហើយបង្កើតសាខាថ្មីពីកំណែចុងក្រោយនៃ `main`។
2. ផ្តោតលើការផ្លាស់ប្តូរតែមួយមុខក្នុងមួយលើក។ បន្ថែម ឬកែសម្រួលតេស្តតាមតម្រូវការ ហើយអនុវត្តការត្រួតពិនិត្យពាក់ព័ន្ធដែលបានរៀបរាប់ខាងលើ។ សូមកុំបញ្ចូលព័ត៌មានសម្ងាត់ ការកំណត់ផ្ទាល់ម៉ាស៊ីន ឬកំណត់ហេតុឯកជន។
3. ធ្វើ commit លើការផ្លាស់ប្តូរ រួច push សាខាទៅកាន់ fork របស់អ្នក។ បើកទំព័រ «[ប្រៀបធៀបរវាង fork ផ្សេងៗ](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)» ជ្រើសរើស fork និងសាខារបស់អ្នកជាប្រភព ហើយកំណត់ `mohamadkheiry/Xrouter:main` ជាគោលដៅ។
4. ជ្រើសរើស **Create pull request**។ រៀបរាប់អំពីបញ្ហា អត្ថប្រយោជន៍នៃការផ្លាស់ប្តូរ និងអ្វីដែលអ្នកបានសាកល្បង។ ប្រសិនបើអ្នកបានកែប្រែចំណុចប្រទាក់អ្នកប្រើ សូមភ្ជាប់រូបថតអេក្រង់ដែលគ្មានទិន្នន័យឯកជន។

## ប្រភព និងអាជ្ញាបណ្ណ

បង្កើតឡើងដោយផ្អែកលើ [decolua/9router](https://github.com/decolua/9router) v0.6.5។ សូមមើល [ការផ្លាស់ប្តូរក្នុងកំណែនេះ](../../XROUTER-SOURCES.md) [អាជ្ញាបណ្ណ MIT](../../LICENSE) និង [ឯកសារដើម](../../README.upstream.md)។ សូមប្រើពាក្យបញ្ជា និងច្រករបស់ Xrouter ដែលបានបង្ហាញនៅលើទំព័រនេះ។

Copyright (c) 2024–2026 decolua and contributors.
