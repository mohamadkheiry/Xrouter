# Xrouter

Xrouter เป็นเกตเวย์ AI ส่วนตัวของ Mohammad Reza Kheiry คุณสามารถเชื่อมต่อกับโมเดลในเครื่องและผู้ให้บริการคลาวด์ผ่านที่อยู่เดียว โดยใช้ API ที่เข้ากันได้กับ OpenAI, Gemini และ Anthropic

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · **ไทย** · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## ติดตั้งจากซอร์สโค้ด

ใช้ Node.js 22 และ npm เพื่อเรียกใช้คำสั่งต่อไปนี้ในไดเรกทอรีของโปรเจกต์

```sh
npm install
npm run build
npm start
```

เมื่อบิลด์เสร็จแล้ว ผู้ใช้ Windows สามารถเรียกใช้ [Start-Xrouter.cmd](../../Start-Xrouter.cmd) แทน `npm start` ได้ หากต้องการหยุดเซิร์ฟเวอร์ ให้เรียกใช้ `Ctrl+C`

## เข้าสู่ระบบครั้งแรก

1. เปิด[แดชบอร์ด](http://127.0.0.1:21128/dashboard) ในครั้งแรกระบบจะแสดงผลเป็นภาษาเปอร์เซีย คุณสามารถเปลี่ยนภาษาได้จากเมนูภาษา
2. ดูรหัสผ่านเริ่มต้นในไฟล์ `first-login.txt` ที่อยู่ในไดเรกทอรีข้อมูล โปรดเก็บรหัสผ่านนี้ไว้เป็นความลับและตั้งรหัสผ่านใหม่ในโปรไฟล์ของคุณ
3. เชื่อมต่อบัญชีหรือบริการในเครื่องที่เมนู[ผู้ให้บริการ](http://127.0.0.1:21128/dashboard/providers) จากนั้นสร้างคีย์ API แยกต่างหากที่เมนู[จุดเชื่อมต่อ](http://127.0.0.1:21128/dashboard/endpoint)
4. ในไคลเอนต์ที่เข้ากันได้กับ OpenAI ให้ตั้งค่า URL พื้นฐานเป็น `http://127.0.0.1:21128/v1` แล้วป้อนคีย์ API ใหม่ โมเดลที่ใช้งานได้จะขึ้นอยู่กับผู้ให้บริการและสิทธิ์ของบัญชีคุณ
5. ใช้[เครื่องมือสำรวจ API](http://127.0.0.1:21128/dashboard/xrouter)เพื่อคัดลอกตัวอย่างคำขอ ระบบจะไม่เรียกใช้ตัวอย่างโดยอัตโนมัติ การส่งคำขอไปยังผู้ให้บริการแบบชำระเงินอาจมีค่าใช้จ่าย

## การตั้งค่าในเครื่อง

โดยค่าเริ่มต้น เซิร์ฟเวอร์จะรับการเชื่อมต่อจากคอมพิวเตอร์เครื่องนี้เท่านั้น ใช้ `XROUTER_PORT` เพื่อเปลี่ยนพอร์ต และใช้ `XROUTER_DATA_DIR` เพื่อเปลี่ยนไดเรกทอรีข้อมูล หากต้องการกำหนดรหัสผ่านเริ่มต้นเอง ให้ตั้งค่า `XROUTER_INITIAL_PASSWORD` ก่อนเริ่มเซิร์ฟเวอร์

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

การติดตั้งนี้จะไม่นำเข้าบัญชีหรือข้อมูลจาก 9Router ระบบปิดการอัปเดตอัตโนมัติ การส่งข้อมูลการทำงานกลับไปยังโปรเจกต์ต้นทาง และการเผยแพร่อัตโนมัติไว้แล้ว

## ข้อมูลรับรองของผู้ให้บริการ (ไม่บังคับ)

ซอร์สโค้ดที่เผยแพร่สู่สาธารณะไม่มีข้อมูลรับรองไคลเอนต์ของบุคคลที่สาม ก่อนเริ่มเซิร์ฟเวอร์ ให้ตั้งค่าตัวแปรด้านล่างตามบริการที่คุณเชื่อมต่อ ใช้รหัสไคลเอนต์ OAuth ที่ได้รับเมื่อลงทะเบียนแอปของคุณ ห้ามคอมมิตข้อมูลลับลงในที่เก็บโค้ดเด็ดขาด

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

## การทดสอบ

ติดตั้งแพ็กเกจที่จำเป็นสำหรับการทดสอบแยกต่างหาก คำสั่งสุดท้ายต้องเรียกใช้หลังจากบิลด์เสร็จแล้วและจะใช้เซิร์ฟเวอร์ทดสอบในเครื่อง

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## ร่วมพัฒนา Xrouter

เรายินดีรับความช่วยเหลือในการแก้ไขบั๊ก เพิ่มฟีเจอร์ ปรับปรุงเอกสาร และแปลภาษา

1. [สร้างฟอร์ก](https://github.com/mohamadkheiry/Xrouter/fork)ของคลังโค้ดนี้ โคลนฟอร์กของคุณลงในเครื่อง แล้วสร้างสาขาใหม่จาก `main` เวอร์ชันล่าสุด
2. เน้นการเปลี่ยนแปลงเพียงเรื่องเดียวในแต่ละครั้ง เพิ่มหรือปรับปรุงชุดทดสอบตามความจำเป็น แล้วเรียกใช้รายการตรวจสอบที่เกี่ยวข้องตามที่ระบุไว้ข้างต้น อย่าใส่ข้อมูลลับ การตั้งค่าเฉพาะเครื่อง หรือบันทึกที่ไม่เปิดเผยต่อสาธารณะ
3. คอมมิตการเปลี่ยนแปลงแล้วพุชสาขาไปยังฟอร์กของคุณ เปิดหน้า [เปรียบเทียบระหว่างฟอร์ก](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**) เลือกฟอร์กและสาขาของคุณเป็นต้นทาง แล้วกำหนดให้ `mohamadkheiry/Xrouter:main` เป็นปลายทาง
4. เลือก **Create pull request** อธิบายปัญหา ประโยชน์ของการเปลี่ยนแปลง และสิ่งที่คุณทดสอบ หากแก้ไขส่วนติดต่อผู้ใช้ ให้แนบภาพหน้าจอที่ไม่มีข้อมูลส่วนตัว

## ที่มาและสัญญาอนุญาต

พัฒนาจาก [decolua/9router](https://github.com/decolua/9router) v0.6.5 ดู[การเปลี่ยนแปลงในเวอร์ชันนี้](../../XROUTER-SOURCES.md) [สัญญาอนุญาต MIT](../../LICENSE) และ[เอกสารต้นฉบับ](../../README.upstream.md) โปรดใช้คำสั่งและพอร์ตของ Xrouter ที่ระบุในหน้านี้

Copyright (c) 2024–2026 decolua and contributors.
