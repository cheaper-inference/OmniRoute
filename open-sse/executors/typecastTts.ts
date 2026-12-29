import {
  audioAdapter,
  postJson,
  relaySpeech,
  speechFormat,
  speechSpeed,
  speechText,
  speechVoice,
  textField,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";

/** Typecast TTS. https://typecast.ai/docs */
export const handleTypecastSpeech = audioAdapter(async (request: SpeechRequest) => {
  const audio_format = speechFormat(request);
  // Only three-letter codes are read. Without one, the API detects the language.
  const language = textField(request.body.language)?.toLowerCase();
  const res = await postJson(request, {
    voice_id: speechVoice(request),
    text: speechText(request, 2_000),
    model: request.modelId,
    language: language?.length === 3 ? language : undefined,
    output: { audio_format, audio_tempo: speechSpeed(request, 0.5, 2) },
  });
  return relaySpeech(request, res, audio_format);
});
