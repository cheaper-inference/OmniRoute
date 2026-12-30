import { z } from "zod";
import { CORS_HEADERS } from "../utils/cors.ts";
import { audioErrorResponse, upstreamErrorResponse } from "../utils/audioResponse.ts";
import { Buffer } from "node:buffer";
import { buildMultipartBody, getUploadedFileName } from "../utils/audioMultipart.ts";
export { buildMultipartBody } from "../utils/audioMultipart.ts";
/**
 * Audio Transcription Handler
 *
 * Handles POST /v1/audio/transcriptions (Whisper API format).
 * Proxies multipart/form-data to upstream providers.
 *
 * Supported provider formats:
 * - OpenAI/Groq/Qwen3: standard multipart form-data proxy
 * - Deepgram: raw binary audio POST with model via query param
 * - AssemblyAI: async workflow (upload → submit → poll)
 * - Gladia: async workflow (upload → submit pre-recorded job → poll result_url)
 * - Nvidia NIM: multipart POST, transform response to { text }
 * - HuggingFace Inference: POST raw binary to /models/{model_id}
 */

import {
  AUDIO_TRANSCRIPTION_PROVIDERS,
  getTranscriptionProvider,
  parseTranscriptionModel,
  type AudioProvider,
} from "../config/audioRegistry.ts";
import { buildAuthHeaders } from "../config/registryUtils.ts";
import { SafeOutboundFetchError, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { isSameOrigin } from "../utils/sameOrigin.ts";
import { kieExecutor } from "../executors/kie.ts";
import { vertexTranscribe } from "../executors/vertexMedia.ts";
import {
  GEMINI_LIVE_MAX_INPUT_BYTES,
  geminiLiveTranscribe,
} from "../executors/geminiLiveTranscribe.ts";
import {
  handleGeminiTranscription,
  isGeminiTranscribeModel,
} from "../executors/geminiTranscribe.ts";
import { errorResponse } from "../utils/error.ts";
import {
  ASSIGNED_PROXY_UNAVAILABLE,
  runWithAssignedConnectionProxy,
} from "../utils/assignedConnectionProxy.ts";
import { hasUnsafeModelIdSyntax } from "../utils/modelIdSafety.ts";
import { isJsonObject } from "../utils/kieTask.ts";
import { handleOpenRouterTranscription } from "./openrouterTranscription.ts";
import { handleMiniMaxTranscription } from "./minimaxTranscription.ts";
import {
  buildCloudflareTranscriptionUrl,
  cloudflareNova3ToVerboseJson,
  readCloudflareEnvelopeError,
  readCloudflareTranscript,
  resolveCloudflareAccountId,
} from "./cloudflareWorkersAiTranscription.ts";
import { handleGrokTranscription } from "./grokMedia.ts";
import { handleCodexTranscription, type RunCodexTranscription } from "./codexTranscription.ts";
import { handleSyntxTranscription } from "./syntxAudio.ts";
import { TRANSCRIPTION_FORMAT_ADAPTERS } from "./audioProviderAdapters.ts";
import {
  hasTranscriptionInput,
  resolveTranscriptionFileOrResponse,
  type RemoteMediaFetcher,
} from "../utils/transcriptionRemoteAudio.ts";

type TranscriptionCredentials = {
  apiKey?: string;
  accessToken?: string;
  connectionId?: string;
  refreshToken?: string;
  expiresAt?: string | null;
  /** Account-scoped providers (Cloudflare Workers AI) read their account id here. */
  accountId?: string;
  providerSpecificData?: Record<string, unknown> | null;
};

/**
 * Return a CORS error response from an upstream fetch failure.
 *
 * #15159: re-exported from `open-sse/utils/audioResponse.ts` instead of being defined
 * here a second time. Two identical helpers is how the raw upstream passthrough
 * survived in BOTH files unnoticed while ~35 call sites depended on it; the single
 * definition is what makes the next fix a one-place change.
 *
 * Re-exported rather than re-pointed at the importers so
 * `open-sse/handlers/openrouterTranscription.ts`, which imports this path, keeps
 * working unchanged.
 *
 * Imported AND re-exported: a bare `export … from` does not create a local binding, and
 * the transcription providers below call `upstreamErrorResponse` by name.
 */
export { upstreamErrorResponse };

/**
 * Validate a path segment to prevent path traversal / SSRF.
 */
function isValidPathSegment(segment: string): boolean {
  return !segment.includes("..") && !segment.includes("//");
}

/**
 * Infer a suitable Content-Type for Deepgram from the browser-provided MIME
 * type and the original filename.  Deepgram accepts `audio/*` and many raw
 * formats, but `video/*` causes it to silently fail with "no speech detected".
 *
 * Strategy:
 * 1. If the browser says `audio/*`, keep it as-is.
 * 2. If it's `video/*` (e.g. `.mp4`), remap to the audio equivalent so
 *    Deepgram extracts the audio track.  `.mp4` → `audio/mp4`, etc.
 * 3. Fall back to `application/octet-stream` which tells Deepgram to
 *    auto-detect from the raw bytes (most reliable for unknown formats).
 */
function resolveAudioContentType(file: Blob & { name?: unknown }): string {
  const browserType = (file.type || "").toLowerCase();
  const fileName = typeof file.name === "string" ? file.name.toLowerCase() : "";

  // 1) Browser already says it's audio — trust it
  if (browserType.startsWith("audio/")) return browserType;

  // 2) Derive from file extension (covers video/* and empty MIME)
  const ext = fileName.includes(".") ? fileName.split(".").pop() : "";
  const EXT_TO_MIME: Record<string, string> = {
    mp3: "audio/mpeg",
    mp4: "audio/mp4",
    m4a: "audio/mp4",
    wav: "audio/wav",
    ogg: "audio/ogg",
    flac: "audio/flac",
    webm: "audio/webm",
    aac: "audio/aac",
    wma: "audio/x-ms-wma",
    opus: "audio/opus",
  };
  if (ext && EXT_TO_MIME[ext]) return EXT_TO_MIME[ext];

  // 3) Fallback — let Deepgram auto-detect from raw bytes
  return "application/octet-stream";
}

function readFormString(formData: FormData | undefined, key: string): string {
  const value = formData?.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readFormList(formData: FormData, key: string): string[] {
  return [...formData.getAll(`${key}[]`), ...formData.getAll(key)]
    .map((value) => (typeof value === "string" ? value.trim() : ""))
    .filter(Boolean);
}

/** gpt-transcribe replaced `language` with a list and asks clients never to send both. */
function readGptTranscribeHints(formData: FormData): Record<string, string[]> {
  const languages = readFormList(formData, "languages");
  const language = readFormString(formData, "language");
  return {
    "languages[]": languages.length === 0 && language ? [language] : languages,
    "keywords[]": readFormList(formData, "keywords"),
  };
}

const timestampGranularitySchema = z.enum(["word", "segment"]);

function readOpenAiTimestampGranularities(formData: FormData): string[] {
  if (formData.get("response_format") !== "verbose_json") return [];

  const values = [
    ...formData.getAll("timestamp_granularities[]"),
    ...formData.getAll("timestamp_granularities"),
  ];
  const granularities = new Set<string>();
  for (const value of values) {
    if (typeof value !== "string") continue;
    for (const part of value.split(",")) {
      const parsed = timestampGranularitySchema.safeParse(part.trim().toLowerCase());
      if (parsed.success) granularities.add(parsed.data);
    }
  }
  return [...granularities];
}

/**
 * Opt-in speaker diarization, shared by the Deepgram and Soniox handlers. Callers
 * reach for whichever spelling their previous provider used: Soniox's
 * `enable_speaker_diarization`, the generic `diarization`, `speaker_labels`, and
 * Deepgram's `diarize`. Only truthy values count.
 */
function readDiarizationFlag(formData?: FormData): boolean {
  return ["enable_speaker_diarization", "diarization", "speaker_labels", "diarize"].some((key) =>
    /^(1|true|yes|on)$/i.test(readFormString(formData, key))
  );
}

type DeepgramOptions = {
  diarize: boolean;
  diarizeModel: string;
  verbose: boolean;
};

/**
 * Client-settable Deepgram options, read off the multipart form.
 *
 * Diarization is opt-in under the same spellings Soniox accepts, plus Deepgram's
 * own `diarize_model` (`latest`, `v2`, `v1`), which both enables diarization and
 * pins the diarizer version. Like Soniox, diarization implies the verbose body.
 */
function readDeepgramOptions(formData?: FormData): DeepgramOptions {
  const diarizeModel = readFormString(formData, "diarize_model");
  const diarize = Boolean(diarizeModel) || readDiarizationFlag(formData);
  const responseFormat = readFormString(formData, "response_format").toLowerCase();
  return { diarize, diarizeModel, verbose: diarize || responseFormat === "verbose_json" };
}

const finiteOr = (value: unknown, fallback: number): number =>
  typeof value === "number" && Number.isFinite(value) ? value : fallback;

/**
 * Build the OpenAI `verbose_json` envelope from a Deepgram response, with one
 * segment per `results.utterances` entry. Provider frames are untrusted: null
 * entries are skipped and non-numeric fields fall back to 0, so the shape is
 * the same for every response.
 */
function deepgramToVerboseJson(data: unknown, text: string) {
  const root = isJsonObject(data) ? data : {};
  const results = isJsonObject(root.results) ? root.results : {};
  const metadata = isJsonObject(root.metadata) ? root.metadata : {};
  const rawUtterances = Array.isArray(results.utterances) ? results.utterances : [];
  const segments = rawUtterances.filter(isJsonObject).map((utterance, index) => ({
    id: index,
    start: finiteOr(utterance.start, 0),
    end: finiteOr(utterance.end, 0),
    text: typeof utterance.transcript === "string" ? utterance.transcript : "",
    speaker: finiteOr(utterance.speaker, 0),
  }));

  // Duration is the last utterance's end; fall back to the response metadata.
  const lastEnd = segments.length ? segments[segments.length - 1].end : 0;
  const duration = lastEnd > 0 ? lastEnd : finiteOr(metadata.duration, 0);
  const channels = Array.isArray(results.channels) ? results.channels : [];
  const firstChannel = isJsonObject(channels[0]) ? channels[0] : {};
  const language =
    typeof firstChannel.detected_language === "string" ? firstChannel.detected_language : "";

  return {
    task: "transcribe",
    ...(language ? { language } : {}),
    duration,
    text,
    segments,
  };
}

/**
 * Handle Deepgram transcription (raw binary audio, model via query param)
 */
async function handleDeepgramTranscription(
  providerConfig,
  file,
  modelId,
  token,
  formData?: FormData
) {
  const url = new URL(providerConfig.baseUrl);
  url.searchParams.set("model", modelId);
  url.searchParams.set("smart_format", "true");
  url.searchParams.set("punctuate", "true");

  // Language: if caller specified one, use it; otherwise let Deepgram auto-detect
  const langParam = formData?.get("language");
  if (typeof langParam === "string" && langParam.trim()) {
    url.searchParams.set("language", langParam.trim());
  } else {
    url.searchParams.set("detect_language", "true");
  }

  const options = readDeepgramOptions(formData);
  // Deepgram rejects a request that sets both `diarize` and `diarize_model`, so an
  // explicit model wins and the boolean is only sent on its own.
  if (options.diarizeModel) {
    url.searchParams.set("diarize_model", options.diarizeModel);
  } else if (options.diarize) {
    url.searchParams.set("diarize", "true");
  }
  if (options.diarize) url.searchParams.set("utterances", "true");

  const arrayBuffer = await file.arrayBuffer();

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: {
      ...buildAuthHeaders(providerConfig, token),
      "Content-Type": resolveAudioContentType(file),
    },
    body: arrayBuffer,
  });

  if (!res.ok) {
    return upstreamErrorResponse(res, await res.text());
  }

  const data = await res.json();
  // Transform Deepgram response to OpenAI Whisper format
  const text = data.results?.channels?.[0]?.alternatives?.[0]?.transcript ?? null;

  // null means the audio had no recognizable speech (music, silence, etc.)
  // Return it explicitly so the client can distinguish from a credentials error
  const noSpeechDetected = text === null || text === "";
  if (options.verbose) {
    return Response.json(
      { ...deepgramToVerboseJson(data, text ?? ""), noSpeechDetected },
      { headers: { ...CORS_HEADERS } }
    );
  }
  return Response.json({ text: text ?? "", noSpeechDetected }, { headers: { ...CORS_HEADERS } });
}

/**
 * Handle Cloudflare Workers AI transcription (`@cf/deepgram/nova-3`): raw binary audio
 * POSTed to the connection's account, Deepgram options as query params. The response
 * mapping lives in cloudflareWorkersAiTranscription.ts.
 */
async function handleCloudflareWorkersAiTranscription(
  providerConfig: AudioProvider,
  file: Blob & { name?: unknown },
  modelId: string,
  token: string,
  formData: FormData,
  credentials?: TranscriptionCredentials | null
) {
  const accountId = resolveCloudflareAccountId(credentials);
  if (!accountId) {
    return audioErrorResponse(
      400,
      "Cloudflare Workers AI transcription requires an Account ID on the connection"
    );
  }

  const url = buildCloudflareTranscriptionUrl(providerConfig.baseUrl, accountId, modelId);
  url.searchParams.set("punctuate", "true");
  const diarize = readDiarizationFlag(formData);
  if (diarize) url.searchParams.set("diarize", "true");
  const language = readFormString(formData, "language");
  if (language) url.searchParams.set("language", language);

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: {
      ...buildAuthHeaders(providerConfig, token),
      "Content-Type": resolveAudioContentType(file),
    },
    body: await file.arrayBuffer(),
  });
  if (!res.ok) {
    return upstreamErrorResponse(res, await res.text());
  }

  const data: unknown = await res.json();
  const envelopeError = readCloudflareEnvelopeError(data);
  if (envelopeError) {
    const code = envelopeError.code === null ? "" : ` (code ${envelopeError.code})`;
    return audioErrorResponse(502, `Cloudflare Workers AI transcription failed${code}`);
  }

  const verbose =
    diarize || readFormString(formData, "response_format").toLowerCase() === "verbose_json";
  const body = verbose
    ? cloudflareNova3ToVerboseJson(data, language)
    : { text: readCloudflareTranscript(data) };
  return Response.json(body, { headers: { ...CORS_HEADERS } });
}

/**
 * Handle AssemblyAI transcription (async: upload file → submit → poll)
 */
async function handleAssemblyAITranscription(providerConfig, file, modelId, token, formData) {
  const authHeaders = buildAuthHeaders(providerConfig, token);

  // Step 1: Upload the audio file
  const arrayBuffer = await file.arrayBuffer();
  const uploadRes = await fetch("https://api.assemblyai.com/v2/upload", {
    method: "POST",
    headers: {
      ...authHeaders,
      "Content-Type": "application/octet-stream",
    },
    body: arrayBuffer,
  });

  if (!uploadRes.ok) {
    return upstreamErrorResponse(uploadRes, await uploadRes.text());
  }

  const { upload_url } = await uploadRes.json();

  // Step 2: Submit transcription request. An explicit OpenAI-style `language`
  // field maps to AssemblyAI's `language_code`; otherwise let AssemblyAI detect it.
  const submitPayload: Record<string, unknown> = {
    audio_url: upload_url,
    speech_models: [modelId],
  };
  const language = formData?.get("language");
  if (typeof language === "string" && language.trim()) {
    submitPayload.language_code = language.trim();
  } else {
    submitPayload.language_detection = true;
  }

  const submitRes = await fetch(providerConfig.baseUrl, {
    method: "POST",
    headers: {
      ...authHeaders,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(submitPayload),
  });

  if (!submitRes.ok) {
    return upstreamErrorResponse(submitRes, await submitRes.text());
  }

  const { id: transcriptId } = await submitRes.json();

  // Step 3: Poll for completion (max 120s)
  const pollUrl = `${providerConfig.baseUrl}/${transcriptId}`;
  const maxWait = 120_000;
  const start = Date.now();

  while (Date.now() - start < maxWait) {
    await new Promise((r) => setTimeout(r, 2000));

    const pollRes = await fetch(pollUrl, { headers: authHeaders });
    if (!pollRes.ok) continue;

    const result = await pollRes.json();

    if (result.status === "completed") {
      return Response.json({ text: result.text || "" }, { headers: { ...CORS_HEADERS } });
    }

    if (result.status === "error") {
      return errorResponse(500, result.error || "AssemblyAI transcription failed");
    }
  }

  return errorResponse(504, "AssemblyAI transcription timed out after 120s");
}

/**
 * Handle Gladia transcription (async: upload file → submit pre-recorded job → poll result_url)
 */
async function handleGladiaTranscription(providerConfig, file, modelId, token) {
  const authHeaders = buildAuthHeaders(providerConfig, token);

  // Step 1: Upload the audio file (multipart/form-data). Gladia reads the file from the
  // "audio" field; any other name is a 400 "Missing audio file".
  const { body: uploadBody, contentType: uploadCT } = await buildMultipartBody(file, {}, "audio");
  const uploadRes = await fetch("https://api.gladia.io/v2/upload", {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": uploadCT },
    body: uploadBody,
  });

  if (!uploadRes.ok) {
    return upstreamErrorResponse(uploadRes, await uploadRes.text());
  }

  const { audio_url } = await uploadRes.json();

  // Step 2: Submit the pre-recorded transcription job
  const submitRes = await fetch(providerConfig.baseUrl, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify({ audio_url, model: modelId }),
  });

  if (!submitRes.ok) {
    return upstreamErrorResponse(submitRes, await submitRes.text());
  }

  const { result_url: resultUrl } = await submitRes.json();
  if (!resultUrl) {
    return errorResponse(502, "Gladia did not return a result_url");
  }
  // The poll sends x-gladia-key, so only poll Gladia's own API origin. fetch() drops
  // Authorization on a cross-origin redirect but keeps custom headers, so redirects are
  // refused rather than followed.
  if (!isSameOrigin(resultUrl, providerConfig.baseUrl)) {
    return errorResponse(502, "Gladia returned a result_url outside its API origin");
  }

  // Step 3: Poll for completion (max 120s)
  const maxWait = 120_000;
  const start = Date.now();

  while (Date.now() - start < maxWait) {
    await new Promise((r) => setTimeout(r, 2000));
    const polled = await pollGladiaResultOnce(resultUrl, authHeaders);
    if (polled instanceof Response) return polled;
    if (!polled) continue;

    if (polled.status === "done") {
      const text = polled.result?.transcription?.full_transcript || "";
      return Response.json({ text }, { headers: { ...CORS_HEADERS } });
    }

    if (polled.status === "error") {
      return errorResponse(500, polled.error_code || polled.error || "Gladia transcription failed");
    }
  }

  return errorResponse(504, "Gladia transcription timed out after 120s");
}

/**
 * One Gladia result_url poll. Returns the JSON body on a successful HTTP response,
 * an error Response when the URL redirects or resolves to a blocked address, or null
 * when the attempt should be retried.
 */
type GladiaPollBody = {
  status?: string;
  error_code?: string;
  error?: string;
  result?: { transcription?: { full_transcript?: string } };
};

async function pollGladiaResultOnce(
  resultUrl: string,
  authHeaders: Record<string, string>
): Promise<GladiaPollBody | Response | null> {
  let pollRes: Response;
  try {
    pollRes = await safeOutboundFetch(resultUrl, {
      headers: authHeaders,
      guard: "public-only",
      pinDns: true,
      timeoutMs: 15_000,
    });
  } catch (err) {
    const code = err instanceof SafeOutboundFetchError ? err.code : "";
    if (code === "REDIRECT_BLOCKED") {
      return errorResponse(502, "Gladia result_url answered with a redirect");
    }
    if (code === "URL_GUARD_BLOCKED") {
      return errorResponse(502, "Gladia result_url resolves to a blocked address");
    }
    return null;
  }
  if (!pollRes.ok) {
    await pollRes.body?.cancel().catch(() => {});
    return null;
  }
  return (await pollRes.json()) as GladiaPollBody;
}

type SonioxToken = {
  text?: string;
  start_ms?: number;
  end_ms?: number;
  speaker?: string | number | null;
  language?: string | null;
};

type SonioxOptions = {
  diarize: boolean;
  context: string;
  language: string;
  verbose: boolean;
  wantWords: boolean;
};

/**
 * Client-settable Soniox job options, read off the multipart form.
 *
 * Diarization is accepted under the spellings shared with Deepgram (see
 * `readDiarizationFlag`). Anything absent stays absent from the job body so a
 * caller who sends nothing produces byte-identical requests to before.
 */
function readSonioxOptions(formData?: FormData): SonioxOptions {
  const str = (key: string): string => readFormString(formData, key);

  const granularities = (formData?.getAll?.("timestamp_granularities[]") ?? []).map((value) =>
    String(value).toLowerCase()
  );
  const diarize = readDiarizationFlag(formData);
  const responseFormat = str("response_format").toLowerCase();

  return {
    diarize,
    context: str("context"),
    language: str("language"),
    // Diarization implies the richer body: a caller who asked who-spoke-when and
    // got `{text}` back has no way to tell the flag was honoured.
    verbose: diarize || responseFormat === "verbose_json",
    wantWords: granularities.includes("word"),
  };
}

/**
 * Collapse a token stream into contiguous single-speaker runs. Soniox labels
 * every token, so a turn boundary is simply the point where the label changes.
 */
function groupSonioxTokensBySpeaker(tokens: SonioxToken[]) {
  const segments: { speaker: string | null; startMs: number; endMs: number; text: string }[] = [];

  for (const token of tokens) {
    const speaker = token.speaker == null ? null : String(token.speaker);
    const previous = segments[segments.length - 1];
    if (!previous || previous.speaker !== speaker) {
      segments.push({
        speaker,
        startMs: token.start_ms ?? 0,
        endMs: token.end_ms ?? token.start_ms ?? 0,
        text: token.text ?? "",
      });
      continue;
    }
    previous.endMs = token.end_ms ?? previous.endMs;
    previous.text += token.text ?? "";
  }

  return segments;
}

/**
 * Handle Soniox transcription (async: upload file → create job → poll → get transcript)
 */
async function handleSonioxTranscription(
  providerConfig,
  file,
  modelId,
  token,
  formData?: FormData
) {
  const authHeaders = buildAuthHeaders(providerConfig, token);
  const options = readSonioxOptions(formData);

  const { body: uploadBody, contentType: uploadContentType } = await buildMultipartBody(file, {});
  const uploadRes = await fetch("https://api.soniox.com/v1/files", {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": uploadContentType },
    body: uploadBody,
  });
  if (!uploadRes.ok) {
    return upstreamErrorResponse(uploadRes, await uploadRes.text());
  }
  const fileId = (await uploadRes.json()).id;

  // Only keys the caller actually asked for are added, so a request with no
  // options produces exactly the body this handler has always sent.
  const jobBody: Record<string, unknown> = {
    model: modelId,
    file_id: fileId,
    enable_language_identification: true,
  };
  if (options.diarize) jobBody.enable_speaker_diarization = true;
  if (options.context) jobBody.context = options.context;
  if (options.language) jobBody.language_hints = [options.language];

  const createRes = await fetch(providerConfig.baseUrl, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify(jobBody),
  });
  if (!createRes.ok) {
    return upstreamErrorResponse(createRes, await createRes.text());
  }
  const { id: transcriptionId } = await createRes.json();

  const statusUrl = `${providerConfig.baseUrl}/${transcriptionId}`;
  const maxWait = 120_000;
  const start = Date.now();
  let completed = false;
  while (Date.now() - start < maxWait) {
    await new Promise((r) => setTimeout(r, 2000));
    const pollRes = await fetch(statusUrl, { headers: authHeaders });
    if (!pollRes.ok) {
      continue;
    }
    const result = await pollRes.json();
    if (result.status === "completed") {
      completed = true;
      break;
    }
    if (result.status === "error") {
      return errorResponse(
        500,
        result.error_message || result.error || "Soniox transcription failed"
      );
    }
  }
  if (!completed) {
    return errorResponse(504, "Soniox transcription timed out after 120s");
  }

  const transcriptRes = await fetch(`${statusUrl}/transcript`, { headers: authHeaders });
  if (!transcriptRes.ok) {
    return upstreamErrorResponse(transcriptRes, await transcriptRes.text());
  }
  const transcript = await transcriptRes.json();
  const tokens: SonioxToken[] = Array.isArray(transcript.tokens) ? transcript.tokens : [];
  const text =
    typeof transcript.text === "string" && transcript.text.length > 0
      ? transcript.text
      : tokens.map((t) => t.text ?? "").join("");

  // Default contract is unchanged: callers who asked for nothing still get
  // exactly `{ text }`, which is what every existing client parses.
  if (!options.verbose) {
    return Response.json({ text }, { headers: { ...CORS_HEADERS } });
  }

  const segments = groupSonioxTokensBySpeaker(tokens).map((segment, index) => ({
    id: index,
    start: segment.startMs / 1000,
    end: segment.endMs / 1000,
    text: segment.text.trim(),
    ...(segment.speaker !== null ? { speaker: segment.speaker } : {}),
  }));

  const language = tokens.find((t) => typeof t.language === "string" && t.language)?.language;
  const durationMs = tokens.length ? (tokens[tokens.length - 1].end_ms ?? 0) : 0;

  return Response.json(
    {
      task: "transcribe",
      ...(language ? { language } : {}),
      duration: durationMs / 1000,
      text,
      segments,
      ...(options.wantWords
        ? {
            words: tokens.map((t) => ({
              word: t.text ?? "",
              start: (t.start_ms ?? 0) / 1000,
              end: (t.end_ms ?? 0) / 1000,
              ...(t.speaker != null ? { speaker: String(t.speaker) } : {}),
            })),
          }
        : {}),
    },
    { headers: { ...CORS_HEADERS } }
  );
}

/**
 * Handle Nvidia NIM transcription
 * Multipart POST, transform response to { text }
 */
async function handleNvidiaTranscription(providerConfig, file, modelId, token) {
  const { body, contentType } = await buildMultipartBody(file, { model: modelId });

  const res = await fetch(providerConfig.baseUrl, {
    method: "POST",
    headers: { ...buildAuthHeaders(providerConfig, token), "Content-Type": contentType },
    body,
  });

  if (!res.ok) {
    return upstreamErrorResponse(res, await res.text());
  }

  const data = await res.json();
  // Normalize to { text } — Nvidia may return { text } directly or nested
  const text = data.text || data.transcript || "";

  return Response.json({ text }, { headers: { ...CORS_HEADERS } });
}

/**
 * Handle HuggingFace Inference transcription
 * POST raw binary audio to {baseUrl}/{model_id}, returns { text }
 */
async function handleHuggingFaceTranscription(providerConfig, file, modelId, token) {
  if (!isValidPathSegment(modelId)) {
    return errorResponse(400, "Invalid model ID");
  }
  const url = `${providerConfig.baseUrl}/${modelId}`;
  const arrayBuffer = await file.arrayBuffer();

  const res = await fetch(url, {
    method: "POST",
    headers: {
      ...buildAuthHeaders(providerConfig, token),
      "Content-Type": resolveAudioContentType(file),
    },
    body: arrayBuffer,
  });

  if (!res.ok) {
    return upstreamErrorResponse(res, await res.text());
  }

  const data = await res.json();
  // HuggingFace returns { text } directly
  const text = data.text || "";

  return Response.json({ text }, { headers: { ...CORS_HEADERS } });
}

/**
 * Handle native ElevenLabs Scribe transcription (multipart, model_id field, xi-api-key header).
 */
async function handleElevenLabsTranscription(providerConfig, file, modelId, token, formData) {
  const fields: Record<string, string> = { model_id: modelId };
  const language = optionalFormString(formData, "language");
  if (language) fields.language_code = language;
  const { body, contentType } = await buildMultipartBody(file, fields);
  const res = await fetch(providerConfig.baseUrl, {
    method: "POST",
    headers: { ...buildAuthHeaders(providerConfig, token), "Content-Type": contentType },
    body,
  });
  if (!res.ok) {
    return upstreamErrorResponse(res, await res.text());
  }
  const data = await res.json();
  return Response.json(
    { text: typeof data?.text === "string" ? data.text : "" },
    { headers: { ...CORS_HEADERS } }
  );
}

/**
 * Handle Kie.ai transcription
 */
function normalizeKieTranscriptionText(recordData: unknown): string {
  const record = isJsonObject(recordData) ? recordData : {};
  const data = isJsonObject(record.data) ? record.data : {};
  const response = isJsonObject(data.response) ? data.response : {};

  for (const value of [response.text, data.resultText, data.text, record.text]) {
    if (typeof value === "string") return value;
  }

  return "";
}

async function handleKieAudioTranscription(providerConfig, file, modelId, token) {
  const baseUrl = providerConfig.baseUrl.replace(/\/$/, "");
  const fileBuffer = await file.arrayBuffer();
  const fileBase64 = Buffer.from(fileBuffer).toString("base64");
  let data;
  try {
    data = await kieExecutor.createTask({
      baseUrl,
      token,
      payload: {
        model: modelId,
        input: {
          file_name: getUploadedFileName(file),
          file_base64: fileBase64,
        },
      },
    });
  } catch (err: unknown) {
    const status =
      typeof err === "object" && err !== null && "status" in err
        ? Number((err as { status?: unknown }).status) || 502
        : 502;
    // E-02 (#15159): the caught error is the RAW upstream body text —
    // `kieExecutor.createTask` throws `new Error(await res.text())`
    // (open-sse/executors/kie.ts:57-61) — so building the body by hand put
    // upstream stack frames and credential-shaped substrings straight into the
    // client response. Route it through the canonical builder instead; the
    // sanitizing `errorResponse` is already imported by this file and the Kie
    // poll path below already uses it.
    //
    // CORS headers are merged back on because this route only sets them on the
    // OPTIONS preflight (src/app/api/v1/audio/transcriptions/route.ts:75-82),
    // never on the POST response, so dropping them would break browser clients.
    const response = errorResponse(
      status,
      err instanceof Error ? err.message : "Kie transcription createTask failed"
    );
    for (const [header, value] of Object.entries(CORS_HEADERS)) {
      response.headers.set(header, value);
    }
    return response;
  }
  const taskId = data?.data?.taskId || data?.taskId;

  if (taskId) {
    return pollKieTranscriptionResult(baseUrl, modelId, taskId, token);
  }

  return Response.json(
    { text: data?.data?.text || data?.text || "" },
    { headers: { ...CORS_HEADERS } }
  );
}

/**
 * Internal polling for Kie.ai async transcription tasks
 */
async function pollKieTranscriptionResult(baseUrl, modelId, taskId, token) {
  void modelId;
  const statusUrl = kieExecutor.getTaskStatusUrl(baseUrl);
  try {
    const { data, state } = await kieExecutor.pollTask({
      statusUrl,
      taskId: String(taskId),
      token,
      timeoutMs: 120000,
      pollIntervalMs: 2000,
    });

    if (state === "success") {
      const text = normalizeKieTranscriptionText(data);
      return Response.json({ text }, { headers: { ...CORS_HEADERS } });
    }
  } catch (err: unknown) {
    const status =
      typeof err === "object" && err !== null && "status" in err
        ? Number((err as { status?: unknown }).status) || 504
        : 504;
    return errorResponse(
      status,
      err instanceof Error ? err.message : "Kie transcription generation timed out or failed"
    );
  }

  return errorResponse(504, "Kie transcription generation timed out or failed");
}

/**
 * Handle Rev AI transcription (async: submit job with media upload → poll → fetch transcript)
 *
 * Rev AI accepts the audio file directly in the job-submission multipart body
 * (field "media"), avoiding AssemblyAI's separate upload step. Once the job
 * reaches a terminal state we fetch the plain-text transcript.
 */
async function handleRevAiTranscription(providerConfig, file, modelId, token) {
  const authHeaders = buildAuthHeaders(providerConfig, token);
  const baseUrl = providerConfig.baseUrl.replace(/\/$/, "");

  // Step 1: submit the job — multipart body with "media" (file) + "options" (JSON)
  const options = JSON.stringify({ transcriber: modelId });
  const { body, contentType } = await buildMultipartBody(file, { options }, "media");

  const submitRes = await fetch(`${baseUrl}/jobs`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": contentType },
    body,
  });

  if (!submitRes.ok) {
    return upstreamErrorResponse(submitRes, await submitRes.text());
  }

  const { id: jobId } = await submitRes.json();

  // Step 2: poll for completion (max 120s)
  const jobUrl = `${baseUrl}/jobs/${jobId}`;
  const maxWait = 120_000;
  const start = Date.now();

  while (Date.now() - start < maxWait) {
    await new Promise((r) => setTimeout(r, 2000));

    const pollRes = await fetch(jobUrl, { headers: authHeaders });
    if (!pollRes.ok) continue;

    const result = await pollRes.json();

    if (result.status === "transcribed") {
      const transcriptRes = await fetch(`${jobUrl}/transcript`, {
        headers: { ...authHeaders, Accept: "text/plain" },
      });
      if (!transcriptRes.ok) {
        return upstreamErrorResponse(transcriptRes, await transcriptRes.text());
      }
      const text = await transcriptRes.text();
      return Response.json({ text: text || "" }, { headers: { ...CORS_HEADERS } });
    }

    if (result.status === "failed") {
      return errorResponse(500, result.failure_detail || "Rev AI transcription failed");
    }
  }

  return errorResponse(504, "Rev AI transcription timed out after 120s");
}

/**
 * Speechmatics operating point (accuracy tier). Catalog model ids are the
 * real Speechmatics `operating_point` values ("standard", "enhanced",
 * "melia-1"), so this passes straight through — kept as a named seam in
 * case a future catalog id needs remapping.
 */
function speechmaticsOperatingPoint(modelId: string): string {
  return modelId;
}

/**
 * Fetch and return the finished Speechmatics transcript once a job reaches
 * the "done" state.
 */
async function fetchSpeechmaticsTranscript(jobUrl, authHeaders) {
  const transcriptRes = await fetch(`${jobUrl}/transcript?format=txt`, {
    headers: { ...authHeaders, Accept: "text/plain" },
  });
  if (!transcriptRes.ok) {
    return upstreamErrorResponse(transcriptRes, await transcriptRes.text());
  }
  const text = await transcriptRes.text();
  return Response.json({ text: text || "" }, { headers: { ...CORS_HEADERS } });
}

function speechmaticsJobErrorMessage(result): string {
  const errors = result?.job?.errors;
  const first = Array.isArray(errors) ? errors[0] : null;
  return first?.message || "Speechmatics transcription failed";
}

/**
 * Poll a submitted Speechmatics job until it reaches a terminal state
 * (max 120s), then fetch its transcript.
 */
async function pollSpeechmaticsJob(jobUrl, authHeaders) {
  const maxWait = 120_000;
  const start = Date.now();

  while (Date.now() - start < maxWait) {
    await new Promise((r) => setTimeout(r, 2000));

    const pollRes = await fetch(jobUrl, { headers: authHeaders });
    if (!pollRes.ok) continue;

    const result = await pollRes.json();
    const status = result?.job?.status;

    if (status === "done") {
      return fetchSpeechmaticsTranscript(jobUrl, authHeaders);
    }

    if (status === "rejected") {
      return errorResponse(500, speechmaticsJobErrorMessage(result));
    }
  }

  return errorResponse(504, "Speechmatics transcription timed out after 120s");
}

/**
 * Handle Speechmatics transcription (async batch: submit multipart job → poll → fetch transcript)
 *
 * Speechmatics batch mode accepts the audio file directly in the job-submission
 * multipart body (field "data_file") alongside a JSON "config" field describing
 * the requested transcription options. Streaming (real-time WebSocket) mode is
 * out of scope for v1 — this handler only implements batch (REST) transcription.
 */
async function handleSpeechmaticsTranscription(
  providerConfig,
  file,
  modelId,
  token,
  formData?: FormData
) {
  const authHeaders = buildAuthHeaders(providerConfig, token);
  const baseUrl = providerConfig.baseUrl.replace(/\/$/, "");

  // Step 1: submit the job — multipart body with "data_file" (audio) + "config" (JSON).
  // Speechmatics rejects a config without transcription_config.language; "auto" asks it
  // to identify the language when the request names none.
  const requestedLanguage = formData?.get("language");
  const language =
    typeof requestedLanguage === "string" && requestedLanguage.trim()
      ? requestedLanguage.trim()
      : "auto";
  const config = JSON.stringify({
    type: "transcription",
    transcription_config: { language, operating_point: speechmaticsOperatingPoint(modelId) },
  });
  const { body, contentType } = await buildMultipartBody(file, { config }, "data_file");

  const submitRes = await fetch(baseUrl, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": contentType },
    body,
  });

  if (!submitRes.ok) {
    return upstreamErrorResponse(submitRes, await submitRes.text());
  }

  const { id: jobId } = await submitRes.json();
  if (!jobId) {
    return errorResponse(502, "Speechmatics did not return a job id");
  }

  // Step 2: poll for completion (max 120s)
  return pollSpeechmaticsJob(`${baseUrl}/${jobId}`, authHeaders);
}

function optionalFormString(formData: FormData, key: string): string | undefined {
  const value = formData.get(key);
  return typeof value === "string" ? value : undefined;
}

/**
 * Gemini Live (BidiGenerateContent WebSocket) file-mode transcription.
 * Rejects oversized uploads before buffering them a second time.
 */
async function handleGeminiLiveTranscription(
  providerConfig: AudioProvider,
  file: Blob,
  modelId: string | null,
  credentials: TranscriptionCredentials | null | undefined,
  formData: FormData,
  signal?: AbortSignal | null
): Promise<Response> {
  if (file.size > GEMINI_LIVE_MAX_INPUT_BYTES) {
    return errorResponse(413, "Audio file is too large for Gemini Live transcription");
  }
  try {
    const text = await geminiLiveTranscribe(credentials ?? {}, {
      model: modelId as string,
      audioBuffer: Buffer.from(await file.arrayBuffer()),
      prompt: optionalFormString(formData, "prompt"),
      language: optionalFormString(formData, "language"),
      baseUrl: providerConfig.baseUrl,
      signal: signal ?? undefined,
    });
    return Response.json({ text }, { headers: { ...CORS_HEADERS } });
  } catch (err) {
    const error = err as { message?: string; status?: number };
    return errorResponse(
      typeof error?.status === "number" ? error.status : 500,
      `Gemini Live transcription failed: ${error?.message || "unknown error"}`
    );
  }
}

function resolveTranscriptionToken(
  providerConfig: AudioProvider,
  credentials?: TranscriptionCredentials | null
): string | null | undefined {
  if (providerConfig.authType === "none") return null;
  return credentials?.apiKey || credentials?.accessToken;
}

function validateTranscriptionInput(formData: FormData): string | Response {
  const model = formData.get("model");
  if (typeof model !== "string" || !model) {
    return errorResponse(400, "model is required");
  }
  // Report unsafe syntax explicitly instead of treating it as an unknown provider.
  if (hasUnsafeModelIdSyntax(model)) {
    return errorResponse(400, "Invalid model ID");
  }
  if (!hasTranscriptionInput(formData)) {
    return errorResponse(400, "file is required");
  }
  return model;
}

/**
 * Handle audio transcription request
 *
 * @param {Object} options
 * @param {FormData} options.formData - Multipart form data with file + model
 * @param {Object} options.credentials - Provider credentials { apiKey }
 * @returns {Response}
 */
export async function handleAudioTranscription({
  formData,
  credentials,
  resolvedProvider = null,
  resolvedModel = null,
  remoteMediaFetcher = null,
  signal = null,
  runCodexAccounts,
}: {
  formData: FormData;
  credentials?: TranscriptionCredentials | null;
  resolvedProvider?: AudioProvider | null;
  resolvedModel?: string | null;
  /** SSRF-hardened downloader for `url` input, injected by the API route. */
  remoteMediaFetcher?: RemoteMediaFetcher | null;
  /** Client request abort signal; kills spawned helpers on disconnect. */
  signal?: AbortSignal | null;
  runCodexAccounts?: RunCodexTranscription;
}): Promise<Response> {
  const model = validateTranscriptionInput(formData);
  if (typeof model !== "string") return model;

  // Use pre-resolved provider/model from route handler if available (supports dynamic provider_nodes).
  const [providerConfig, modelId] = resolveTranscriptionTarget(
    model,
    resolvedProvider,
    resolvedModel
  );

  if (!providerConfig) {
    return errorResponse(
      400,
      `No transcription provider found for model "${model}". Available: ${Object.keys(AUDIO_TRANSCRIPTION_PROVIDERS).join(", ")}`
    );
  }

  if (providerConfig.format === "codex-stt") {
    // The route's Codex account runner resolves the proxy separately for each attempt.
    return handleCodexTranscription(
      providerConfig,
      formData,
      modelId,
      credentials ?? null,
      signal,
      runCodexAccounts
    );
  }

  // Skip credential check for local providers (authType: "none")
  const token = resolveTranscriptionToken(providerConfig, credentials);
  if (providerConfig.authType !== "none" && !token) {
    return errorResponse(401, `No credentials for transcription provider: ${providerConfig.id}`);
  }

  // Fetch URL input into a local file. Never forward Telegram URLs/tokens
  // or other caller-controlled URLs to the upstream STT provider.
  const resolvedFile = await resolveTranscriptionFileOrResponse(
    formData,
    remoteMediaFetcher ?? undefined
  );
  if ("response" in resolvedFile) return resolvedFile.response;

  return runWithAssignedConnectionProxy(
    credentials?.connectionId,
    () =>
      transcribeAudio(
        providerConfig,
        modelId,
        token,
        resolvedFile.file,
        formData,
        credentials,
        signal
      ),
    () => audioErrorResponse(ASSIGNED_PROXY_UNAVAILABLE.status, ASSIGNED_PROXY_UNAVAILABLE.error)
  );
}

async function transcribeAudio(
  providerConfig: AudioProvider,
  modelId: string | null,
  token: string | null | undefined,
  file: Blob & { name?: unknown },
  formData: FormData,
  credentials: TranscriptionCredentials | null | undefined,
  signal: AbortSignal | null
): Promise<Response> {
  // Route to provider-specific handler
  if (providerConfig.format === "minimax-asr") {
    return handleMiniMaxTranscription(providerConfig, file, modelId, token, formData, signal);
  }
  if (providerConfig.format === "gemini-live") {
    if (isGeminiTranscribeModel(modelId)) {
      return handleGeminiTranscription(credentials ?? {}, {
        model: modelId,
        file,
        contentType: resolveAudioContentType(file),
        language: optionalFormString(formData, "language"),
        signal,
      });
    }
    return handleGeminiLiveTranscription(
      providerConfig,
      file,
      modelId,
      credentials,
      formData,
      signal
    );
  }

  if (providerConfig.format === "grok-stt") {
    return handleGrokTranscription(providerConfig, file, modelId, credentials, formData);
  }

  if (providerConfig.format === "vertex-gemini") {
    try {
      const buffer = Buffer.from(await file.arrayBuffer());
      const uploadedType =
        typeof (file as { type?: unknown }).type === "string" && (file as { type?: string }).type
          ? (file as { type: string }).type
          : "audio/wav";
      const languageValue = formData.get("language");
      const promptValue = formData.get("prompt");
      const text = await vertexTranscribe(credentials ?? {}, {
        model: modelId as string,
        audioBase64: buffer.toString("base64"),
        mimeType: uploadedType,
        prompt: typeof promptValue === "string" ? promptValue : undefined,
        language: typeof languageValue === "string" ? languageValue : undefined,
      });
      return Response.json({ text }, { headers: { ...CORS_HEADERS } });
    } catch (err) {
      const error = err as { message?: string; status?: number };
      return errorResponse(
        typeof error?.status === "number" ? error.status : 500,
        `Vertex transcription failed: ${error?.message || "unknown error"}`
      );
    }
  }

  if (providerConfig.format === "deepgram") {
    return handleDeepgramTranscription(providerConfig, file, modelId, token, formData);
  }

  if (providerConfig.format === "cloudflare-workers-ai") {
    return handleCloudflareWorkersAiTranscription(
      providerConfig,
      file,
      modelId as string,
      token as string,
      formData,
      credentials
    );
  }

  if (providerConfig.format === "assemblyai") {
    return handleAssemblyAITranscription(providerConfig, file, modelId, token, formData);
  }

  if (providerConfig.format === "gladia") {
    return handleGladiaTranscription(providerConfig, file, modelId, token);
  }

  if (providerConfig.format === "soniox") {
    return handleSonioxTranscription(providerConfig, file, modelId, token, formData);
  }

  if (providerConfig.format === "nvidia-asr") {
    return handleNvidiaTranscription(providerConfig, file, modelId, token);
  }

  if (providerConfig.format === "huggingface-asr") {
    return handleHuggingFaceTranscription(providerConfig, file, modelId, token);
  }

  if (providerConfig.format === "kie-audio") {
    return handleKieAudioTranscription(providerConfig, file, modelId, token);
  }

  if (providerConfig.format === "elevenlabs-stt") {
    return handleElevenLabsTranscription(providerConfig, file, modelId, token, formData);
  }

  if (providerConfig.format === "rev-ai") {
    return handleRevAiTranscription(providerConfig, file, modelId, token);
  }

  if (providerConfig.format === "speechmatics") {
    return handleSpeechmaticsTranscription(providerConfig, file, modelId, token, formData);
  }

  if (providerConfig.format === "openrouter-stt") {
    return handleOpenRouterTranscription(providerConfig, file, modelId, token, formData);
  }

  if (providerConfig.format === "syntx-audio") {
    return handleSyntxTranscription({
      model: modelId as string,
      file: file as Blob & { name?: string },
      credentials,
    });
  }

  const adapter = TRANSCRIPTION_FORMAT_ADAPTERS.get(providerConfig.format);
  if (adapter) {
    return adapter({ providerConfig, file, formData, modelId, token, credentials, signal });
  }

  // Default: OpenAI/Groq/Qwen3-compatible multipart proxy
  const isGptTranscribe = providerConfig.id === "openai" && modelId === "gpt-transcribe";
  const extraFields: Record<string, string> = {};
  for (const key of ["language", "prompt", "response_format", "temperature"]) {
    if (key === "language" && isGptTranscribe) continue;
    const val = formData.get(key);
    if (val !== null && val !== undefined) {
      extraFields[key] = String(val);
    }
  }

  const { body: multipartBody, contentType: multipartCT } = await buildMultipartBody(file, {
    model: modelId,
    ...extraFields,
    ...(isGptTranscribe ? readGptTranscribeHints(formData) : {}),
    "timestamp_granularities[]": readOpenAiTimestampGranularities(formData),
  });

  try {
    const res = await fetch(providerConfig.baseUrl, {
      method: "POST",
      headers: { ...buildAuthHeaders(providerConfig, token), "Content-Type": multipartCT },
      body: multipartBody,
    });

    if (!res.ok) {
      return upstreamErrorResponse(res, await res.text());
    }

    const data = await res.text();
    const respContentType = res.headers.get("content-type") || "application/json";

    return new Response(data, {
      status: 200,
      headers: { "Content-Type": respContentType },
    });
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    return audioErrorResponse(500, `Transcription request failed: ${error.message}`);
  }
}

function resolveTranscriptionTarget(
  model: string,
  provider: AudioProvider | null,
  resolvedModel: string | null
): [AudioProvider | null, string | null] {
  if (provider) return [provider, resolvedModel];
  const parsed = parseTranscriptionModel(model);
  return [parsed.provider ? getTranscriptionProvider(parsed.provider) : null, parsed.model];
}
