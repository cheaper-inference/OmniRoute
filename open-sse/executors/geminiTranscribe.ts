/**
 * Gemini Transcribe: file transcription over `generateContent`.
 *
 * Unlike Gemini Live (`geminiLiveTranscribe.ts`) the whole upload travels in one
 * HTTP request, so there is no ffmpeg conversion, socket or turn handling.
 */

import { Buffer } from "node:buffer";
import { audioErrorResponse, upstreamErrorResponse } from "../utils/audioResponse.ts";
import { CORS_HEADERS } from "../utils/cors.ts";

const GEMINI_TRANSCRIBE_MODELS = new Set(["gemini-transcribe-1"]);
const GEMINI_TRANSCRIBE_MAX_INPUT_BYTES = 25 * 1024 * 1024;

const REFUSED_FINISH_REASONS = new Set([
  "SAFETY",
  "RECITATION",
  "LANGUAGE",
  "BLOCKLIST",
  "PROHIBITED_CONTENT",
  "SPII",
]);

/** Upload MIME types the API names differently. */
const MIME_ALIASES: Record<string, string> = {
  "audio/mp4": "audio/m4a",
  "audio/x-m4a": "audio/m4a",
  "audio/x-wav": "audio/wav",
  "audio/wave": "audio/wav",
  "audio/x-flac": "audio/flac",
  "audio/x-aiff": "audio/aiff",
};

type GeminiTranscribeCredentials = {
  apiKey?: string | null;
  accessToken?: string | null;
};

type GeminiTranscribeResponse = {
  promptFeedback?: { blockReason?: unknown };
  candidates?: Array<{
    finishReason?: string;
    content?: {
      parts?: Array<{ text?: unknown; audioTranscription?: { text?: unknown } } | null>;
    };
  }>;
};

export function isGeminiTranscribeModel(modelId: string | null): modelId is string {
  return modelId !== null && GEMINI_TRANSCRIBE_MODELS.has(modelId);
}

/** Speaker or language turns arrive as separate parts with no whitespace between them. */
function readTranscript(data: GeminiTranscribeResponse): string {
  return (data.candidates?.[0]?.content?.parts ?? [])
    .map((part) => part?.audioTranscription?.text ?? part?.text)
    .filter((text): text is string => typeof text === "string")
    .map((text) => text.trim())
    .filter(Boolean)
    .join(" ");
}

/** A refused, cut-off or missing candidate must not read as silence or as a full transcript. */
function transcriptResponse(data: GeminiTranscribeResponse): Response {
  const finishReason = data.candidates?.[0]?.finishReason;
  if (finishReason === "MAX_TOKENS") {
    return audioErrorResponse(502, "Gemini returned an incomplete transcript");
  }
  if (data.promptFeedback?.blockReason || REFUSED_FINISH_REASONS.has(finishReason ?? "")) {
    return audioErrorResponse(422, "Gemini refused to transcribe this audio");
  }
  if (!data.candidates?.[0]) {
    return audioErrorResponse(502, "Gemini returned no transcript");
  }
  return Response.json({ text: readTranscript(data) }, { headers: { ...CORS_HEADERS } });
}

export async function handleGeminiTranscription(
  credentials: GeminiTranscribeCredentials,
  options: {
    model: string;
    file: Blob;
    contentType: string;
    language?: string;
    signal?: AbortSignal | null;
  }
): Promise<Response> {
  if (options.file.size > GEMINI_TRANSCRIBE_MAX_INPUT_BYTES) {
    return audioErrorResponse(413, "Audio file is too large for Gemini transcription");
  }
  // Codec parameters ("audio/ogg; codecs=opus") are not part of the accepted type names.
  const baseType = options.contentType.split(";")[0].trim().toLowerCase();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (credentials.apiKey) {
    headers["x-goog-api-key"] = credentials.apiKey;
  } else if (credentials.accessToken) {
    headers.Authorization = `Bearer ${credentials.accessToken}`;
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(options.model)}:generateContent`,
      {
        method: "POST",
        headers,
        signal: options.signal ?? undefined,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  inlineData: {
                    mimeType: MIME_ALIASES[baseType] ?? baseType,
                    data: Buffer.from(await options.file.arrayBuffer()).toString("base64"),
                  },
                },
              ],
            },
          ],
          ...(options.language
            ? {
                generationConfig: {
                  audioTranscriptionConfig: { languageCodes: [options.language] },
                },
              }
            : {}),
        }),
      }
    );
    if (!response.ok) return upstreamErrorResponse(response, await response.text());

    return transcriptResponse((await response.json()) as GeminiTranscribeResponse);
  } catch {
    return options.signal?.aborted
      ? audioErrorResponse(499, "Client closed the request before transcription finished")
      : audioErrorResponse(502, "Gemini transcription request failed");
  }
}
