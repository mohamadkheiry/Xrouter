# Xrouter

Xrouter è il gateway di IA personale di Mohammad Reza Kheiry. Accedi ai tuoi modelli locali e ai fornitori cloud da un unico indirizzo tramite API compatibili con OpenAI, Gemini e Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · **Italiano** · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Installazione dal codice sorgente

Esegui questi comandi nella directory del progetto con Node.js 22 e npm.

```sh
npm install
npm run build
npm start
```

Al termine della compilazione, su Windows puoi eseguire [Start-Xrouter.cmd](../../Start-Xrouter.cmd) al posto di `npm start`. Per arrestare il server, usa `Ctrl+C`.

## Primo accesso

1. Apri la [Dashboard](http://127.0.0.1:21128/dashboard). Inizialmente l’interfaccia è in persiano. Puoi cambiare lingua dal menu delle lingue.
2. Trovi la password iniziale nel file `first-login.txt` nella directory dei dati. Tienila segreta e imposta una nuova password nel tuo profilo.
3. Collega un account o un servizio locale in [Fornitori](http://127.0.0.1:21128/dashboard/providers). Crea una chiave API separata in [Endpoint](http://127.0.0.1:21128/dashboard/endpoint).
4. Nel client compatibile con OpenAI, imposta `http://127.0.0.1:21128/v1` come URL di base e inserisci la nuova chiave API. I modelli disponibili dipendono dai fornitori e dalle autorizzazioni del tuo account.
5. Usa lo strumento [Esplora API](http://127.0.0.1:21128/dashboard/xrouter) per copiare una richiesta di esempio. Gli esempi non vengono eseguiti automaticamente. L’invio di una richiesta a un fornitore a pagamento può comportare costi.

## Impostazioni locali

Per impostazione predefinita, il server accetta connessioni solo da questo computer. Usa `XROUTER_PORT` per cambiare la porta e `XROUTER_DATA_DIR` per cambiare la directory dei dati. Per scegliere la password iniziale, imposta `XROUTER_INITIAL_PASSWORD` prima di avviare il server.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Questa installazione non importa account o dati da 9Router. Gli aggiornamenti automatici, l’invio di dati di telemetria al progetto di origine e la pubblicazione automatica sono disattivati.

## Credenziali facoltative dei fornitori

Il codice sorgente pubblico non include le credenziali client di servizi di terze parti. Prima dell’avvio, imposta le variabili elencate di seguito per le integrazioni che usi. Usa l’ID client ottenuto durante la registrazione OAuth. Non includere mai dati segreti nei commit.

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

## Test

Installa separatamente le dipendenze per i test. L’ultimo comando richiede che la compilazione sia terminata e usa un server di test locale.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Contribuire a Xrouter

Apprezziamo le correzioni di bug, le nuove funzionalità, i contributi alla documentazione e le traduzioni.

1. Crea un [fork](https://github.com/mohamadkheiry/Xrouter/fork) del repository, clonalo e crea un branch a partire dalla versione più recente di `main`.
2. Concentrati su una sola modifica. Aggiungi o aggiorna i test se necessario ed esegui i controlli pertinenti indicati sopra. Escludi i segreti, le impostazioni locali e i log privati.
3. Esegui il commit delle modifiche e invia il branch al tuo fork con un push. Apri [Confronta i fork](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), seleziona il tuo fork e il tuo branch come origine e `mohamadkheiry/Xrouter:main` come destinazione.
4. Seleziona **Create pull request**. Descrivi il problema, i vantaggi della modifica e cosa hai testato. Se hai modificato l’interfaccia, allega uno screenshot privo di dati privati.

## Fonti e licenza

Xrouter si basa su [decolua/9router](https://github.com/decolua/9router) v0.6.5. Consulta le [modifiche incluse](../../XROUTER-SOURCES.md), la [licenza MIT](../../LICENSE) e la [documentazione originale](../../README.upstream.md). Usa i comandi e la porta di Xrouter indicati in questa pagina.

Copyright (c) 2024–2026 decolua and contributors.
