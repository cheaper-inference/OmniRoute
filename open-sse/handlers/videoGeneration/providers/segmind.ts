// Segmind video-generation provider (#6656).
//
// Thin body-builder + response-formatter around the shared Segmind REST
// client (open-sse/utils/segmindClient.ts) — same wire shape as the image
// handler (imageGeneration/providers/segmind.ts): x-api-key auth, raw video
// bytes response (e.g. `video/mp4`) on success, no JSON envelope.

import {
  isSegmindFailure,
  segmindRequest,
  type SegmindRequestOptions,
} from "../../../utils/segmindClient.ts";

type SegmindVideoRequest = Pick<SegmindRequestOptions, "model" | "provider" | "log"> & {
  providerConfig: Pick<SegmindRequestOptions, "baseUrl">;
  body: Record<string, unknown>;
  credentials?: { apiKey?: string; accessToken?: string } | null;
};

type SegmindVideoBody = {
  prompt: string;
  negative_prompt?: string;
  seed?: number;
  duration?: number;
  aspect_ratio?: string;
};

type SegmindVideoResult =
  | { success: true; data: { created: number; data: { b64_json: string; format: "mp4" }[] } }
  | { success: false; status: number; error: string };

function buildSegmindVideoBody(body: Record<string, unknown>, prompt: string) {
  const upstreamBody: SegmindVideoBody = { prompt };
  if (typeof body.negative_prompt === "string") upstreamBody.negative_prompt = body.negative_prompt;
  if (typeof body.seed === "number") upstreamBody.seed = body.seed;
  if (body.duration != null) upstreamBody.duration = Number(body.duration);
  if (typeof body.aspect_ratio === "string") upstreamBody.aspect_ratio = body.aspect_ratio;
  return upstreamBody;
}

export async function handleSegmindVideoGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
}: SegmindVideoRequest): Promise<SegmindVideoResult> {
  const token = credentials?.apiKey || credentials?.accessToken || "";
  const prompt = typeof body.prompt === "string" ? body.prompt : String(body.prompt ?? "");
  const upstreamBody = buildSegmindVideoBody(body, prompt);

  if (log) {
    log.info("VIDEO", `${provider}/${model} (segmind) | prompt: "${prompt.slice(0, 60)}..."`);
  }

  const result = await segmindRequest({
    baseUrl: providerConfig.baseUrl,
    model,
    token,
    upstreamBody,
    callLogPath: "/v1/videos/generations",
    provider,
    scope: "VIDEO",
    log,
  });

  if (isSegmindFailure(result)) {
    return { success: false, status: result.status, error: result.error };
  }

  return {
    success: true,
    data: {
      created: Math.floor(Date.now() / 1000),
      data: [{ b64_json: result.buffer.toString("base64"), format: "mp4" }],
    },
  };
}
