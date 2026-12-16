import { z } from "zod";
import type { AudioProvider } from "../config/audioRegistry.ts";
import {
  CODEX_MAX_AUDIO_INPUT_BYTES,
  CodexTranscriptionError,
  convertCodexTranscriptionWav,
} from "../executors/codex/transcriptionWav.ts";
import { buildMultipartBody } from "../utils/audioMultipart.ts";
import { CORS_HEADERS } from "../utils/cors.ts";
import { errorResponse } from "../utils/error.ts";
import { getRegisteredCredentialRefresher } from "../utils/registeredCredentialRefresher.ts";
import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";

export type CodexTranscriptionCredentials = {
  connectionId?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string | null;
  providerSpecificData?: Record<string, unknown> | null;
};

export type RunCodexTranscription = (
  send: (credentials: CodexTranscriptionCredentials | null) => Promise<Response>,
  signal: AbortSignal
) => Promise<Response>;

const MAX_CONCURRENT_TRANSCRIPTIONS = 2;
const REQUEST_TIMEOUT_MS = 60_000;
const MAX_RESPONSE_BYTES = 1024 * 1024;
const ALLOWED_FIELDS = new Set(["file", "model", "response_format"]);
const responseFormat = z.enum(["json", "text"]);
const transcriptEnvelope = z.object({ text: z.string() });
const RESPONSE_HEADERS = { ...CORS_HEADERS, "Cache-Control": "no-store" };
let activeTranscriptions = 0;

function validateForm(formData: FormData, modelId: string | null) {
  if (modelId !== "transcribe") {
    throw new CodexTranscriptionError(400, "Use model cx/transcribe for Codex transcription");
  }
  const parsed = responseFormat.safeParse(formData.get("response_format") ?? "json");
  if (!parsed.success || [...formData.keys()].some((key) => !ALLOWED_FIELDS.has(key))) {
    throw new CodexTranscriptionError(
      400,
      "Codex transcription accepts only file, model and response_format (json or text)"
    );
  }
  const file = z.instanceof(File).safeParse(formData.get("file"));
  if (!file.success || !file.data.size) {
    throw new CodexTranscriptionError(400, "Codex transcription requires a non-empty audio file");
  }
  if (file.data.size > CODEX_MAX_AUDIO_INPUT_BYTES) {
    throw new CodexTranscriptionError(413, "Codex transcription audio exceeds 25 MiB");
  }
  return { file: file.data, format: parsed.data };
}

async function refreshCredentials(
  credentials: CodexTranscriptionCredentials,
  signal: AbortSignal,
  force = false
): Promise<CodexTranscriptionCredentials> {
  signal.throwIfAborted();
  const refresh = getRegisteredCredentialRefresher();
  const current = refresh ? await refresh("codex", credentials, { force }) : credentials;
  signal.throwIfAborted();
  if (current.connectionId !== credentials.connectionId) {
    throw new CodexTranscriptionError(401, "Codex OAuth connection changed");
  }
  return current;
}

async function sendTranscription(
  url: string,
  multipart: Awaited<ReturnType<typeof buildMultipartBody>>,
  credentials: CodexTranscriptionCredentials,
  format: z.infer<typeof responseFormat>,
  signal: AbortSignal
): Promise<Response> {
  const data = credentials.providerSpecificData;
  const accountId = [data?.workspaceId, data?.chatgptAccountId].find(
    (value): value is string => typeof value === "string" && value.trim().length > 0
  );
  const expiry = credentials.expiresAt
    ? Date.parse(credentials.expiresAt)
    : Number.POSITIVE_INFINITY;
  if (!credentials.accessToken || !accountId || expiry <= Date.now()) {
    return errorResponse(401, "Codex transcription requires an active OAuth token and workspace");
  }
  signal.throwIfAborted();
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${credentials.accessToken}`,
      "ChatGPT-Account-ID": accountId.trim(),
      "Content-Type": multipart.contentType,
    },
    body: multipart.body,
    redirect: "error",
    signal,
  });
  if (!response.ok) {
    void response.body?.cancel().catch(() => {});
    const status = response.status >= 400 ? response.status : 502;
    return errorResponse(status, `Codex transcription upstream returned HTTP ${response.status}`);
  }
  const raw = await readResponseTextWithinCap(response, MAX_RESPONSE_BYTES, signal);
  signal.throwIfAborted();
  const text = response.headers.get("content-type")?.startsWith("text/plain")
    ? raw
    : transcriptEnvelope.parse(JSON.parse(raw)).text;
  return format === "text"
    ? new Response(text, {
        headers: { ...RESPONSE_HEADERS, "Content-Type": "text/plain; charset=utf-8" },
      })
    : Response.json({ text }, { headers: RESPONSE_HEADERS });
}

async function transcribeOnAccount(
  credentials: CodexTranscriptionCredentials | null,
  send: (credentials: CodexTranscriptionCredentials) => Promise<Response>,
  signal: AbortSignal
): Promise<Response> {
  if (!credentials) return errorResponse(401, "Codex OAuth connection is required");
  const current = await refreshCredentials(credentials, signal);
  const response = await send(current);
  if (response.status !== 401 || !current.refreshToken) return response;
  const renewed = await refreshCredentials(current, signal, true);
  if (renewed.accessToken === current.accessToken) return response;
  return send(renewed);
}

async function runTranscription(
  url: string,
  { file, format }: ReturnType<typeof validateForm>,
  credentials: CodexTranscriptionCredentials | null,
  clientSignal: AbortSignal | null,
  runAccounts?: RunCodexTranscription
): Promise<Response> {
  if (activeTranscriptions >= MAX_CONCURRENT_TRANSCRIPTIONS) {
    return errorResponse(503, "Codex transcription is busy");
  }
  activeTranscriptions++;
  const deadline = new AbortController();
  const timer = setTimeout(() => deadline.abort(), REQUEST_TIMEOUT_MS);
  const signal = clientSignal ? AbortSignal.any([clientSignal, deadline.signal]) : deadline.signal;
  try {
    signal.throwIfAborted();
    // Send bytes so the native fetch and the separate Undici relay transport both
    // use the same multipart encoding. Their FormData implementations differ.
    const multipart = await buildMultipartBody(
      await convertCodexTranscriptionWav(file, signal),
      {}
    );
    const send = (account: CodexTranscriptionCredentials | null) =>
      transcribeOnAccount(
        account,
        (current) => sendTranscription(url, multipart, current, format, signal),
        signal
      );
    return await (runAccounts ? runAccounts(send, signal) : send(credentials));
  } catch (error) {
    if (clientSignal?.aborted) return errorResponse(499, "Codex transcription cancelled");
    if (deadline.signal.aborted) return errorResponse(504, "Codex transcription timed out");
    if (error instanceof CodexTranscriptionError) return errorResponse(error.status, error.message);
    return errorResponse(502, "Codex transcription failed");
  } finally {
    clearTimeout(timer);
    activeTranscriptions--;
  }
}

export async function handleCodexTranscription(
  provider: AudioProvider,
  formData: FormData,
  modelId: string | null,
  credentials: CodexTranscriptionCredentials | null,
  signal: AbortSignal | null,
  runAccounts?: RunCodexTranscription
): Promise<Response> {
  try {
    return await runTranscription(
      provider.baseUrl,
      validateForm(formData, modelId),
      credentials,
      signal,
      runAccounts
    );
  } catch (error) {
    if (error instanceof CodexTranscriptionError) return errorResponse(error.status, error.message);
    throw error;
  }
}
