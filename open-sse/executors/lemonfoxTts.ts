import {
  audioAdapter,
  postJson,
  relaySpeech,
  speechFormat,
  speechSpeed,
  speechVoice,
  textField,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";

/** Lemonfox TTS: the OpenAI fields without `model`, which it does not have. */
export const handleLemonfoxSpeech = audioAdapter(async (request: SpeechRequest) => {
  const { body } = request;
  const response_format = speechFormat(request);
  const res = await postJson(request, {
    input: body.input,
    voice: speechVoice(request),
    language: textField(body.language)?.toLowerCase(),
    response_format,
    speed: speechSpeed(request, 0.5, 4),
  });
  return relaySpeech(request, res, response_format);
});
