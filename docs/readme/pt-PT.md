# Xrouter

O Xrouter é o gateway pessoal de IA de Mohammad Reza Kheiry. Aceda aos seus modelos locais e fornecedores de serviços na nuvem através de um único endereço, com APIs compatíveis com OpenAI, Gemini e Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · **Português (Portugal)** · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Instalação a partir do código-fonte

Execute estes comandos no diretório do projeto com Node.js 22 e npm.

```sh
npm install
npm run build
npm start
```

No Windows, após a compilação, pode executar [Start-Xrouter.cmd](../../Start-Xrouter.cmd) em vez de `npm start`. Para parar o servidor, utilize `Ctrl+C`.

## Primeiro início de sessão

1. Abra o [Painel de controlo](http://127.0.0.1:21128/dashboard). A interface é apresentada inicialmente em persa. Pode mudar de idioma no menu de idiomas.
2. Encontra a palavra-passe inicial no ficheiro `first-login.txt` do diretório de dados. Mantenha-a em segredo e defina uma nova palavra-passe no seu perfil.
3. Associe uma conta ou um serviço local em [Fornecedores](http://127.0.0.1:21128/dashboard/providers). Crie uma chave de API separada em [Ponto final](http://127.0.0.1:21128/dashboard/endpoint).
4. No seu cliente compatível com OpenAI, defina `http://127.0.0.1:21128/v1` como URL de base e introduza a nova chave de API. Os modelos disponíveis dependem dos seus fornecedores e das permissões da sua conta.
5. Utilize o [Explorador de API](http://127.0.0.1:21128/dashboard/xrouter) para copiar um pedido de exemplo. Os exemplos não são executados automaticamente. O envio de um pedido a um fornecedor de serviços pagos pode implicar custos.

## Definições locais

Por predefinição, o servidor só aceita ligações provenientes deste computador. Utilize `XROUTER_PORT` para alterar a porta e `XROUTER_DATA_DIR` para alterar o diretório de dados. Para escolher a sua própria palavra-passe inicial, defina `XROUTER_INITIAL_PASSWORD` antes de iniciar o servidor.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Esta instalação não importa contas nem dados do 9Router. As atualizações automáticas, o envio de telemetria para o projeto de origem e a publicação automática estão desativados.

## Credenciais opcionais dos fornecedores

O código-fonte público não inclui credenciais de cliente de serviços de terceiros. Antes de iniciar o servidor, defina as variáveis abaixo que correspondem às integrações que utiliza. Utilize o ID de cliente obtido no registo OAuth. Nunca inclua segredos nos commits.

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

Instale as dependências de teste em separado. O último comando exige que a compilação esteja concluída e utiliza um servidor de testes local.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Como contribuir para o Xrouter

Agradecemos as correções de erros, as novas funcionalidades, os contributos para a documentação e as traduções.

1. Crie um [fork](https://github.com/mohamadkheiry/Xrouter/fork) do repositório, clone-o e crie um ramo a partir da versão mais recente de `main`.
2. Concentre-se numa única alteração. Adicione ou atualize os testes conforme necessário e execute as verificações relevantes indicadas acima. Exclua os segredos, as definições locais e os registos privados.
3. Faça o commit das alterações e envie o ramo para o seu fork com um push. Abra [Comparar forks](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), selecione o seu fork e o seu ramo como origem e `mohamadkheiry/Xrouter:main` como destino.
4. Selecione **Create pull request**. Explique o problema, a vantagem da alteração e o que testou. Se alterou a interface, inclua uma captura de ecrã sem dados privados.

## Fontes e licença

O Xrouter baseia-se no [decolua/9router](https://github.com/decolua/9router) v0.6.5. Consulte as [alterações incluídas](../../XROUTER-SOURCES.md), a [licença MIT](../../LICENSE) e a [documentação original](../../README.upstream.md). Utilize os comandos e a porta do Xrouter indicados nesta página.

Copyright (c) 2024–2026 decolua and contributors.
