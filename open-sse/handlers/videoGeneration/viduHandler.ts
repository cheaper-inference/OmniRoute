import { z } from "zod";

import { isJsonObject } from "../../utils/kieTask.ts";
import type { VideoJobResult } from "./job.ts";
import {
  firstImage,
  runVideoTask,
  videoFailure,
  type JsonObject,
  type VideoTaskArgs,
  type VideoTaskState,
} from "./videoTask.ts";

const RESOLUTIONS = ["540p", "720p", "1080p"];

function requestSchema(model: string, hasImage: boolean) {
  const isQ4 = model === "viduq4-preview";
  const prompt = z.string().trim().min(1);
  const duration = z.coerce.number().int().max(16);
  return z.object({
    prompt: hasImage ? prompt.optional() : prompt,
    duration: duration.min(isQ4 ? 3 : 1).optional(),
    resolution: z.enum(isQ4 ? [...RESOLUTIONS, "2K", "4K"] : RESOLUTIONS).optional(),
    aspect_ratio: z.enum(["16:9", "9:16", "3:4", "4:3", "1:1"]).optional(),
    audio: z.boolean().optional(),
    seed: z.number().int().optional(),
  });
}

function readState({ state, err_code, creations }: JsonObject): VideoTaskState {
  if (state === "success") {
    const video: unknown = Array.isArray(creations) ? creations[0] : null;
    return { state: "done", url: isJsonObject(video) ? video.url : undefined };
  }
  if (state === "failed") {
    const reason = err_code || "no error code";
    return { state: "failed", status: 502, error: `Vidu video task failed: ${reason}` };
  }
  return { state: "pending" };
}

/** Vidu: text2video or img2video, then tasks/{id}/creations. The result URL lasts 24 hours. */
export async function handleViduVideoGeneration(args: VideoTaskArgs): Promise<VideoJobResult> {
  const { model, providerConfig, body } = args;
  if (!providerConfig.models.some(({ id }) => id === model)) {
    return videoFailure(400, `Unsupported Vidu video model: ${model}`);
  }
  const image = firstImage(body);
  if (!image && model === "viduq3-pro-fast") {
    return videoFailure(400, "Vidu viduq3-pro-fast needs an image (image_url)");
  }
  const parsed = requestSchema(model, Boolean(image)).safeParse({
    ...body,
    // The image sets the frame, so only text2video takes an aspect ratio.
    aspect_ratio: image ? undefined : (body.aspect_ratio ?? body.aspectRatio),
  });
  if (!parsed.success) {
    const [{ path, message }] = parsed.error.issues;
    return videoFailure(400, `Vidu ${path.join(".")}: ${message}`);
  }

  const { baseUrl } = providerConfig;
  return runVideoTask(args, {
    name: "Vidu",
    authScheme: "Token",
    createUrl: `${baseUrl}/${image ? "img2video" : "text2video"}`,
    request: { model, ...parsed.data, ...(image ? { images: [image] } : {}) },
    idField: "task_id",
    errorField: "err_code",
    pollUrl: (id) => `${baseUrl}/tasks/${id}/creations`,
    readState,
  });
}
