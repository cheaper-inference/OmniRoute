import { buildAuthHeaders } from "../config/registryUtils.ts";
import {
  AudioAdapterError,
  audioAdapter,
  bareLanguage,
  callProvider,
  postJson,
  relaySpeech,
  shownFailure,
  speechFormat,
  speechSpeed,
  speechVoice,
  textField,
  wholeSpeech,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";
import { sanitizeErrorMessage } from "../utils/error.ts";
import { logger } from "../utils/logger.ts";
import { waitForRetry } from "../utils/sleep.ts";

const POLL_INTERVAL_MS = 1_500;
const POLL_TIMEOUT_MS = 10_000;
const MAX_WAIT_MS = 300_000;

const log = logger("TTS_AI");

/** The provider's own reason for a refusal, when it is safe to show. */
async function refusal(status: number, body: string): Promise<AudioAdapterError> {
  const safe = upstreamErrorResponse(new Response(null, { status }), body);
  const { error } = (await safe.json()) as { error: { message: string } };
  return new AudioAdapterError(status, error.message);
}

/** The finished file. TTS.ai keeps it on its own hosts, so no other address is opened. */
function fileUrl(value: unknown): string {
  const url = URL.parse(String(value));
  if (url?.protocol !== "https:" || !/(?:^|\.)tts\.ai$/.test(url.hostname)) {
    throw new AudioAdapterError(502, "tts-ai returned no tts.ai file");
  }
  return url.href;
}

/** Asks about a job once. Undefined when no answer came, which does not mean that it failed. */
async function askAboutJob(
  request: SpeechRequest,
  url: string
): Promise<{ status?: string; result_url?: string } | undefined> {
  const headers = buildAuthHeaders(request.providerConfig, request.token);
  try {
    const res = await callProvider(request, {
      url,
      method: "GET",
      headers,
      timeoutMs: POLL_TIMEOUT_MS,
    });
    const body = await res.text();
    if (res.status === 429 || res.status >= 500) return undefined;
    if (!res.ok) throw await refusal(res.status, body);
    const job = JSON.parse(body);
    if (job.status === "failed") throw await refusal(502, body);
    return job;
  } catch (error) {
    if (error instanceof AudioAdapterError || request.signal?.aborted) throw error;
    return undefined;
  }
}

/** Asks for the job until its file is ready. The wait ends with the time limit. */
async function waitForFile(request: SpeechRequest, uuid: string): Promise<string> {
  const query = new URLSearchParams({ uuid });
  const url = new URL(`/v1/speech/results/?${query}`, request.providerConfig.baseUrl).href;
  for (;;) {
    await waitForRetry(POLL_INTERVAL_MS, request.signal);
    const job = await askAboutJob(request, url);
    if (job?.status === "completed") return fileUrl(job.result_url);
  }
}

/** A failure with its job number. A job is already billed, whatever failed after it. */
function failure(request: SpeechRequest, error: unknown, task: string): AudioAdapterError {
  const timedOut = error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name);
  const { status, message, mayBeBilled } = timedOut
    ? new AudioAdapterError(504, "tts-ai request timed out")
    : shownFailure(request, error);
  return new AudioAdapterError(status, message + task, mayBeBilled || task !== "");
}

/** TTS.ai speech (https://tts.ai/api/): create a job, wait for it, then download the file. */
export const handleTtsAiSpeech = audioAdapter(async (caller: SpeechRequest) => {
  const { modelId, body } = caller;
  const format = speechFormat(caller);
  // The default voice belongs to Kokoro. Every other model has voices of its own.
  const voice = modelId === "kokoro" ? speechVoice(caller) : textField(body.voice);
  if (!voice) {
    throw new AudioAdapterError(
      400,
      `tts-ai has no default voice for ${modelId}: send one as "voice"`
    );
  }

  // One time limit for the job, the waits and the download.
  const timeLimit = AbortSignal.timeout(MAX_WAIT_MS);
  const signal = caller.signal ? AbortSignal.any([caller.signal, timeLimit]) : timeLimit;
  const request = { ...caller, signal };
  let task = "";
  try {
    const created = await postJson(request, {
      text: body.input,
      model: modelId,
      voice,
      format,
      speed: speechSpeed(request, 0.5, 2),
      language: bareLanguage(body.language),
      instructions: textField(body.instructions),
    });
    const answer = await created.text();
    if (!created.ok) throw await refusal(created.status, answer);
    const { uuid } = JSON.parse(answer);
    if (!textField(uuid)) throw new AudioAdapterError(502, "tts-ai returned no job number");
    const id = sanitizeErrorMessage(uuid).slice(0, 100);
    task = ` [task ${id}]`;
    log.info(`created task ${id}`);

    const file = await callProvider(request, {
      url: await waitForFile(request, uuid),
      method: "GET",
    });
    if (!file.ok) throw new AudioAdapterError(502, `tts-ai file returned HTTP ${file.status}`);
    const speech = await relaySpeech(request, file, format);
    return wholeSpeech(request, new Uint8Array(await speech.arrayBuffer()), format);
  } catch (error) {
    throw failure(request, error, task);
  }
});
