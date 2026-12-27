# Xrouter

Xrouter adalah gerbang AI pribadi milik Mohammad Reza Kheiry. Hubungkan model lokal dan penyedia layanan cloud Anda melalui satu alamat dengan API yang kompatibel dengan OpenAI, Gemini, dan Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · **Bahasa Indonesia** · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Instalasi dari kode sumber

Gunakan Node.js 22 dan npm untuk menjalankan perintah berikut di direktori proyek.

```sh
npm install
npm run build
npm start
```

Setelah proses build selesai, pengguna Windows dapat menjalankan [Start-Xrouter.cmd](../../Start-Xrouter.cmd) sebagai pengganti `npm start`. Jalankan `Ctrl+C` untuk menghentikan server.

## Login pertama

1. Buka [Dasbor](http://127.0.0.1:21128/dashboard). Antarmuka awalnya ditampilkan dalam bahasa Persia. Gunakan menu bahasa untuk mengganti bahasa tampilan.
2. Cari kata sandi awal di berkas `first-login.txt` dalam direktori data. Jaga kerahasiaannya dan tetapkan kata sandi baru di profil Anda.
3. Hubungkan akun atau layanan lokal di bagian [Penyedia](http://127.0.0.1:21128/dashboard/providers). Buat kunci API terpisah di bagian [Endpoint](http://127.0.0.1:21128/dashboard/endpoint).
4. Di klien yang kompatibel dengan OpenAI, atur URL dasar ke `http://127.0.0.1:21128/v1` lalu masukkan kunci API baru. Model yang tersedia bergantung pada penyedia dan hak akses akun Anda.
5. Gunakan [Penjelajah API](http://127.0.0.1:21128/dashboard/xrouter) untuk menyalin contoh permintaan. Contoh tidak dijalankan secara otomatis. Mengirim permintaan ke penyedia layanan berbayar dapat menimbulkan biaya.

## Pengaturan lokal

Secara default, server hanya menerima koneksi dari komputer ini. Gunakan `XROUTER_PORT` untuk mengubah port dan `XROUTER_DATA_DIR` untuk mengubah direktori data. Untuk menentukan sendiri kata sandi awal, atur `XROUTER_INITIAL_PASSWORD` sebelum menjalankan server.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Proses instalasi ini tidak mengimpor akun atau data dari 9Router. Pembaruan otomatis, pengiriman data telemetri ke proyek asal, dan publikasi otomatis dinonaktifkan.

## Kredensial penyedia (opsional)

Kode sumber publik tidak menyertakan kredensial klien pihak ketiga. Sebelum menjalankan server, atur variabel di bawah ini sesuai dengan integrasi yang Anda gunakan. Gunakan ID klien OAuth yang Anda peroleh saat mendaftarkan aplikasi. Jangan pernah menyertakan informasi rahasia dalam commit.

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

## Pengujian

Instal dependensi pengujian secara terpisah. Perintah terakhir menggunakan server pengujian lokal dan hanya dapat dijalankan setelah proses build selesai.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Berkontribusi pada Xrouter

Kami menyambut kontribusi berupa perbaikan bug, penambahan fitur, penyempurnaan dokumentasi, dan terjemahan.

1. [Buat fork](https://github.com/mohamadkheiry/Xrouter/fork) dari repositori ini, klon fork Anda ke komputer, lalu buat cabang baru dari versi terbaru `main`.
2. Fokus pada satu perubahan. Tambahkan atau perbarui pengujian sesuai kebutuhan dan jalankan pemeriksaan yang relevan di atas. Jangan sertakan informasi rahasia, pengaturan lokal, atau log pribadi.
3. Lakukan commit atas perubahan Anda, lalu push cabang tersebut ke fork Anda. Buka [Bandingkan antar-fork](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), pilih fork dan cabang Anda sebagai sumber, lalu tetapkan `mohamadkheiry/Xrouter:main` sebagai tujuan.
4. Pilih **Create pull request**. Jelaskan masalahnya, manfaat perubahan, dan apa saja yang Anda uji. Jika Anda mengubah antarmuka, lampirkan tangkapan layar yang tidak memuat data pribadi.

## Sumber dan lisensi

Dikembangkan berdasarkan [decolua/9router](https://github.com/decolua/9router) v0.6.5. Lihat [perubahan dalam versi ini](../../XROUTER-SOURCES.md), [lisensi MIT](../../LICENSE), dan [dokumentasi asli](../../README.upstream.md). Gunakan perintah dan port Xrouter yang tercantum di halaman ini.

Copyright (c) 2024–2026 decolua and contributors.
