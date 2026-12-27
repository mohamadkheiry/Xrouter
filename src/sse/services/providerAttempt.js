import { trackPendingRequest } from "@/lib/db/repos/usageRepo.js";

// Each resolved account attempt owns its own handle, even for concurrent calls
// to the same model. Keep this separate from billing and chat's own tracking.
export function startProviderAttempt(provider, model, connectionId, signal) {
  const pending = trackPendingRequest(model, provider, connectionId, true);
  const abort = () => pending.finish(signal.reason?.name === "TimeoutError");
  if (signal?.aborted) abort();
  else signal?.addEventListener("abort", abort, { once: true });

  function finish(failed) {
    signal?.removeEventListener("abort", abort);
    pending.finish(failed);
  }

  // Forward streamed bodies on demand. Do not buffer, clone or parse payloads.
  function stream(response, failedAtEnd = () => false) {
    const reader = response.body.getReader();
    const body = new ReadableStream({
      async pull(controller) {
        const { done, value } = await reader.read();
        if (done) return controller.close();
        pending.touch();
        controller.enqueue(value);
      },
      cancel(reason) {
        finish(false);
        return reader.cancel(reason);
      },
    });
    reader.closed.then(() => finish(failedAtEnd()), () => finish(true));
    return new Response(body, response);
  }
  return { finish, stream };
}

export async function runProviderAttempt(core, args, { provider, model } = args.modelInfo ?? args) {
  const attempt = startProviderAttempt(provider, model, args.credentials?.connectionId, args.signal);
  let failed = true;
  let streaming = false;
  try {
    // Image adapters report success only after receiving the final image.
    // An in-band SSE error otherwise looks like a clean HTTP 200 and EOF.
    let completed = false;
    const options = args.streamToClient && args.onRequestSuccess ? {
      ...args,
      async onRequestSuccess(...values) {
        await args.onRequestSuccess(...values);
        completed = true;
      },
    } : args;
    const result = await core(options);
    failed = !result.success;
    if (!failed && args.streamToClient && result.response?.body &&
        result.response.headers.get("content-type")?.startsWith("text/event-stream")) {
      const response = attempt.stream(result.response, () => !!args.onRequestSuccess && !completed);
      streaming = true;
      return { ...result, response };
    }
    return result;
  } finally {
    if (!streaming) attempt.finish(failed);
  }
}
