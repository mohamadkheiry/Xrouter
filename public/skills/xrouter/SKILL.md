---
name: xrouter
description: Entry point for Xrouter — local/remote AI gateway with OpenAI-compatible REST for chat, image, TTS, embeddings, web search, web fetch. Use when the user mentions Xrouter, XROUTER_URL, or wants AI without writing provider boilerplate. This skill covers setup + indexes capability skills; fetch the relevant capability SKILL.md from the URLs below when needed.
---

# Xrouter

Local/remote AI gateway exposing OpenAI-compatible REST. One key, many providers, auto-fallback.

## Setup

```bash
export XROUTER_URL="http://127.0.0.1:21128"      # or VPS / tunnel URL
export XROUTER_API_KEY="sk-..."                      # from Dashboard → Keys (only if requireApiKey=true)
```

All requests: `${XROUTER_URL}/v1/...` with header `Authorization: Bearer ${XROUTER_API_KEY}` (omit if auth disabled).

Verify: `curl $XROUTER_URL/api/health` → `{"ok":true}`

## Discover models

```bash
curl $XROUTER_URL/v1/models                  # chat/LLM (default)
curl $XROUTER_URL/v1/models/image            # image-gen
curl $XROUTER_URL/v1/models/tts              # text-to-speech
curl $XROUTER_URL/v1/models/embedding        # embeddings
curl $XROUTER_URL/v1/models/web              # web search + fetch (entries have `kind` field)
curl $XROUTER_URL/v1/models/stt              # speech-to-text
curl $XROUTER_URL/v1/models/image-to-text    # vision
```

Use `data[].id` as `model` field in requests. Combos appear with `owned_by:"combo"`.

Response shape:
```json
{ "object": "list", "data": [
  { "id": "openai/gpt-5", "object": "model", "owned_by": "openai", "created": 1735000000 },
  { "id": "tavily/search", "object": "model", "kind": "webSearch", "owned_by": "tavily", "created": 1735000000 }
]}
```

## Capability skills

When the user needs a specific capability, fetch that skill's `SKILL.md` from its raw URL:

| Capability | Raw URL |
|---|---|
| Chat / code-gen | http://127.0.0.1:21128/skills/xrouter-chat/SKILL.md |
| Image generation | http://127.0.0.1:21128/skills/xrouter-image/SKILL.md |
| Text-to-speech | http://127.0.0.1:21128/skills/xrouter-tts/SKILL.md |
| Speech-to-text | http://127.0.0.1:21128/skills/xrouter-stt/SKILL.md |
| Embeddings | http://127.0.0.1:21128/skills/xrouter-embeddings/SKILL.md |
| Web search | http://127.0.0.1:21128/skills/xrouter-web-search/SKILL.md |
| Web fetch (URL → markdown) | http://127.0.0.1:21128/skills/xrouter-web-fetch/SKILL.md |

## Errors

- 401 → set/refresh `XROUTER_API_KEY` (Dashboard → Keys)
- 400 `Invalid model format` → check `model` exists in `/v1/models/<kind>`
- 503 `All accounts unavailable` → wait `retry-after` or add another provider account
