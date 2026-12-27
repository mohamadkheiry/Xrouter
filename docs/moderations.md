# OpenAI content moderation

Send `POST /v1/moderations` through Xrouter to classify text or images. Configure an OpenAI API key under Providers and send your Xrouter API key as a bearer token. For a restricted Xrouter key, add `openai/omni-moderation-latest` to its allowed models.

```bash
curl http://127.0.0.1:21128/v1/moderations \
  -H "Authorization: Bearer $XROUTER_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"input":"Text to classify"}'
```

The default model is `omni-moderation-latest`. You can also specify `omni-moderation-2024-09-26` or prefix either model with `openai/`. The provider's `omni-moderation-csam-latest` model requires OpenAI organization approval and accepts one image per request.

Pass a string, an array of strings, or an array of typed text and image objects. Images may be HTTP(S) URLs or base64 image data URLs. Xrouter forwards them to OpenAI for processing.

```json
{
  "model": "openai/omni-moderation-latest",
  "input": [
    { "type": "text", "text": "Caption to classify" },
    { "type": "image_url", "image_url": { "url": "https://example.com/image.jpg" } }
  ]
}
```

The response preserves OpenAI's `id`, `model`, and `results`, including flags, category scores, and the input types each category considered. [OpenAI moderation reference](https://developers.openai.com/api/reference/resources/moderations/methods/create)
