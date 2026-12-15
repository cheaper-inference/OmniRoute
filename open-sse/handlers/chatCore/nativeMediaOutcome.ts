import type { MediaOutcome, NativeRoute } from "./nativeMediaContract.ts";

type RecordValue = Record<string, unknown>;
const failures = new Set(["failed", "cancelled", "canceled", "incomplete", "error"]);
const readSignal = /^response\.video_read(?:_call)?\.(?:[a-z_]{1,64})$/;

export function initialOutcome(needsReader: boolean): MediaOutcome {
  return {
    uploaded: 0,
    request: "unknown",
    hostedRead: needsReader ? "unknown" : "not_requested",
    response: "unknown",
    usage: "unknown",
  };
}

function observeRead(outcome: MediaOutcome, status: unknown, error?: unknown) {
  if (outcome.hostedRead === "not_requested" || outcome.hostedRead === "failed") return;
  if (error || failures.has(String(status))) outcome.hostedRead = "failed";
  else if (status === "completed") outcome.hostedRead = "completed";
}

function readerItem(outcome: MediaOutcome, item: unknown) {
  const value = item as RecordValue | undefined;
  if (value?.type !== "video_read" && value?.type !== "video_read_call") return false;
  observeRead(outcome, value.status, value.error);
  return true;
}

// Hosted reader events and items never become Claude tools. An explicit failure
// survives both a later successful reader event and a completed text response.
export function observeMediaEvent(outcome: MediaOutcome, event: RecordValue & { type: string }) {
  const response = event.response as RecordValue | undefined;
  if (event.type === "response.created" || event.type === "response.in_progress")
    outcome.request = "accepted";
  if (event.type === "response.completed" || event.type === "response.done") {
    outcome.request = "accepted";
    outcome.response = response?.status === "completed" ? "completed" : "failed";
  }
  if (
    ["response.failed", "response.cancelled", "response.incomplete", "error"].includes(event.type)
  )
    outcome.response = "failed";
  if (readSignal.test(event.type)) {
    observeRead(outcome, event.type.split(".").at(-1), event.error);
    observeRead(outcome, event.status);
    return null;
  }
  if (readerItem(outcome, event.item)) return null;
  if (!Array.isArray(response?.output)) return event;
  const output = response.output.filter((item) => !readerItem(outcome, item));
  return { ...event, response: { ...response, output } };
}

/** The adapter checks its own documented terminal receipt for a synthetic run.
 * A normal turn never invokes this callback or stores a response payload. */
export function observeDiagnosticReceipt(route: NativeRoute, event: RecordValue) {
  const { delivery, diagnostic } = route;
  const operation = delivery?.diagnosticOperation;
  if (!operation || !diagnostic || event.type !== "response.completed") return;
  const response = event.response as RecordValue | undefined;
  delivery.confirmed =
    response?.status === "completed" &&
    response.model === route.target.model &&
    diagnostic.documented.includes(operation) &&
    diagnostic.confirms(operation, event) === true;
}
