/**
 * MegaBrain (getmegabrain.com) text-to-speech: the OpenAI `input` becomes the model's `text`
 * (or a one-speaker script for Gemini TTS), `voice` is sent where the model takes that voice,
 * and the finished file is streamed back. Queue API shared with images and video
 * (./mediaGeneration/megabrain.ts). Paid from the account's MegaBrain credits.
 */

import { audioStreamResponse } from "../utils/audioResponse.ts";
import { errorResponse } from "../utils/error.ts";
import { megabrainFailure, runMegabrainJob } from "./mediaGeneration/megabrain.ts";
import { clampPollIntervalMs, clampPollTimeoutMs } from "../utils/pollBounds.ts";

export async function handleMegabrainSpeech({
  body,
  modelId,
  credentials,
  signal = null,
}: {
  providerConfig?: { baseUrl: string };
  body: Record<string, unknown>;
  modelId: string;
  credentials: unknown;
  signal?: AbortSignal | null;
}): Promise<Response> {
  const text = typeof body.input === "string" ? body.input.trim() : "";
  if (!text) return errorResponse(400, "input is required");

  try {
    const result = await runMegabrainJob({
      model: modelId,
      body,
      credentials,
      timeoutMs: clampPollTimeoutMs(body.timeout_ms, 180_000),
      pollIntervalMs: clampPollIntervalMs(body.poll_interval_ms, 2000),
      signal,
    });
    if (result.ok === false) return errorResponse(result.status, result.error);
    return audioStreamResponse(await fetch(result.urls[0], { signal: signal ?? undefined }));
  } catch (err) {
    const failure = megabrainFailure(err, signal);
    return errorResponse(failure.status, failure.error);
  }
}
