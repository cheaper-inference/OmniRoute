import { resolveAlibabaProviderMediaBaseUrl } from "../handlers/videoGeneration/dashscopeHandler.ts";
import {
  AudioAdapterError,
  audioAdapter,
  audioFormat,
  bareLanguage,
  base64File,
  postJson,
  refuseSubtitles,
  textField,
  transcriptResponse,
  type TranscriptionRequest,
} from "../utils/audioAdapter.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";

/** The limit of a request with the audio inside. Base64 makes the file a third larger. */
const MAX_BASE64_BYTES = 10_000_000;
const MIME_TYPES: Record<string, string> = { m4a: "audio/mp4", mp3: "audio/mpeg" };

const userMessage = (content: Record<string, unknown>) => ({ role: "user", content: [content] });

/**
 * Qwen-Audio speech recognition over DashScope, for up to 5 minutes of audio.
 * https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-audio-asr-http-api
 */
export const handleDashscopeTranscription = audioAdapter(async (request: TranscriptionRequest) => {
  const { providerConfig, modelId, credentials, file, formData } = request;
  refuseSubtitles(request);
  const format = audioFormat(request);
  if (Math.ceil(file.size / 3) * 4 > MAX_BASE64_BYTES) {
    throw new AudioAdapterError(413, `${providerConfig.id} takes audio files of up to 7.5 MB`);
  }

  const context = textField(formData.get("prompt"));
  const language = bareLanguage(formData.get("language"));
  const data = `data:${MIME_TYPES[format] ?? `audio/${format}`};base64,${await base64File(file)}`;
  const root = resolveAlibabaProviderMediaBaseUrl(
    providerConfig.id,
    credentials?.providerSpecificData
  );
  const res = await postJson(
    request,
    {
      model: modelId,
      input: {
        messages: [
          ...(context ? [userMessage({ type: "input_text", text: context })] : []),
          userMessage({ type: "input_audio", input_audio: { data } }),
        ],
      },
      parameters: { format, ...(language ? { language_hints: [language] } : {}) },
    },
    { url: `${root}/services/aigc/multimodal-generation/generation` }
  );
  if (!res.ok) return upstreamErrorResponse(res, await res.text());
  const { output, usage } = await res.json();
  // Audio without speech has an empty text. An answer without the field is not a transcript.
  if (typeof output?.text !== "string") {
    throw new AudioAdapterError(502, `${providerConfig.id} returned no transcript`);
  }
  return transcriptResponse(output.text, usage?.duration);
});
