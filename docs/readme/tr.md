# Xrouter

Xrouter, Mohammad Reza Kheiry’nin kişisel yapay zekâ ağ geçididir. OpenAI, Gemini ve Anthropic ile uyumlu API’ler üzerinden yerel modellerinize ve bulut hizmetlerine tek bir adresten bağlanın.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · **Türkçe** · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Kaynak koddan kurulum

Proje dizininde Node.js 22 ve npm ile aşağıdaki komutları çalıştırın.

```sh
npm install
npm run build
npm start
```

Derlemeden sonra Windows’ta `npm start` yerine [Start-Xrouter.cmd](../../Start-Xrouter.cmd) dosyasını çalıştırabilirsiniz. Sunucuyu durdurmak için `Ctrl+C` tuşlarına basın.

## İlk oturum

1. [Kontrol paneli](http://127.0.0.1:21128/dashboard) sayfasını açın. Arayüz ilk açılışta Farsçadır. Dil menüsünden başka bir dil seçebilirsiniz.
2. İlk parolayı veri dizinindeki `first-login.txt` dosyasında bulabilirsiniz. Parolayı gizli tutun ve profilinizden yeni bir parola belirleyin.
3. [Sağlayıcılar](http://127.0.0.1:21128/dashboard/providers) bölümünde bir hesap veya yerel hizmet bağlayın. [Uç nokta](http://127.0.0.1:21128/dashboard/endpoint) bölümünde ayrı bir API anahtarı oluşturun.
4. OpenAI uyumlu istemcinizde temel adresi `http://127.0.0.1:21128/v1` olarak ayarlayın ve yeni anahtarı girin. Kullanabileceğiniz modeller sağlayıcılarınıza ve hesap izinlerinize bağlıdır.
5. Örnek bir isteği kopyalamak için [API gezgini](http://127.0.0.1:21128/dashboard/xrouter) bölümünü açın. Örnekler otomatik çalışmaz. Ücretli bir sağlayıcıya istek göndermek maliyet doğurabilir.

## Yerel ayarlar

Sunucu varsayılan olarak yalnızca bu bilgisayardan bağlantı kabul eder. Bağlantı noktasını `XROUTER_PORT`, veri dizinini `XROUTER_DATA_DIR` ile değiştirin. Kendi ilk parolanızı belirlemek için sunucuyu başlatmadan önce `XROUTER_INITIAL_PASSWORD` değişkenini ayarlayın.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Bu kurulum 9Router’dan hesap veya veri aktarmaz. Otomatik güncellemeler, ana projeye kullanım verisi gönderimi ve otomatik yayımlama devre dışıdır.

## İsteğe bağlı sağlayıcı kimlik bilgileri

Herkese açık kaynak kodda üçüncü taraf istemci kimlik bilgileri bulunmaz. Kullandığınız hizmetler için aşağıdaki ilgili değişkenleri başlatmadan önce ayarlayın. Kendi kaydınıza ait OAuth istemci kimliğini kullanın. Gizli bilgileri asla depoya eklemeyin.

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

## Testler

Test bağımlılıklarını ayrıca kurun. Son komut yerel bir test sunucusu kullanır ve derlemenin tamamlanmış olmasını gerektirir.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Xrouter’a katkıda bulunun

Hata düzeltmeleri, yeni özellikler, belgelendirme ve çeviri konusundaki katkılarınızı memnuniyetle karşılıyoruz.

1. [Fork oluştur](https://github.com/mohamadkheiry/Xrouter/fork) bağlantısıyla deponun bir kopyasını oluşturun, bu kopyayı yerel bilgisayarınıza klonlayın ve `main` dalının en güncel hâlinden yeni bir dal oluşturun.
2. Tek bir değişikliğe odaklanın. Gerekiyorsa test ekleyin veya mevcut testleri güncelleyin ve yukarıdaki ilgili kontrolleri çalıştırın. Gizli bilgileri, yerel ayarları ve özel günlük kayıtlarını değişikliklerinize eklemeyin.
3. Değişikliklerinizi commit edin ve dalı kendi fork’unuza gönderin. [Fork’lar arasında karşılaştırma yap](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**) bağlantısını açın. Kaynak olarak kendi fork’unuzu ve dalınızı, hedef olarak da `mohamadkheiry/Xrouter:main` dalını seçin.
4. **Create pull request** seçeneğini belirleyin. Sorunu, değişikliğin sağlayacağı faydayı ve neleri test ettiğinizi açıklayın. Arayüzü değiştirdiyseniz özel veri içermeyen bir ekran görüntüsü ekleyin.

## Kaynaklar ve lisans

Proje [decolua/9router](https://github.com/decolua/9router) v0.6.5 üzerine kuruludur. [Dahil edilen değişiklikler](../../XROUTER-SOURCES.md), [MIT lisansı](../../LICENSE) ve [Özgün belgeler](../../README.upstream.md) bağlantılarına bakın. Xrouter için bu sayfadaki komutları ve bağlantı noktasını kullanın.

Copyright (c) 2024–2026 decolua and contributors.
