import {
  AudioAdapterError,
  audioAdapter,
  base64File,
  postJson,
  refuseSubtitles,
  textField,
  transcriptResponse,
  type TranscriptionRequest,
} from "../utils/audioAdapter.ts";
import { upstreamErrorResponse } from "../utils/audioResponse.ts";
import { serviceAccountHeaders } from "./googleCloudTts.ts";

const OGG_OPUS = { encoding: "OGG_OPUS", sampleRateHertz: 48_000 };
// WAV and FLAC files describe themselves. For the others, the codec fixes the sample rate.
const CODECS: Record<string, { encoding: string; sampleRateHertz: number }> = {
  ogg: OGG_OPUS,
  opus: OGG_OPUS,
  webm: { encoding: "WEBM_OPUS", sampleRateHertz: 48_000 },
  amr: { encoding: "AMR", sampleRateHertz: 8_000 },
  awb: { encoding: "AMR_WB", sampleRateHertz: 16_000 },
};

/** The kind of audio by its file extension, or by its MIME type when the name does not tell. */
function audioFormat({ providerConfig, file }: TranscriptionRequest): string {
  const { id, supportedFormats = [] } = providerConfig;
  const extension = String(file.name).split(".").pop();
  const subtype = file.type.split(";")[0].replace(/^\w+\/(?:x-)?/, "");
  const format = [extension, subtype]
    .map((value) => value.toLowerCase())
    .find((value) => supportedFormats.includes(value));
  if (!format) {
    throw new AudioAdapterError(400, `${id} audio must be one of: ${supportedFormats.join(", ")}`);
  }
  return format;
}

/** Google needs a region, so a bare language gets its most common one: "pt" is "pt-BR". */
function languageWithRegion(language: string): string {
  if (!/^[a-z]{2,3}$/i.test(language)) return language;
  const { region } = new Intl.Locale(language).maximize();
  return region ? `${language}-${region}` : language;
}

/** Google Cloud Speech-to-Text v1, for about one minute of audio. */
export const handleGoogleCloudTranscription = audioAdapter(
  async (request: TranscriptionRequest) => {
    const { token, file, formData } = request;
    refuseSubtitles(request);
    const payload = {
      config: {
        ...CODECS[audioFormat(request)],
        languageCode: languageWithRegion(textField(formData.get("language")) ?? "en"),
        enableAutomaticPunctuation: true,
      },
      audio: { content: await base64File(file) },
    };
    const res = await postJson(request, payload, { headers: await serviceAccountHeaders(token) });
    if (!res.ok) return upstreamErrorResponse(res, await res.text());
    // Audio without speech has no results.
    const { results = [], totalBilledTime } = await res.json();
    const parts = results.map((result) => textField(result.alternatives?.[0]?.transcript));
    // The billed time comes as "15s".
    return transcriptResponse(parts.filter(Boolean).join(" "), Number.parseFloat(totalBilledTime));
  }
);
