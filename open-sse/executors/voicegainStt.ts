import {
  AudioAdapterError,
  audioAdapter,
  bareLanguage,
  base64File,
  postJson,
  refuseSubtitles,
  transcriptResponse,
  type TranscriptionRequest,
} from "../utils/audioAdapter.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";

/** Voicegain transcription over the synchronous route, for up to 60 seconds of audio. */
export const handleVoicegainTranscription = audioAdapter(async (request: TranscriptionRequest) => {
  const { file, formData, modelId } = request;
  refuseSubtitles(request);
  const language = bareLanguage(formData.get("language"));
  const res = await postJson(request, {
    audio: { source: { inline: { data: await base64File(file) } } },
    settings: {
      asr: { languages: language && [language], acousticModelNonRealTime: modelId },
    },
  });
  if (!res.ok) return upstreamErrorResponse(res, await res.text());
  const { result } = await res.json();
  // NOMATCH and NOINPUT mean that nobody was heard, which is an empty transcript.
  if (!["MATCH", "NOMATCH", "NOINPUT"].includes(result.status)) {
    throw new AudioAdapterError(502, "voicegain could not transcribe the audio");
  }
  return transcriptResponse(result.alternatives?.[0]?.utterance);
});
