import { buildAuthHeaders } from "../config/registryUtils.ts";
import {
  AudioAdapterError,
  audioAdapter,
  bareLanguage,
  postJson,
  relaySpeech,
  speechFormat,
  speechSpeed,
  speechText,
  textField,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";

const ACCEPT: Record<string, string> = {
  mp3: "audio/mpeg",
  wav: "audio/wav",
  opus: "audio/ogg;codecs=opus",
  ogg: "audio/ogg;codecs=opus",
  webm: "audio/webm;codecs=opus",
  pcm: "audio/L16",
  mulaw: "audio/PCMU",
};

// The host picks the model. Without a speaker, Coda draws one at random.
const MODELS = new Map([
  ["coda", { url: "https://coda.api.rime.ai/", speaker: "astra" }],
  ["mist-v3", { url: "https://mist.api.rime.ai/", speaker: "cove" }],
]);

/** Rime TTS: the Accept header picks the audio format. https://docs.rime.ai */
export const handleRimeSpeech = audioAdapter(async (request: SpeechRequest) => {
  const { providerConfig, token, modelId, body } = request;
  const model = MODELS.get(modelId);
  if (!model) {
    throw new AudioAdapterError(400, `rime model must be one of: ${[...MODELS.keys()].join(", ")}`);
  }
  const format = speechFormat(request);
  const speed = speechSpeed(request, 0.4, 2.5);
  const res = await postJson(
    request,
    {
      text: speechText(request, 1_000),
      speaker: textField(body.voice) ?? model.speaker,
      lang: bareLanguage(body.language),
      // The opposite of speed: above 1 is slower.
      timeScaleFactor: speed && Number((1 / speed).toFixed(3)),
    },
    {
      url: model.url,
      headers: { ...buildAuthHeaders(providerConfig, token), Accept: ACCEPT[format] },
    }
  );
  return relaySpeech(request, res, format);
});
