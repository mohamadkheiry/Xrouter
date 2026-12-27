# Live voice and direct APIs

[Start Xrouter](../README.md#install-from-source) with `npm start` after building it. In **Providers**, connect the service you want to use. Create a separate Xrouter key under **Endpoint & Key**. Use that key in clients and keep provider credentials on the server.

The default local addresses are `http://127.0.0.1:21128` for HTTP and `ws://127.0.0.1:21128` for WebSockets. If you changed the port, update the examples accordingly.

## Live voice

Connect OpenAI or Gemini and use an active Xrouter key. For restricted keys, add qualified model IDs such as `openai/gpt-live-1.1` or `gemini/gemini-4-live` to the allow list.

| API | WebSocket path | First session event |
| --- | --- | --- |
| [GPT-Live](https://developers.openai.com/api/reference/resources/live/primary-websocket) | `/v1/live/sessions` | Send `session.start` with `session.model`, then await `session.started`. |
| [OpenAI Realtime](https://developers.openai.com/api/docs/guides/voice-websockets) | `/v1/realtime?model=gpt-realtime-2.1` | Await `session.created`. |
| [Realtime transcription](https://developers.openai.com/api/docs/guides/realtime-transcription) | `/v1/realtime?intent=transcription` | Await `session.created`, then send `session.update` with `session.type: "transcription"`. The selected model defaults to `gpt-live-transcribe`. Include `&model=<id>` on the Xrouter URL to select a different transcription model and use the same model in the update. |
| [Realtime translation](https://developers.openai.com/api/docs/guides/realtime-translation) | `/v1/realtime/translations?model=gpt-realtime-translate` | Await `session.created` and set the target language with `session.update`. |
| [GPT-Live sideband](https://developers.openai.com/api/reference/resources/live/sideband-websocket) | `/v1/live/sessions/<session_id>/attach` | Attach to a session owned by the same Xrouter key. |
| [Realtime sideband](https://developers.openai.com/api/docs/guides/voice-server-controls?api=realtime) | `/v1/realtime?call_id=<call_id>` | Attach to a call owned by the same Xrouter key. |
| [Gemini Live](https://aistudio.google.com/api-reference/live) | `/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent` | Send `setup` with a model such as `models/gemini-4-live` and await `setupComplete`. Conversation, translation, and transcription use the same connection with their respective models and configuration. |
| [Gemini Live with an ephemeral token](https://aistudio.google.com/docs/live-api/ephemeral-tokens) | `/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained` | Use a token from `POST /v1beta/auth_tokens` as `?access_token=...` or `Authorization: Token ...`, then send `setup`. |

For OpenAI, send `Authorization: Bearer <Xrouter key>` on the upgrade. For standard Gemini Live, use `x-goog-api-key: <Xrouter key>`. When connecting remotely, use `wss://` and enable WebSocket upgrades on the reverse proxy. Provider connections for these endpoints use direct outbound access.

## HTTP session methods

- **GPT-Live:** `POST /v1/live/sessions` creates a WebRTC session or starts an outbound SIP call. Under `/v1/live/sessions/<session_id>`, `GET /content` retrieves session content and `POST` supports `/accept`, `/fork`, `/hangup`, `/refer`, and `/reject`.
- **OpenAI Realtime:** `POST /v1/realtime/calls` accepts the WebRTC multipart SDP offer and session config. Under `/v1/realtime/calls/<call_id>`, `POST` supports `/accept`, `/hangup`, `/refer`, and `/reject`. `POST /v1/realtime/client_secrets` and `POST /v1/realtime/translations/client_secrets` mint short-lived tokens for direct OpenAI clients. For server-mediated translation WebRTC, post JSON `{ "sdp": "…", "session": { "audio": { "output": { "language": "es" } } } }` to `/v1/realtime/translations/calls`.
- **Gemini Live:** `POST /v1beta/auth_tokens` accepts the native payload with an explicit `bidiGenerateContentSetup.model`. Use the returned `name` as the short-lived token. The gateway pins it to the authorized model and keeps the provider API key on the server.

OpenAI WebRTC negotiation and client-secret issuance require an unrestricted Xrouter key because OpenAI clients can update their session options independently. WebSocket sidebands and REST session actions use the same Xrouter key and provider connection as the session owner.

For inbound OpenAI SIP, configure `OPENAI_VOICE_SIP_FAMILY` (`live` or `realtime`), `OPENAI_VOICE_SIP_CONNECTION_ID`, `OPENAI_VOICE_SIP_ROUTER_KEY_ID`, and `OPENAI_VOICE_SIP_WEBHOOK_SECRET` on the server. Your webhook receiver can forward the original signed delivery and its `webhook-*` headers to `POST /v1/<family>/sip_webhook`, authenticated with the configured router key. The call becomes available for acceptance or rejection after signature verification.

## Direct API examples

For the examples below, set `XROUTER_API_KEY` in your shell to the local key you created.

| Task | Provider | Endpoint |
| --- | --- | --- |
| [Rank documents](rerank.md) | Cohere or Voyage AI | `POST /v1/rerank` |
| [Moderate text and images](moderations.md) | OpenAI | `POST /v1/moderations` |
| [Extract text from documents](ocr.md) | Mistral | `POST /v1/ocr` |
| [Transcribe an audio file](mistral-transcription.md) | Mistral Voxtral | `POST /v1/audio/transcriptions` |
| [Send a chat message](stepfun.md) | StepFun | `POST /v1/chat/completions` |

For dashboard reports, see [usage by API key](usage-by-key.md) and [live audio usage](live-usage-reporting.md).
