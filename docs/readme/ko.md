# Xrouter

Xrouter는 Mohammad Reza Kheiry의 개인용 AI 게이트웨이입니다. OpenAI, Gemini, Anthropic과 호환되는 API를 통해 하나의 주소로 로컬 모델과 클라우드 제공업체에 연결할 수 있습니다.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · **한국어** · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## 소스에서 설치하기

Node.js 22와 npm을 준비한 후 프로젝트 디렉터리에서 다음 명령을 실행하세요.

```sh
npm install
npm run build
npm start
```

빌드가 끝나면 Windows에서는 `npm start` 대신 [Start-Xrouter.cmd](../../Start-Xrouter.cmd)를 실행할 수 있습니다. 서버를 중지하려면 `Ctrl+C`을 실행하세요.

## 첫 로그인

1. [대시보드](http://127.0.0.1:21128/dashboard)를 엽니다. 처음에는 화면이 페르시아어로 표시됩니다. 언어 메뉴에서 표시 언어를 변경할 수 있습니다.
2. 데이터 디렉터리의 `first-login.txt`에서 초기 비밀번호를 확인하세요. 비밀번호를 다른 사람에게 공개하지 말고 프로필에서 새 비밀번호를 설정하세요.
3. [제공업체](http://127.0.0.1:21128/dashboard/providers)에서 계정이나 로컬 서비스를 연결하세요. 그런 다음 [엔드포인트](http://127.0.0.1:21128/dashboard/endpoint)에서 별도의 API 키를 만드세요.
4. OpenAI 호환 클라이언트의 기본 URL을 `http://127.0.0.1:21128/v1`로 설정하고 새 API 키를 입력하세요. 사용할 수 있는 모델은 제공업체와 계정 권한에 따라 달라집니다.
5. [API 탐색기](http://127.0.0.1:21128/dashboard/xrouter)에서 요청 예시를 복사할 수 있습니다. 예시는 자동으로 실행되지 않습니다. 유료 서비스 제공업체에 요청을 보내면 요금이 발생할 수 있습니다.

## 로컬 설정

기본적으로 서버는 이 컴퓨터에서 오는 연결만 수신합니다. 포트를 변경하려면 `XROUTER_PORT`를, 데이터 디렉터리를 변경하려면 `XROUTER_DATA_DIR`를 설정하세요. 초기 비밀번호를 직접 지정하려면 서버를 시작하기 전에 `XROUTER_INITIAL_PASSWORD`를 설정하세요.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

설치 시 9Router에서 계정이나 데이터를 가져오지 않습니다. 자동 업데이트, 업스트림 프로젝트로의 원격 분석 데이터 전송, 자동 배포는 비활성화되어 있습니다.

## 제공업체 인증 정보(선택 사항)

공개 소스 코드에는 타사 클라이언트 인증 정보가 포함되어 있지 않습니다. 시작하기 전에 아래 변수 중 연동할 서비스에 해당하는 변수를 설정하세요. 직접 앱을 등록할 때 발급받은 OAuth 클라이언트 ID를 사용하세요. 비밀 정보는 절대 커밋하지 마세요.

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

## 테스트

테스트에 필요한 의존성은 별도로 설치하세요. 마지막 명령은 빌드가 완료된 후에 실행해야 하며 로컬 테스트 서버를 사용합니다.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Xrouter에 기여하기

버그 수정, 새 기능 추가, 문서 개선, 번역 모두 환영합니다.

1. 저장소를 [포크](https://github.com/mohamadkheiry/Xrouter/fork)한 뒤 포크한 저장소를 로컬에 복제하고 최신 `main`에서 새 브랜치를 만드세요.
2. 한 번에 한 가지 변경에 집중하세요. 필요에 따라 테스트를 추가하거나 수정하고 위에 나온 검사 중 관련 항목을 실행하세요. 비밀 키 등 민감한 정보, 로컬 설정, 비공개 로그는 제외하세요.
3. 변경 사항을 커밋하고 브랜치를 내 포크로 푸시하세요. ‘[포크 간 비교](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**)’를 열어 내 포크와 브랜치를 소스로 선택하고 대상을 `mohamadkheiry/Xrouter:main`으로 설정하세요.
4. ‘**Create pull request**’를 선택하세요. 해결하려는 문제, 변경의 이점, 테스트한 내용을 설명하세요. 화면을 변경했다면 비공개 정보가 노출되지 않는 스크린샷을 첨부하세요.

## 출처 및 라이선스

[decolua/9router](https://github.com/decolua/9router) v0.6.5를 기반으로 합니다. [이 버전의 변경 사항](../../XROUTER-SOURCES.md), [MIT 라이선스](../../LICENSE), [원본 문서](../../README.upstream.md)를 참고하세요. Xrouter를 사용할 때는 이 페이지에 안내된 명령과 포트를 사용하세요.

Copyright (c) 2024–2026 decolua and contributors.
