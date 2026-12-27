// Helpers for OpenAI Responses API streaming termination + event framing
import { FORMATS } from "../translator/formats.js";
import { RESPONSES_STATUS } from "../translator/schema/finishReasons.js";
import { RESPONSES_EVENT } from "../translator/schema/streamEvents.js";
import { formatSSE } from "./streamHelpers.js";

// Responses API events that signal the stream has reached a terminal state
const OPENAI_RESPONSES_TERMINAL_EVENTS = new Set([
  RESPONSES_EVENT.COMPLETED,
  RESPONSES_EVENT.INCOMPLETE,
  "response.done",
  RESPONSES_EVENT.FAILED,
  "error"
]);

export function getOpenAIResponsesEventName(eventName, chunk) {
  if (eventName) return eventName;
  if (chunk && typeof chunk.type === "string") return chunk.type;
  return null;
}

export function isOpenAIResponsesTerminalEvent(eventName, chunk) {
  const type = getOpenAIResponsesEventName(eventName, chunk);
  if (OPENAI_RESPONSES_TERMINAL_EVENTS.has(type)) return true;
  const status = chunk?.response?.status;
  return status === RESPONSES_STATUS.COMPLETED || status === RESPONSES_STATUS.INCOMPLETE || status === RESPONSES_STATUS.FAILED;
}

// Some Responses providers finish with empty output despite sending complete
// items. Retain only the current response's final items, never text deltas.
export function createResponsesOutputTracker() {
  const items = new Map();
  let responseId = null;
  return (eventName, chunk) => {
    const type = getOpenAIResponsesEventName(eventName, chunk);
    const id = chunk.response?.id ?? chunk.response_id;
    if (type === "response.created" || (id && responseId && id !== responseId)) {
      items.clear();
      responseId = null;
    }
    if (id) responseId = id;

    if (type === RESPONSES_EVENT.OUTPUT_ITEM_DONE) {
      const { output_index: index, item } = chunk;
      if (Number.isSafeInteger(index) && index >= 0 && typeof item?.type === "string" && item.type) {
        items.set(index, item);
      }
    }

    if (!isOpenAIResponsesTerminalEvent(type, chunk)) return false;
    const response = chunk.response;
    const fill = type === RESPONSES_EVENT.COMPLETED && items.size > 0 &&
      response != null && typeof response === "object" && !Array.isArray(response) &&
      (response.output == null || (Array.isArray(response.output) && response.output.length === 0));
    if (fill) {
      response.output = [...items].sort(([a], [b]) => a - b).map(([, item]) => item);
    }
    items.clear();
    responseId = null;
    return fill;
  };
}

// Several providers signal an error inside a successful HTTP response.
export function isStreamFailure(eventName, chunk) {
  const type = getOpenAIResponsesEventName(eventName, chunk);
  return type === "error" || type === "response.failed" || chunk?.response?.status === "failed" || !!chunk?.error;
}

const sharedEncoder = new TextEncoder();

// Encoded response.failed + [DONE] payload for aborted/stalled Responses passthrough streams
export function buildAbortedResponsesTerminalBytes() {
  return sharedEncoder.encode(`${formatIncompleteOpenAIResponsesStreamFailure()}data: [DONE]\n\n`);
}

// Synthesize a response.failed event for streams that close without a terminal event
export function formatIncompleteOpenAIResponsesStreamFailure() {
  return formatSSE({
    event: "response.failed",
    data: {
      type: "response.failed",
      response: {
        id: `resp_${Date.now()}`,
        status: "failed",
        error: {
          type: "stream_error",
          code: "stream_disconnected",
          message: "stream closed before response.completed"
        }
      }
    }
  }, FORMATS.OPENAI_RESPONSES);
}
