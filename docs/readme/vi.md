# Xrouter

Xrouter là cổng AI cá nhân của Mohammad Reza Kheiry. Bạn có thể kết nối với các mô hình cục bộ và nhà cung cấp dịch vụ đám mây qua một địa chỉ duy nhất bằng các API tương thích với OpenAI, Gemini và Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · **Tiếng Việt** · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Cài đặt từ mã nguồn

Dùng Node.js 22 và npm để chạy các lệnh sau trong thư mục dự án.

```sh
npm install
npm run build
npm start
```

Sau khi hoàn tất quá trình biên dịch, người dùng Windows có thể chạy [Start-Xrouter.cmd](../../Start-Xrouter.cmd) thay cho `npm start`. Chạy `Ctrl+C` để dừng máy chủ.

## Đăng nhập lần đầu

1. Mở [Bảng điều khiển](http://127.0.0.1:21128/dashboard). Ban đầu, giao diện hiển thị bằng tiếng Ba Tư. Bạn có thể đổi ngôn ngữ trong trình đơn ngôn ngữ.
2. Tìm mật khẩu ban đầu trong tệp `first-login.txt` ở thư mục dữ liệu. Hãy giữ kín mật khẩu này và đặt mật khẩu mới trong hồ sơ của bạn.
3. Kết nối tài khoản hoặc dịch vụ cục bộ trong mục [Nhà cung cấp](http://127.0.0.1:21128/dashboard/providers). Tạo một khóa API riêng trong mục [Điểm cuối](http://127.0.0.1:21128/dashboard/endpoint).
4. Trong ứng dụng khách tương thích với OpenAI, đặt URL cơ sở thành `http://127.0.0.1:21128/v1` rồi nhập khóa API mới. Các mô hình bạn có thể sử dụng tùy thuộc vào nhà cung cấp và quyền của tài khoản.
5. Dùng [Trình khám phá API](http://127.0.0.1:21128/dashboard/xrouter) để sao chép một yêu cầu mẫu. Các ví dụ không tự động chạy. Việc gửi yêu cầu đến nhà cung cấp dịch vụ trả phí có thể phát sinh chi phí.

## Cài đặt cục bộ

Theo mặc định, máy chủ chỉ lắng nghe kết nối từ máy tính này. Dùng `XROUTER_PORT` để đổi cổng và `XROUTER_DATA_DIR` để đổi thư mục dữ liệu. Nếu muốn tự đặt mật khẩu ban đầu, hãy thiết lập `XROUTER_INITIAL_PASSWORD` trước khi khởi động máy chủ.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Quá trình cài đặt không nhập tài khoản hay dữ liệu từ 9Router. Các tính năng tự động cập nhật, gửi dữ liệu đo từ xa về dự án gốc và tự động phát hành đều bị tắt.

## Thông tin xác thực của nhà cung cấp (không bắt buộc)

Mã nguồn công khai không chứa thông tin xác thực của ứng dụng khách bên thứ ba. Trước khi khởi động, hãy đặt các biến bên dưới tương ứng với dịch vụ bạn tích hợp. Dùng mã ứng dụng khách OAuth được cấp khi bạn đăng ký ứng dụng. Tuyệt đối không đưa thông tin bí mật vào kho mã nguồn.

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

## Kiểm thử

Cài đặt riêng các gói phụ thuộc dùng cho kiểm thử. Lệnh cuối cùng sử dụng máy chủ kiểm thử cục bộ và chỉ chạy được sau khi quá trình biên dịch hoàn tất.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Đóng góp cho Xrouter

Chúng tôi hoan nghênh các đóng góp về sửa lỗi, bổ sung tính năng, cải thiện tài liệu và dịch thuật.

1. [Tạo bản fork](https://github.com/mohamadkheiry/Xrouter/fork) của kho mã, sao chép bản fork về máy bằng lệnh clone rồi tạo một nhánh từ phiên bản mới nhất của `main`.
2. Mỗi lần chỉ tập trung vào một thay đổi. Thêm hoặc cập nhật các bài kiểm thử nếu cần và chạy các bước kiểm tra liên quan ở trên. Không đưa thông tin bí mật, cấu hình cục bộ hay nhật ký riêng tư vào bản thay đổi.
3. Commit các thay đổi và đẩy nhánh lên bản fork của bạn. Mở mục [So sánh giữa các bản fork](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), chọn bản fork và nhánh của bạn làm nguồn rồi đặt `mohamadkheiry/Xrouter:main` làm đích.
4. Chọn **Create pull request**. Mô tả vấn đề, lợi ích của thay đổi và những gì bạn đã kiểm thử. Nếu thay đổi giao diện, hãy đính kèm ảnh chụp màn hình không chứa dữ liệu riêng tư.

## Nguồn gốc và giấy phép

Dựa trên [decolua/9router](https://github.com/decolua/9router) v0.6.5. Xem [các thay đổi trong bản này](../../XROUTER-SOURCES.md), [giấy phép MIT](../../LICENSE) và [tài liệu gốc](../../README.upstream.md). Hãy dùng các lệnh và cổng dành cho Xrouter trên trang này.

Copyright (c) 2024–2026 decolua and contributors.
