import { Buffer } from "node:buffer";
import {
  AudioAdapterError,
  audioAdapter,
  postJson,
  speechFormat,
  speechSpeed,
  textField,
  wholeSpeech,
  type SpeechRequest,
} from "../utils/audioAdapter.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";
import { getAccessToken, looksLikeServiceAccountJson, parseSAFromApiKey } from "./vertexAuth.ts";
import { normalizeAudioOutput } from "./vertexMedia.ts";

const ENCODINGS: Record<string, string> = {
  mp3: "MP3",
  opus: "OGG_OPUS",
  wav: "LINEAR16",
  pcm: "LINEAR16",
};
const MAX_INPUT_BYTES = 5_000;

/** Auth for a service account key, exchanged for an access token. Undefined for an API key. */
export async function serviceAccountHeaders(
  key: string
): Promise<Record<string, string> | undefined> {
  if (!looksLikeServiceAccountJson(key)) return undefined;
  try {
    return { Authorization: `Bearer ${await getAccessToken(parseSAFromApiKey(key))}` };
  } catch {
    throw new AudioAdapterError(401, "Google issued no access token for the service account key");
  }
}

/** Google Cloud Text-to-Speech, where the voice picks the model. */
export const handleGoogleCloudSpeech = audioAdapter(async (request: SpeechRequest) => {
  const { providerConfig, token, body } = request;
  const format = speechFormat(request);
  const text = String(body.input);
  if (Buffer.byteLength(text) > MAX_INPUT_BYTES) {
    throw new AudioAdapterError(
      400,
      `${providerConfig.id} input must have up to ${MAX_INPUT_BYTES} bytes`
    );
  }
  // With only a language, Google picks the voice.
  const language = textField(body.language);
  const name = textField(body.voice) ?? (language ? undefined : providerConfig.defaultVoice);
  const payload = {
    input: { text },
    // A voice name starts with its language: pt-BR-Neural2-A.
    voice: { languageCode: name?.split("-").slice(0, 2).join("-") ?? language, name },
    audioConfig: {
      audioEncoding: ENCODINGS[format],
      speakingRate: speechSpeed(request, 0.25, 2),
    },
  };
  const res = await postJson(request, payload, { headers: await serviceAccountHeaders(token) });
  if (!res.ok) return upstreamErrorResponse(res, await res.text());
  const { audioContent } = await res.json();
  const audio = Buffer.from(audioContent ?? "", "base64");
  // LINEAR16 comes as a WAV file, and PCM is that file without its header.
  const plain = format === "pcm" ? normalizeAudioOutput(audio, undefined, format).audio : audio;
  return wholeSpeech(request, plain, format);
});
