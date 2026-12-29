import { z } from "zod";

import type { VideoJobResult } from "./job.ts";
import {
  firstImage,
  runVideoTask,
  videoFailure,
  type JsonObject,
  type VideoTaskArgs,
  type VideoTaskState,
} from "./videoTask.ts";

const requestSchema = z.object({
  prompt: z.string().trim().min(1).max(2000),
  durationSec: z.coerce.number().int().positive().optional(),
  aspectRatio: z.enum(["16:9", "9:16", "1:1", "4:5", "21:9"]).optional(),
  // Varosity downloads the image itself, so a data URL cannot work.
  referenceImageUrl: z.url({ protocol: /^https?$/ }).optional(),
});

function readState({ status, code, outputUrl, error }: JsonObject): VideoTaskState {
  if (status === "succeeded") return { state: "done", url: outputUrl };
  // Without a balance the job stays queued or rendering, and only the code tells.
  if (code === "insufficient_credits") {
    return { state: "failed", status: 402, error: "Varosity has no credits left for this video" };
  }
  if (status === "failed" || status === "canceled") {
    const reason = error || "no error message";
    return { state: "failed", status: 502, error: `Varosity video job ${status}: ${reason}` };
  }
  return { state: "pending" };
}

/** Varosity: video/generate, then jobs/{id}. Some models answer with the finished video at once. */
export async function handleVarosityVideoGeneration(args: VideoTaskArgs): Promise<VideoJobResult> {
  const { model, providerConfig, body } = args;
  const parsed = requestSchema.safeParse({
    prompt: body.prompt,
    durationSec: body.duration,
    aspectRatio: body.aspect_ratio ?? body.aspectRatio,
    referenceImageUrl: firstImage(body),
  });
  if (!parsed.success) {
    const [{ path, message }] = parsed.error.issues;
    return videoFailure(400, `Varosity ${path.join(".")}: ${message}`);
  }

  const { baseUrl } = providerConfig;
  return runVideoTask(args, {
    name: "Varosity",
    authScheme: "Bearer",
    createUrl: `${baseUrl}/video/generate`,
    request: { modelId: model, ...parsed.data },
    idField: "jobId",
    errorField: "error",
    pollUrl: (id) => `${baseUrl}/jobs/${id}`,
    readState,
  });
}
