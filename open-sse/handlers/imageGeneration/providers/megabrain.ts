// MegaBrain (getmegabrain.com) image generation.
// Family: megabrain | Provider: megabrain
//
// Queue API shared with video and speech (../../mediaGeneration/megabrain.ts): the request is
// mapped onto the model's own parameters from MegaBrain's catalog; input images go as URLs or
// data URIs. Paid from the account's MegaBrain credits.

import { megabrainFailure, runMegabrainJob } from "../../mediaGeneration/megabrain.ts";
import {
  extractImageInputs,
  normalizeProviderImagePayload,
  saveImageErrorResult,
  saveImageSuccessResult,
} from "../../imageGeneration.ts";
import { clampPollIntervalMs, clampPollTimeoutMs } from "../../../utils/pollBounds.ts";

export async function handleMegabrainImageGeneration({
  model,
  provider,
  body,
  credentials,
  log,
  signal = null,
}) {
  const startTime = Date.now();
  let requestBody: Record<string, unknown> = { model, prompt: body?.prompt };
  const fail = (status: number, error: string) =>
    saveImageErrorResult({ provider, model, status, startTime, error, requestBody });

  try {
    log?.info?.("IMAGE", `${provider}/${model} (megabrain) | submitting`);
    const result = await runMegabrainJob({
      model,
      body,
      images: { start: extractImageInputs(body).imageUrls },
      credentials,
      timeoutMs: clampPollTimeoutMs(body.timeout_ms, 300_000),
      pollIntervalMs: clampPollIntervalMs(body.poll_interval_ms, 2000),
      log,
      signal,
    });
    if (result.input) requestBody = { model, ...result.input };
    if (result.ok === false) return fail(result.status, result.error);

    const images = await normalizeProviderImagePayload(
      { images: result.urls.map((url) => ({ url })) },
      body,
      log,
      "url"
    );
    return saveImageSuccessResult({
      provider,
      model,
      startTime,
      requestBody,
      responseBody: { request_id: result.requestId, images_count: images.length },
      images,
    });
  } catch (err) {
    const failure = megabrainFailure(err, signal);
    log?.error?.("IMAGE", `${provider} error: ${failure.error}`);
    return fail(failure.status, failure.error);
  }
}
