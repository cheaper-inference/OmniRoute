import { Buffer } from "node:buffer";
import {
  audioAdapter,
  postJson,
  speechFormat,
  speechText,
  speechVoice,
  textField,
  wholeSpeech,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";

/** Speechify TTS: the audio comes back in base64 inside a JSON body. https://docs.speechify.ai */
export const handleSpeechifySpeech = audioAdapter(async (request: SpeechRequest) => {
  const { body, modelId } = request;
  const audio_format = speechFormat(request);
  // The limit is on spoken characters, so a text with SSML tags may be longer.
  const isSsml = textField(body.input)?.startsWith("<speak");
  const res = await postJson(request, {
    input: speechText(request, isSsml ? 20_000 : 2_000),
    voice_id: speechVoice(request),
    model: modelId,
    audio_format,
    language: textField(body.language),
  });
  if (!res.ok) return upstreamErrorResponse(res, await res.text());
  const reply = await res.json();
  const audio = Buffer.from(reply.audio_data ?? "", "base64");
  return wholeSpeech(request, audio, reply.audio_format ?? audio_format);
});
