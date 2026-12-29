import {
  AudioAdapterError,
  audioAdapter,
  bareLanguage,
  callProvider,
  refuseSubtitles,
  shownFailure,
  textField,
  transcriptResponse,
  type TranscriptionRequest,
} from "../utils/audioAdapter.ts";
import { buildMultipartBody } from "../utils/audioMultipart.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";
import { sanitizeErrorMessage } from "../utils/errorSanitization.ts";
import { log } from "../utils/logger.ts";

const LANGUAGES = "en, fr, de, id, it, ja, ko, zh, pt, ru, es, zht, tr, vi".split(", ");
const POLL_INTERVAL_MS = 2_000;
const POLL_TIMEOUT_MS = 10_000;
const MAX_WAIT_MS = 120_000;

const CREATED = 10000;
const READY = 11000;
const WAITING = 11001;
// Codes the caller can act on. Any other one is a failure of the service.
const STATUS_BY_CODE = new Map([
  [1000, 401], // invalid key
  [1001, 400], // invalid parameters
  [11402, 400], // audio format
  [11403, 400], // audio size
  [11404, 400], // audio duration
  [11405, 400], // audio information
  [11406, 400], // transcoding
]);

interface SpeechflowReply {
  code: number;
  msg?: string;
  taskId?: string;
  result?: string;
}

/** Auth headers for a key stored as `keyId:keySecret`. */
export function speechflowHeaders(token: string): Record<string, string> {
  const [, keyId, keySecret] = /^([^:]+):(.+)$/.exec(token) ?? [];
  if (!keyId) throw new AudioAdapterError(401, "The SpeechFlow key must be keyId:keySecret");
  return { keyId, keySecret };
}

function languageField(value: unknown): string {
  const isTraditionalChinese = /^zh-(?:hant|tw|hk)/i.test(textField(value) ?? "");
  const language = isTraditionalChinese ? "zht" : (bareLanguage(value) ?? "en");
  if (!LANGUAGES.includes(language)) {
    throw new AudioAdapterError(400, `speechflow language must be one of: ${LANGUAGES.join(", ")}`);
  }
  return language;
}

function speechflowError({ code, msg }: SpeechflowReply, mayBeBilled = true): AudioAdapterError {
  return new AudioAdapterError(
    STATUS_BY_CODE.get(code) ?? 502,
    `SpeechFlow error ${code}: ${msg || "transcription failed"}`,
    mayBeBilled
  );
}

/** Asks about a task once. Undefined when no answer came, which does not mean that it failed. */
async function askAboutTask(
  request: TranscriptionRequest,
  url: string,
  headers: Record<string, string>
): Promise<SpeechflowReply | undefined> {
  try {
    const res = await callProvider(request, {
      url,
      method: "GET",
      headers,
      timeoutMs: POLL_TIMEOUT_MS,
    });
    return res.ok ? await res.json() : undefined;
  } catch (error) {
    if (request.signal?.aborted) throw error;
    return undefined;
  }
}

/** Asks for the plain text of a task until it is ready. */
async function waitForText(
  request: TranscriptionRequest,
  headers: Record<string, string>,
  taskId: string
): Promise<Response> {
  // resultType 4 is plain text.
  const query = new URLSearchParams({ taskId, resultType: "4" });
  const url = `${new URL("query", request.providerConfig.baseUrl)}?${query}`;
  const start = Date.now();
  while (Date.now() - start < MAX_WAIT_MS) {
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
    const reply = await askAboutTask(request, url, headers);
    if (!reply) continue;
    if (reply.code === READY) return transcriptResponse(reply.result);
    if (reply.code !== WAITING) throw speechflowError(reply);
  }
  throw new AudioAdapterError(504, "speechflow transcription timed out after 120s");
}

/** SpeechFlow transcription: create a task, then wait for its text. */
export const handleSpeechflowTranscription = audioAdapter(async (request: TranscriptionRequest) => {
  const { providerConfig, token, file, formData } = request;
  refuseSubtitles(request);
  const headers = speechflowHeaders(token);
  const lang = languageField(formData.get("language"));

  const { body, contentType } = await buildMultipartBody(file, { lang });
  const created = await callProvider(request, {
    url: `${providerConfig.baseUrl}?${new URLSearchParams({ lang })}`,
    headers: { ...headers, "Content-Type": contentType },
    body,
  });
  if (!created.ok) return upstreamErrorResponse(created, await created.text());
  const task: SpeechflowReply = await created.json();
  if (task.code !== CREATED) throw speechflowError(task, false);

  const taskId = sanitizeErrorMessage(task.taskId).slice(0, 100);
  log.info("AUDIO", `speechflow created task ${taskId}`);
  try {
    return await waitForText(request, headers, task.taskId);
  } catch (error) {
    // The task is already billed, so the failure says which one it is.
    const { status, message } = shownFailure(request, error);
    throw new AudioAdapterError(status, `${sanitizeErrorMessage(message)} [task ${taskId}]`);
  }
});
