import { z } from "zod";
import { FORMATS } from "../../translator/formats.ts";
import { parseSSEDataLines, parseSSEDataPayload } from "../../utils/streamHelpers.ts";
import { buildStreamSummaryFromEvents } from "../../utils/streamPayloadCollector.ts";
import { extractPanelText } from "../fusion.ts";
import { asArray, asRecord, type OrchestrationBody } from "./bodies.ts";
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
  const name = row.name ?? asRecord(row.function).name;
  return typeof name === "string" ? name : "";
}

function readToolNames(body: OrchestrationBody): string[] {
  return [
    ...asArray(body.choices).flatMap((choice) =>
      asArray(asRecord(asRecord(choice).message).tool_calls).map(nameFromTool)
    ),
    ...asArray(body.content)
      .filter((part) => asRecord(part).type === "tool_use")
      .map(nameFromTool),
    ...asArray(body.output)
      .filter((part) => RESPONSES_CLIENT_TOOL_TYPES.has(String(asRecord(part).type)))
      .map(nameFromTool),
    ...readGeminiToolNames(body),
  ];
}

const hiddenBlockTypes = new Set(["thinking", "redacted_thinking", "reasoning"]);
const hiddenDeltaTypes = new Set(["thinking_delta", "signature_delta"]);

function visibleBlock(value: unknown): boolean {
  return !hiddenBlockTypes.has(String(asRecord(value).type));
}

function visibleMessage(value: unknown): OrchestrationBody {
  const output = { ...asRecord(value) };
  for (const key of ["reasoning", "reasoning_content", "reasoning_details"]) delete output[key];
  return output;
}

function visibleGeminiPart(value: unknown): OrchestrationBody {
  const part = { ...asRecord(value) };
  delete part.thoughtSignature;
  delete part.thought_signature;
  return part;
}

function visibleCandidate(value: unknown): OrchestrationBody | null {
  const frame = asRecord(value);
  if (
    String(frame.type ?? "").startsWith("response.reasoning") ||
    !visibleBlock(frame.item) ||
    !visibleBlock(frame.content_block) ||
    hiddenDeltaTypes.has(String(asRecord(frame.delta).type))
  )
    return null;
  const output = { ...frame };
  if (Array.isArray(frame.output)) output.output = frame.output.filter(visibleBlock);
  if (Array.isArray(frame.content)) output.content = frame.content.filter(visibleBlock);
  if (Array.isArray(frame.choices)) {
    output.choices = frame.choices.map((choice) => {
      const row = asRecord(choice);
      const next = { ...row };
      if (row.message) next.message = visibleMessage(row.message);
      if (row.delta) next.delta = visibleMessage(row.delta);
      return next;
    });
  }
  if (Array.isArray(frame.candidates)) {
    output.candidates = frame.candidates.map((candidate) => {
      const row = asRecord(candidate);
      const content = asRecord(row.content);
      if (!Array.isArray(content.parts)) return row;
      const parts = content.parts.filter((part) => asRecord(part).thought !== true);
      return { ...row, content: { ...content, parts: parts.map(visibleGeminiPart) } };
    });
  }
  if (frame.response && typeof frame.response === "object") {
    const response = asRecord(frame.response);
    if (Array.isArray(response.output) || Array.isArray(response.candidates))
      output.response = visibleCandidate(response);
  }
  return output;
}

function assertSuccessfulBody(body: OrchestrationBody): void {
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
}

function collectReviewContent(
  body: OrchestrationBody,
  frames: OrchestrationBody[] | undefined
): unknown {
  const reviewable = frames ? frames.map(visibleCandidate).filter(Boolean) : visibleCandidate(body);
  if (!reviewable || (Array.isArray(reviewable) && reviewable.length === 0)) {
    throw new OrchestrationOutputError(
      "orchestration_invalid_response",
      "The upstream response contains no reviewable content"
    );
  }
  return reviewable;
}

function streamToolNames(
  body: OrchestrationBody,
  frames: OrchestrationBody[],
  format: string
): string[] {
  if (format === FORMATS.GEMINI || format === FORMATS.ANTIGRAVITY)
    return frames.flatMap(readGeminiToolNames);
  const names = readToolNames(body);
  if (names.length > 0 || format !== FORMATS.OPENAI_RESPONSES) return names;
  // Some compatible servers finalize without repeating earlier output items.
  return frames
    .map((frame) => asRecord(frame.item))
    .filter((item) => RESPONSES_CLIENT_TOOL_TYPES.has(String(item.type)))
    .map(nameFromTool);
}

export type CapturedOrchestrationResponse = {
  body: OrchestrationBody;
  toolNames: string[];
  reviewable: unknown;
  replay: () => Response;
};

/** Read bounded bytes once, and replay the already translated protocol byte-for-byte. */
export async function captureOrchestrationResponse(
  response: Response,
  args: { limit: number; signal: AbortSignal; format: string; model: string; review: boolean }
): Promise<CapturedOrchestrationResponse> {
  const { limit, signal, format, model, review } = args;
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
  assertSuccessfulBody(body);
  if (review && !isCompletedReviewCandidate(body, format, stream?.frames)) {
    throw new OrchestrationOutputError(
      "orchestration_invalid_response",
      "The upstream returned an invalid or incomplete review candidate"
    );
  }
  return {
    body,
    toolNames: stream ? streamToolNames(body, stream.frames, format) : readToolNames(body),
    reviewable: review ? collectReviewContent(body, stream?.frames) : undefined,
    replay: () => new Response(bytes, { status: response.status, headers: response.headers }),
  };
}
