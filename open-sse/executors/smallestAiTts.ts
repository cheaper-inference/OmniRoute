import {
  audioAdapter,
  bareLanguage,
  postJson,
  relaySpeech,
  speechFormat,
  speechSpeed,
  speechText,
  speechVoice,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";

/** Smallest AI TTS. https://docs.smallest.ai */
export const handleSmallestAiSpeech = audioAdapter(async (request: SpeechRequest) => {
  const output_format = speechFormat(request);
  const res = await postJson(request, {
    text: speechText(request, 8_000),
    voice_id: speechVoice(request),
    model: request.modelId,
    language: bareLanguage(request.body.language),
    speed: speechSpeed(request, 0.5, 2),
    output_format,
  });
  return relaySpeech(request, res, output_format);
});
