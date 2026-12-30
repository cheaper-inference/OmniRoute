import {
  AudioAdapterError,
  audioAdapter,
  postJson,
  relaySpeech,
  speechFormat,
  speechText,
  textField,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";

const FORMATS: Record<string, string> = {
  mp3: "mp3",
  wav: "wav",
  flac: "flac",
  aac: "adts",
  pcm: "pcm_s16le",
};

/** CAMB.AI TTS. https://docs.camb.ai */
export const handleCambAiSpeech = audioAdapter(async (request: SpeechRequest) => {
  const { providerConfig, modelId, body } = request;
  const format = speechFormat(request);
  const voice = String(body.voice || providerConfig.defaultVoice);
  if (!/^\d+$/.test(voice)) {
    throw new AudioAdapterError(
      400,
      `camb-ai voice must be a numeric voice id, such as ${providerConfig.defaultVoice}`
    );
  }
  // Only this model follows instructions.
  const isInstructed = modelId === "mars-x-instruct" && textField(body.instructions);
  const res = await postJson(request, {
    text: speechText(request, 3_000, 3),
    language: textField(body.language)?.toLowerCase() ?? "en-us",
    voice_id: Number(voice),
    speech_model: modelId,
    user_instructions: isInstructed ? speechText(request, 1_000, 3, "instructions") : undefined,
    output_configuration: { format: FORMATS[format] },
  });
  return relaySpeech(request, res, format);
});
