import { z } from "zod";
import { extractImageInputs } from "../imageGeneration/imagePayload.ts";
import { KieMediaError, readKieOptions, resolveKieSourceLinks } from "./source.ts";

interface KieVideoSpec {
  /** KIE's own name and fixed fields, when they differ from OmniRoute's catalog id. */
  upstream?: { model: string; input: Record<string, unknown> };
  /** The page also covers a request without a photo, so that request follows this entry too. */
  photoOptional?: true;
  maxPhotos: number;
  /** The second photo is the closing frame. Otherwise every photo is a plain reference. */
  lastFrame?: true;
  /** Put the photo links, and what must travel with them, in the model's own fields. */
  place: (links: string[]) => Record<string, unknown>;
  /** `duration`, `aspect_ratio` and `sound` of the request, in the type the model documents. */
  settings: z.ZodType<Record<string, unknown>>;
  /** Options a caller may set through `input`. */
  options: z.ZodType<Record<string, unknown>>;
}

/** Limit stated on every one of these pages that states one. */
const MAX_PHOTO_MIB = 10;

const seconds = (min: number, max: number) => z.coerce.number().int().min(min).max(max);
const seed = z.number().int().min(0).max(2147483647).optional();

/**
 * How each KIE video model takes a source photo, from its page under https://docs.kie.ai/market
 * (2026-12-30). An option with a default is required by the page, and the default is its cheapest
 * value. Left as they were: Seedance 2 and Sora 2 (no page).
 */
const KIE_VIDEO_SPECS: ReadonlyMap<string, KieVideoSpec> = new Map<string, KieVideoSpec>([
  [
    "kling-3.0/video",
    {
      maxPhotos: 2,
      lastFrame: true,
      place: (links) => ({ image_urls: links, multi_shots: false }),
      settings: z.object({
        duration: seconds(3, 15).default(5).transform(String),
        aspect_ratio: z.enum(["16:9", "9:16", "1:1"]).optional(),
        sound: z.boolean(),
      }),
      options: z.strictObject({ mode: z.enum(["std", "pro", "4K"]).default("std") }),
    },
  ],
  [
    "grok-imagine/image-to-video",
    {
      maxPhotos: 7,
      place: (links) => ({ image_urls: links }),
      settings: z.object({
        duration: seconds(6, 30).transform(String).optional(),
        aspect_ratio: z.enum(["2:3", "3:2", "1:1", "16:9", "9:16"]).optional(),
      }),
      options: z.strictObject({
        // The page also lists "spicy", which it refuses for photos that come from outside KIE.
        mode: z.enum(["fun", "normal"]).optional(),
        resolution: z.enum(["480p", "720p", "1080p"]).optional(),
      }),
    },
  ],
  [
    "happyhorse/image-to-video",
    {
      maxPhotos: 1,
      place: (links) => ({ image_urls: links }),
      settings: z.object({ duration: seconds(3, 15).optional() }),
      options: z.strictObject({ resolution: z.enum(["720p", "1080p"]).optional(), seed }),
    },
  ],
  [
    "hailuo/2-3-image-to-video-pro",
    {
      maxPhotos: 1,
      place: (links) => ({ image_url: links[0] }),
      settings: z.object({
        duration: z.coerce
          .number()
          .refine((value) => value === 6 || value === 10)
          .default(6)
          .transform(String),
      }),
      options: z.strictObject({ resolution: z.enum(["768P", "1080P"]).default("768P") }),
    },
  ],
  [
    "wan/2-7-image-to-video",
    {
      maxPhotos: 2,
      lastFrame: true,
      place: ([first, last]) => ({
        first_frame_url: first,
        ...(last ? { last_frame_url: last } : {}),
      }),
      settings: z.object({ duration: seconds(2, 15).optional() }),
      options: z.strictObject({
        resolution: z.enum(["720p", "1080p"]).optional(),
        negative_prompt: z.string().max(500).optional(),
        prompt_extend: z.boolean().optional(),
        seed,
      }),
    },
  ],
  // https://docs.kie.ai/veo3-api/generate-veo-3-video (2026-12-31)
  [
    "veo/veo-3-1-lite",
    {
      upstream: { model: "veo-3-1", input: { model: "veo3_lite" } },
      photoOptional: true,
      maxPhotos: 2,
      lastFrame: true,
      place: (links) =>
        links.length > 0
          ? { image_urls: links, generation_type: "FIRST_AND_LAST_FRAMES_2_VIDEO" }
          : {},
      settings: z.object({
        duration: z.coerce
          .number()
          .refine((value) => value === 4 || value === 6 || value === 8)
          .optional(),
        aspect_ratio: z.enum(["16:9", "9:16", "Auto"]).optional(),
      }),
      options: z.strictObject({
        resolution: z.enum(["720p", "1080p", "4k"]).optional(),
        enable_translation: z.boolean().optional(),
        watermark: z.string().optional(),
      }),
    },
  ],
]);

/** Veo 3.1 tiers KIE closed on 2026-12-09, by the catalog id a saved combo may still name. */
const CLOSED_VEO_TIERS: ReadonlySet<string> = new Set(["veo/veo-3-1", "veo/veo-3-1-fast"]);

const FIRST_FRAME_FIELDS = ["first_frame_url", "first_frame", "first_frame_image"];
const LAST_FRAME_FIELDS = ["last_frame_url", "last_frame", "last_frame_image", "end_image"];

function readFrame(body: Record<string, unknown>, fields: string[]): string | null {
  for (const field of fields) {
    const value = body[field];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

interface KieVideoPhotos {
  opening: string[];
  last: string | null;
}

/** Every photo of the request, in order: the named first frame, then the unnamed ones. */
function collectPhotos(body: Record<string, unknown>): KieVideoPhotos {
  const first = readFrame(body, FIRST_FRAME_FIELDS);
  const last = readFrame(body, LAST_FRAME_FIELDS);
  const photos = extractImageInputs(body).imageUrls.filter((link: string) => link !== first);
  const unnamed = photos.filter((link: string) => link !== last);
  if (first) return { opening: [first, ...unnamed], last };
  // The same photo may open and close the video.
  return { opening: unnamed.length > 0 ? unnamed : photos, last };
}

function orderPhotos(spec: KieVideoSpec, { opening, last }: KieVideoPhotos, model: string) {
  if (last && !spec.lastFrame) {
    throw new KieMediaError(`KIE model ${model} does not accept a last frame`);
  }
  if (last && opening.length === 0) {
    throw new KieMediaError(`KIE model ${model} needs a first frame before the last one`);
  }
  const photos = last ? [...opening, last] : opening;
  if (photos.length > spec.maxPhotos) {
    throw new KieMediaError(`KIE model ${model} accepts at most ${spec.maxPhotos} source photos`);
  }
  return photos;
}

/** The request KIE video models have always received. It carries no media. */
function textInput(body: Record<string, unknown>, prompt: string): Record<string, unknown> {
  return {
    prompt,
    duration: body.duration ? String(body.duration) : "5",
    aspect_ratio: typeof body.aspect_ratio === "string" ? body.aspect_ratio : "16:9",
    sound: body.sound === true,
  };
}

/**
 * Build the `model` and `input` of a KIE video task. Except for Veo 3.1 Lite, a request without
 * a photo, or for a model with no documented photo field, is byte for byte what it was. Throws
 * KieMediaError on a refusal.
 */
export async function buildKieVideoPayload({
  model,
  prompt,
  body,
  token,
  signal,
}: {
  model: string;
  prompt: string;
  body: Record<string, unknown>;
  token: string;
  signal?: AbortSignal | null;
}): Promise<{ model: string; input: Record<string, unknown> }> {
  if (CLOSED_VEO_TIERS.has(model)) {
    throw new KieMediaError(
      `KIE stopped offering kie/${model} on 2026-12-09. Use kie/veo/veo-3-1-lite instead`
    );
  }
  const spec = KIE_VIDEO_SPECS.get(model);
  const received = collectPhotos(body);
  const hasPhoto = received.opening.length > 0 || received.last !== null;
  if (!spec || (!hasPhoto && !spec.photoOptional)) {
    return { model, input: textInput(body, prompt) };
  }

  const photos = orderPhotos(spec, received, model);
  const options = readKieOptions(spec.options, body.input, model, "input");
  const settings = readKieOptions(
    spec.settings,
    {
      duration: body.duration || undefined,
      aspect_ratio: body.aspect_ratio ?? undefined,
      sound: body.sound === true,
    },
    model,
    "settings"
  );
  const links = await resolveKieSourceLinks(photos, { token, signal, maxPhotoMib: MAX_PHOTO_MIB });
  return {
    model: spec.upstream?.model ?? model,
    input: { ...options, ...settings, ...spec.upstream?.input, prompt, ...spec.place(links) },
  };
}
