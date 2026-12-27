# StepFun direct API

1. Create an international API key on the [StepFun Open Platform](https://platform.stepfun.ai/interface-key).
2. In Xrouter, open **Providers**, select **StepFun**, and save the StepFun API key.
3. Use your Xrouter API key to call the Xrouter endpoint.

```sh
curl http://127.0.0.1:21128/v1/chat/completions \
  -H "Authorization: Bearer ${XROUTER_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{"model":"stepfun/step-5","messages":[{"role":"user","content":"Hello"}],"stream":false}'
```

The connector sends OpenAI-compatible chat completions directly to the international, usage-based StepFun API. The Xrouter model IDs are `stepfun/step-5`, `stepfun/step-5-preview`, `stepfun/step-3.7-flash`, `stepfun/step-3.5-flash`, and `stepfun/step-3.5-flash-2603`. Use `"stream": true` for incremental responses.

Connection validation uses StepFun's published model-list endpoint.

[StepFun model catalog](https://platform.stepfun.ai/docs/en/guides/models/overview) · [Chat Completions](https://platform.stepfun.ai/docs/en/api-reference/chat/chat-completion-create) · [List models](https://platform.stepfun.ai/docs/en/api-reference/models/list)
