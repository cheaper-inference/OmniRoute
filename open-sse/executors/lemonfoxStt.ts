import { buildAuthHeaders } from "../config/registryUtils.ts";
import {
  audioAdapter,
  callProvider,
  textField,
  type TranscriptionRequest,
} from "../utils/audioAdapter.ts";
import { buildMultipartBody } from "../utils/audioMultipart.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";
import { CORS_HEADERS } from "../utils/cors.ts";

const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

/** The API takes the English name of a language, so "pt-BR" becomes "portuguese". */
function languageName(language: string): string {
  const code = /^[a-z]{2,3}(?=$|[-_])/i.exec(language)?.[0];
  return (code ? languageNames.of(code) : language).toLowerCase();
}

/** Lemonfox transcription: the Whisper form without `model`, which it does not have. */
export const handleLemonfoxTranscription = audioAdapter(async (request: TranscriptionRequest) => {
  const { providerConfig, token, file, formData } = request;
  const fields: Record<string, string | string[]> = {
    "timestamp_granularities[]": formData.getAll("timestamp_granularities[]").map(String),
  };
  for (const name of ["prompt", "response_format"]) {
    const value = textField(formData.get(name));
    if (value) fields[name] = value;
  }
  const language = textField(formData.get("language"));
  if (language) fields.language = languageName(language);

  const { body, contentType } = await buildMultipartBody(file, fields);
  const res = await callProvider(request, {
    headers: { ...buildAuthHeaders(providerConfig, token), "Content-Type": contentType },
    body,
  });
  if (!res.ok) return upstreamErrorResponse(res, await res.text());
  // The body is already in the response_format asked for: JSON, text or subtitles.
  return new Response(res.body, {
    headers: {
      ...CORS_HEADERS,
      "Content-Type": res.headers.get("content-type") ?? "application/json",
    },
  });
});
