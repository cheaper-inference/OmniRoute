import {
  audioAdapter,
  postJson,
  relaySpeech,
  speechFormat,
  speechSpeed,
  speechText,
  speechVoice,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";

const CODECS: Record<string, string> = { mp3: "libmp3lame", pcm: "pcm_s16le", mulaw: "pcm_mulaw" };

/** Unreal Speech TTS over the streaming route. https://docs.v8.unrealspeech.com */
export const handleUnrealSpeech = audioAdapter(async (request: SpeechRequest) => {
  const format = speechFormat(request);
  // Its normal speed is 0, and 0.5 is 50% faster.
  const speed = speechSpeed(request, 0, 2) ?? 1;
  const res = await postJson(request, {
    Text: speechText(request, 1_000),
    VoiceId: speechVoice(request),
    Speed: Number((speed - 1).toFixed(2)) || undefined,
    Codec: CODECS[format],
  });
  return relaySpeech(request, res, format);
});
