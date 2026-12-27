# Xrouter

Xrouter es la pasarela de IA personal de Mohammad Reza Kheiry. Accede a tus modelos locales y proveedores en la nube desde una sola dirección mediante API compatibles con OpenAI, Gemini y Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · **Español** · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Instalación desde el código fuente

Ejecuta estos comandos en el directorio del proyecto con Node.js 22 y npm.

```sh
npm install
npm run build
npm start
```

Tras la compilación, en Windows puedes ejecutar [Start-Xrouter.cmd](../../Start-Xrouter.cmd) en lugar de `npm start`. Para detener el servidor, usa `Ctrl+C`.

## Primer inicio de sesión

1. Abre el [Panel de control](http://127.0.0.1:21128/dashboard). La interfaz se muestra inicialmente en persa. Puedes cambiar el idioma desde el menú de idiomas.
2. Encontrarás la contraseña inicial en el archivo `first-login.txt` del directorio de datos. No la compartas y establece una contraseña nueva en tu perfil.
3. Vincula una cuenta o un servicio local en [Proveedores](http://127.0.0.1:21128/dashboard/providers). Crea una clave de API independiente en [Punto de conexión](http://127.0.0.1:21128/dashboard/endpoint).
4. En tu cliente compatible con OpenAI, establece `http://127.0.0.1:21128/v1` como URL base e introduce la nueva clave de API. Los modelos disponibles dependen de tus proveedores y de los permisos de tu cuenta.
5. Usa el [Explorador de API](http://127.0.0.1:21128/dashboard/xrouter) para copiar una solicitud de ejemplo. Los ejemplos no se ejecutan automáticamente. Enviar una solicitud a un proveedor de pago puede generar cargos.

## Configuración local

De forma predeterminada, el servidor solo acepta conexiones desde este equipo. Usa `XROUTER_PORT` para cambiar el puerto y `XROUTER_DATA_DIR` para cambiar el directorio de datos. Si quieres elegir tu propia contraseña inicial, define `XROUTER_INITIAL_PASSWORD` antes de iniciar el servidor.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Esta instalación no importa cuentas ni datos de 9Router. Las actualizaciones automáticas, el envío de telemetría al proyecto original y la publicación automática están desactivados.

## Credenciales opcionales de los proveedores

El código fuente público no incluye las credenciales de cliente de servicios de terceros. Antes de iniciar el servidor, configura las variables de la lista siguiente que correspondan a las integraciones que uses. Usa el ID de cliente que obtuviste al registrarte en OAuth. Nunca guardes secretos en el repositorio.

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

## Pruebas

Instala las dependencias de las pruebas por separado. El último comando requiere que la compilación haya finalizado y usa un servidor de pruebas local.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Cómo contribuir a Xrouter

Agradecemos las correcciones de errores, las nuevas funciones, las mejoras en la documentación y las traducciones.

1. Crea un [fork](https://github.com/mohamadkheiry/Xrouter/fork) del repositorio, clónalo y crea una rama a partir de la versión más reciente de `main`.
2. Céntrate en un solo cambio. Añade o actualiza las pruebas si es necesario y ejecuta las comprobaciones pertinentes indicadas arriba. Excluye los secretos, la configuración local y los registros privados.
3. Haz un commit con tus cambios y sube la rama a tu fork. Abre [Comparar forks](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), selecciona tu fork y tu rama como origen y `mohamadkheiry/Xrouter:main` como destino.
4. Selecciona **Create pull request**. Explica el problema, qué aporta el cambio y qué has probado. Si has modificado la interfaz, adjunta una captura de pantalla sin datos privados.

## Fuentes y licencia

Xrouter se basa en [decolua/9router](https://github.com/decolua/9router) v0.6.5. Consulta los [cambios incluidos](../../XROUTER-SOURCES.md), la [licencia MIT](../../LICENSE) y la [documentación original](../../README.upstream.md). Usa los comandos y el puerto de Xrouter que se indican en esta página.

Copyright (c) 2024–2026 decolua and contributors.
