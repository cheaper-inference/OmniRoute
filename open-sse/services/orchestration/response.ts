import { z } from "zod";
import { FORMATS } from "../../translator/formats.ts";
import { parseSSEDataLines, parseSSEDataPayload } from "../../utils/streamHelpers.ts";
import { buildStreamSummaryFromEvents } from "../../utils/streamPayloadCollector.ts";
import { extractPanelText } from "../fusion.ts";
import { asArray, asRecord, type OrchestrationBody } from "./bodies.ts";
import { visibleCandidate } from "./responseEvidence.ts";
import { readResponsesStreamToolNames } from "./responsesToolIdentity.ts";
import {
  hasGeminiPromptBlock,
  isCompletedReviewCandidate,
  RESPONSES_CLIENT_TOOL_TYPES,
} from "./reviewCandidate.ts";

export const INTERNAL_RESPONSE_BYTES = 64 * 1024;
export const FINAL_RESPONSE_BYTES = 8 * 1024 * 1024;

const plannerDecision = z.strictObject({
  action: z.enum(["execute", "finalize"]),
  instructions: z.string().trim().min(1).max(4096),
});
const reviewerDecision = z.strictObject({
  verdict: z.enum(["approve", "revise"]),
  reason: z.string().trim().max(2048),
});

function readDecisionJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export function parsePlannerDecision(body: OrchestrationBody) {
  const result = plannerDecision.safeParse(
    readDecisionJson(extractPanelText(visibleCandidate(body)))
  );
  return result.success ? result.data : null;
}

export function parseReviewerDecision(body: OrchestrationBody) {
  const result = reviewerDecision.safeParse(
    readDecisionJson(extractPanelText(visibleCandidate(body)))
  );
  if (!result.success || (result.data.verdict === "revise" && !result.data.reason)) return null;
  return result.data;
}

export class OrchestrationOutputError extends Error {
  constructor(
    public readonly code: string,
    message: string
  ) {
    super(message);
  }
}

async function readBounded(
  body: ReadableStream<Uint8Array>,
  limit: number,
  signal: AbortSignal
): Promise<ArrayBuffer> {
  const reader = body.getReader();
  const cancel = () => void reader.cancel().catch(() => undefined);
  let bytes = new Uint8Array(Math.min(limit, 16 * 1024));
  let used = 0;
  signal.addEventListener("abort", cancel, { once: true });
  try {
    while (true) {
      signal.throwIfAborted();
      const chunk = await reader.read();
      signal.throwIfAborted();
      if (chunk.done) return bytes.buffer.slice(0, used);
      const needed = used + chunk.value.byteLength;
      if (needed > limit) {
        throw new OrchestrationOutputError(
          "orchestration_response_too_large",
          "The upstream answer exceeded the Orchestrator response buffer limit"
        );
      }
      if (needed > bytes.length) {
        const grown = new Uint8Array(Math.min(limit, Math.max(needed, bytes.length * 2)));
        grown.set(bytes);
        bytes = grown;
      }
      bytes.set(chunk.value, used);
      used = needed;
    }
  } catch (error) {
    cancel();
    throw error;
  } finally {
    signal.removeEventListener("abort", cancel);
    reader.releaseLock();
  }
}

export async function inspectOrchestrationError(
  response: Response,
  signal: AbortSignal
): Promise<{ code?: string; type?: string; message?: string }> {
  if (!response.headers.get("content-type")?.includes("json")) return {};
  try {
    const body = response.clone().body;
    if (!body) return {};
    const bytes = await readBounded(body, INTERNAL_RESPONSE_BYTES, signal);
    const root = asRecord(readDecisionJson(new TextDecoder().decode(bytes)));
    const error = asRecord(root.error ?? root);
    return {
      code: typeof error.code === "string" ? error.code : undefined,
      type: typeof error.type === "string" ? error.type : undefined,
      message: typeof error.message === "string" ? error.message : undefined,
    };
  } catch {
    signal.throwIfAborted();
    return {};
  }
}

function readSseFrames(stream: string): OrchestrationBody[] {
  const frames: OrchestrationBody[] = [];
  let start = 0;
  let data: string[] = [];
  let eventType = "";
  const save = () => {
    const value = asRecord(parseSSEDataLines(data, { eventType, logWarning: false }));
    data = [];
    eventType = "";
    if (Object.keys(value).length > 0) frames.push(value);
  };
  while (start < stream.length) {
    const end = stream.indexOf("\n", start);
    const line = stream.slice(start, end === -1 ? stream.length : end).trim();
    if (line === "") save();
    else if (line.startsWith("data:")) data.push(line.slice(5).trimStart());
    else if (line.startsWith("event:")) eventType = line.slice(6).trim();
    if (end === -1) break;
    start = end + 1;
  }
  save();
  return frames;
}

function readStreamFrames(text: string, ndjson: boolean): OrchestrationBody[] {
  if (!ndjson) return readSseFrames(text);
  return text
    .split(/\r?\n/)
    .map((line) => asRecord(parseSSEDataPayload(line, { logWarning: false })))
    .filter((frame) => Object.keys(frame).length > 0);
}

const failedStatuses = new Set(["failed", "cancelled", "canceled"]);
const failedEvents = new Set([
  "error",
  "response.failed",
  "response.cancelled",
  "response.canceled",
]);
const terminalResponses = new Set(["response.completed", "response.done", "response.incomplete"]);
const terminalStatuses = new Set(["completed", "incomplete"]);

function responseStatus(frame: OrchestrationBody): string {
  return String(asRecord(frame.response ?? frame).status ?? "");
}

function failedFrame(frame: OrchestrationBody): boolean {
  return (
    failedEvents.has(String(frame.type)) ||
    failedStatuses.has(responseStatus(frame)) ||
    (frame.error != null && !Array.isArray(frame.choices))
  );
}

function terminalFrame(frame: OrchestrationBody, format: string): boolean {
  if (format === FORMATS.OPENAI_RESPONSES) {
    return terminalResponses.has(String(frame.type)) || terminalStatuses.has(responseStatus(frame));
  }
  if (frame.done === true || frame.type === "message_stop") return true;
  if ((format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY) && hasGeminiPromptBlock(frame))
    return true;
  if (frame.type === "message_delta") return Boolean(asRecord(frame.delta).stop_reason);
  const candidates = frame.candidates ?? asRecord(frame.response).candidates;
  const gemini = asRecord(asArray(candidates)[0]);
  const chat = asRecord(asArray(frame.choices)[0]);
  return Boolean(gemini.finishReason || chat.finish_reason);
}

function decodeStream(
  text: string,
  contentType: string,
  format: string,
  model: string
): { frames: OrchestrationBody[]; body: OrchestrationBody } {
  const frames = readStreamFrames(text, contentType.includes("application/x-ndjson"));
  if (frames.some(failedFrame)) {
    throw new OrchestrationOutputError(
      "orchestration_upstream_stream_failed",
      "The upstream stream reported a failure before completion"
    );
  }
  if (!frames.some((frame) => terminalFrame(frame, format))) {
    throw new OrchestrationOutputError(
      "orchestration_invalid_response",
      "The upstream returned an invalid or incomplete response"
    );
  }
  const visibleFrames = frames.filter((frame) => frame.done !== true);
  const events = visibleFrames.map((data, index) => ({
    index,
    data:
      data.response && (format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY)
        ? data.response
        : data,
  }));
  const body = asRecord(buildStreamSummaryFromEvents(events, format, model));
  return { frames: visibleFrames, body };
}

function readGeminiToolNames(value: OrchestrationBody): string[] {
  const nested = asRecord(value.response);
  return asArray(value.candidates ?? nested.candidates).flatMap((candidate) =>
    asArray(asRecord(asRecord(candidate).content).parts).flatMap((part) => {
      const row = asRecord(part);
      const call = row.functionCall ?? row.function_call;
      if (!call) return [];
      const name = asRecord(call).name;
      return [typeof name === "string" ? name : ""];
    })
  );
}

function nameFromTool(value: unknown): string {
  const row = asRecord(value);
  const name = row.name ?? asRecord(row.function ?? row.custom).name;
  return typeof name === "string" ? name : "";
}

function readToolNames(body: OrchestrationBody): string[] {
  return [
    ...asArray(body.choices).flatMap((choice) => {
      const message = asRecord(asRecord(choice).message);
      const names = asArray(message.tool_calls).map(nameFromTool);
      if (message.function_call) names.push(nameFromTool(message.function_call));
      return names;
    }),
    ...asArray(body.content)
      .filter((part) => asRecord(part).type === "tool_use")
      .map(nameFromTool),
    ...asArray(body.output)
      .filter((part) => RESPONSES_CLIENT_TOOL_TYPES.has(String(asRecord(part).type)))
      .map(nameFromTool),
    ...readGeminiToolNames(body),
  ];
}

function assertSuccessfulBody(
  body: OrchestrationBody,
  format: string,
  frames: OrchestrationBody[] | undefined,
  review: boolean
): void {
  if (Object.keys(body).length === 0) {
    throw new OrchestrationOutputError(
      "orchestration_invalid_response",
      "The upstream returned an invalid or incomplete response"
    );
  }
  if (body.error || failedStatuses.has(String(body.status))) {
    throw new OrchestrationOutputError(
      "orchestration_upstream_failed",
      "The upstream reported a failed response"
    );
  }
  if (review && !isCompletedReviewCandidate(body, format, frames)) {
    throw new OrchestrationOutputError(
      "orchestration_invalid_response",
      "The upstream returned an invalid or incomplete review candidate"
    );
  }
}

function collectVisibleEvidence(
  body: OrchestrationBody,
  frames: OrchestrationBody[] | undefined,
  review: boolean
): unknown {
  const evidence = frames ? frames.map(visibleCandidate).filter(Boolean) : visibleCandidate(body);
  if (evidence && (!Array.isArray(evidence) || evidence.length > 0)) return evidence;
  if (review) {
    throw new OrchestrationOutputError(
      "orchestration_invalid_response",
      "The upstream response contains no reviewable content"
    );
  }
  return { limitation: "The executor supplied no visible evidence." };
}

function streamToolNames(
  body: OrchestrationBody,
  frames: OrchestrationBody[],
  format: string
): string[] {
  if (format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY)
    return frames.flatMap(readGeminiToolNames);
  if (format !== FORMATS.OPENAI_RESPONSES) return readToolNames(body);
  const names = readResponsesStreamToolNames(frames, (frame) => terminalFrame(frame, format));
  if (!names) {
    throw new OrchestrationOutputError(
      "orchestration_invalid_response",
      "The upstream stream reported inconsistent tool identities"
    );
  }
  return names;
}

// Only plain, complete answers may advance to another role target after HTTP 200.
// A native refusal, partial answer, or provider-side action must never be replayed.
function plainAnswer(body: OrchestrationBody, format: string): boolean {
  if (!isCompletedReviewCandidate(body, format) || body.refusal) return false;
  if (format === FORMATS.OPENAI_RESPONSES) {
    return asArray(body.output).every((item) => {
      const row = asRecord(item);
      return (
        row.type === "reasoning" ||
        (row.type === "message" &&
          asArray(row.content).every((part) => asRecord(part).type === "output_text"))
      );
    });
  }
  if (format === FORMATS.CLAUDE) {
    return (
      (body.stop_reason == null || body.stop_reason === "end_turn") &&
      asArray(body.content).every((item) =>
        ["text", "thinking", "redacted_thinking"].includes(String(asRecord(item).type))
      )
    );
  }
  if (format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY) {
    return (
      !hasGeminiPromptBlock(body) &&
      asArray(body.candidates ?? asRecord(body.response).candidates).every((item) => {
        const row = asRecord(item);
        return (
          (row.finishReason == null || row.finishReason === "STOP") &&
          asArray(asRecord(row.content).parts).every(
            (part) => typeof asRecord(part).text === "string"
          )
        );
      })
    );
  }
  return asArray(body.choices).every((item) => {
    const row = asRecord(item);
    const message = asRecord(row.message);
    return (
      (row.finish_reason == null || row.finish_reason === "stop") &&
      typeof message.content === "string" &&
      !message.refusal &&
      !message.audio
    );
  });
}

export type CapturedOrchestrationResponse = {
  retryableText: boolean;
  body: OrchestrationBody;
  toolNames: string[];
  reviewable: unknown;
  replay: () => Response;
};

/** Read bounded bytes once, and replay the already translated protocol byte-for-byte. */
export async function captureOrchestrationResponse(
  response: Response,
  args: {
    limit: number;
    signal: AbortSignal;
    format: string;
    model: string;
    review: boolean;
    includeEvidence?: boolean;
  }
): Promise<CapturedOrchestrationResponse> {
  const { limit, signal, format, model, review, includeEvidence } = args;
  if (!response.body) {
    throw new OrchestrationOutputError(
      "orchestration_empty_response",
      "The upstream returned no response body"
    );
  }
  const bytes = await readBounded(response.body, limit, signal);
  const contentType = response.headers.get("content-type") ?? "";
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  const streamed =
    contentType.includes("text/event-stream") || contentType.includes("application/x-ndjson");
  const stream = streamed ? decodeStream(text, contentType, format, model) : undefined;
  const body = stream?.body ?? asRecord(readDecisionJson(text));
  assertSuccessfulBody(body, format, stream?.frames, review);
  const toolNames = stream ? streamToolNames(body, stream.frames, format) : readToolNames(body);
  return {
    body,
    toolNames,
    retryableText: !stream && !toolNames.length && plainAnswer(body, format),
    reviewable:
      review || includeEvidence ? collectVisibleEvidence(body, stream?.frames, review) : undefined,
    replay: () => new Response(bytes, { status: response.status, headers: response.headers }),
  };
}
