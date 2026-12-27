# Xrouter

Xrouter é o gateway pessoal de IA de Mohammad Reza Kheiry. Acesse seus modelos locais e provedores de nuvem por um único endereço com APIs compatíveis com OpenAI, Gemini e Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · **Português (Brasil)** · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Instalação a partir do código-fonte

Execute estes comandos no diretório do projeto com Node.js 22 e npm.

```sh
npm install
npm run build
npm start
```

No Windows, após a compilação, você pode executar [Start-Xrouter.cmd](../../Start-Xrouter.cmd) em vez de `npm start`. Para parar o servidor, use `Ctrl+C`.

## Primeiro acesso

1. Abra o [Painel](http://127.0.0.1:21128/dashboard). A interface é exibida inicialmente em persa. Use o menu de idiomas para escolher outro idioma.
2. A senha inicial está no arquivo `first-login.txt` no diretório de dados. Mantenha-a em sigilo e defina uma nova senha no seu perfil.
3. Conecte uma conta ou um serviço local em [Provedores](http://127.0.0.1:21128/dashboard/providers). Crie uma chave de API separada em [Endpoint](http://127.0.0.1:21128/dashboard/endpoint).
4. No seu cliente compatível com OpenAI, defina `http://127.0.0.1:21128/v1` como URL base e insira a nova chave de API. Os modelos disponíveis dependem dos seus provedores e das permissões da sua conta.
5. Use o [Explorador de API](http://127.0.0.1:21128/dashboard/xrouter) para copiar uma solicitação de exemplo. Os exemplos não são executados automaticamente. O envio de uma solicitação a um provedor pago pode gerar cobranças.

## Configurações locais

Por padrão, o servidor só aceita conexões deste computador. Use `XROUTER_PORT` para alterar a porta e `XROUTER_DATA_DIR` para alterar o diretório de dados. Para escolher sua própria senha inicial, defina `XROUTER_INITIAL_PASSWORD` antes de iniciar o servidor.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Esta instalação não importa contas nem dados do 9Router. As atualizações automáticas, o envio de telemetria ao projeto de origem e a publicação automática estão desativados.

## Credenciais opcionais dos provedores

O código-fonte público não inclui credenciais de cliente de serviços de terceiros. Antes de iniciar o servidor, defina as variáveis abaixo que correspondem às integrações que você usa. Use o ID de cliente obtido no registro OAuth. Nunca inclua segredos em commits.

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

## Testes

Instale as dependências de teste separadamente. O último comando exige que a compilação tenha sido concluída e usa um servidor de testes local.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Como contribuir com o Xrouter

Agradecemos as correções de bugs, os novos recursos, as contribuições para a documentação e as traduções.

1. Crie um [fork](https://github.com/mohamadkheiry/Xrouter/fork) do repositório, clone seu fork e crie uma branch a partir da versão mais recente de `main`.
2. Concentre-se em uma única alteração. Adicione ou atualize os testes conforme necessário e execute as verificações pertinentes indicadas acima. Deixe de fora segredos, configurações locais e logs privados.
3. Faça o commit das alterações e envie a branch para o seu fork com um push. Abra [Comparar forks](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), selecione seu fork e sua branch como origem e `mohamadkheiry/Xrouter:main` como destino.
4. Selecione **Create pull request**. Explique o problema, o benefício da alteração e o que você testou. Se tiver alterado a interface, inclua uma captura de tela sem dados privados.

## Fontes e licença

O Xrouter é baseado no [decolua/9router](https://github.com/decolua/9router) v0.6.5. Consulte as [alterações incluídas](../../XROUTER-SOURCES.md), a [licença MIT](../../LICENSE) e a [documentação original](../../README.upstream.md). Use os comandos e a porta do Xrouter indicados nesta página.

Copyright (c) 2024–2026 decolua and contributors.
