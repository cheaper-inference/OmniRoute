/**
 * KIE Market source-media contract per upstream model id.
 *
 * KIE does not use one field name for reference pictures: every Market model
 * documents its own `input.*` key, its shape (string or array) and its limit.
 * Each entry below is copied from that model's OpenAPI block on docs.kie.ai
 * (fetched 2026-12-04); a model that is not listed gets no source media, so
 * nothing is ever sent under a guessed key.
 *
 * Keys are KIE upstream model ids (after `resolveKieMarketUpstreamModelId`
 * for images, after `resolveKieVideoUpstreamModelId` for video).
 */

export interface KieMediaField {
  /** `input.*` key KIE documents for this media. */
  field: string;
  /** "string" sends the first URL only; "array" sends up to `max`. */
  shape: "string" | "array";
  max?: number;
}

export interface KieMediaContract {
  /** Source / reference pictures (or the first frame for image-to-video). */
  images?: KieMediaField;
  /** Last frame, when the model documents a separate field for it. */
  lastFrame?: KieMediaField;
  /** Edit mask. */
  mask?: KieMediaField;
  /** Reference or source video. */
  videos?: KieMediaField;
  /** Reference or driving audio. */
  audio?: KieMediaField;
  /** Docs page the contract was read from. */
  doc: string;
}

const arr = (field: string, max: number): KieMediaField => ({ field, shape: "array", max });
const str = (field: string): KieMediaField => ({ field, shape: "string" });

export const KIE_IMAGE_MEDIA_CONTRACTS: ReadonlyMap<string, KieMediaContract> = new Map([
  [
    "seedream/4.5-edit",
    { images: arr("image_urls", 14), doc: "https://docs.kie.ai/market/seedream/4-5-edit" },
  ],
  [
    "seedream/5-lite-image-to-image",
    {
      images: arr("image_urls", 14),
      doc: "https://docs.kie.ai/market/seedream-5-lite-image-to-image",
    },
  ],
  [
    "google/nano-banana-edit",
    { images: arr("image_urls", 10), doc: "https://docs.kie.ai/market/google/nano-banana-edit" },
  ],
  [
    "nano-banana-2",
    { images: arr("image_input", 10), doc: "https://docs.kie.ai/market/google/nanobanana2" },
  ],
  [
    "nano-banana-pro",
    { images: arr("image_input", 8), doc: "https://docs.kie.ai/market/google/pro-image-to-image" },
  ],
  [
    "flux-2/pro-image-to-image",
    { images: arr("input_urls", 8), doc: "https://docs.kie.ai/market/flux2/pro-image-to-image" },
  ],
  [
    "flux-2/flex-image-to-image",
    { images: arr("input_urls", 8), doc: "https://docs.kie.ai/market/flux2/flex-image-to-image" },
  ],
  [
    "grok-imagine/image-to-image",
    {
      images: arr("image_urls", 5),
      doc: "https://docs.kie.ai/market/grok-imagine/image-to-image",
    },
  ],
  [
    "gpt-image/1.5-image-to-image",
    {
      images: arr("input_urls", 16),
      doc: "https://docs.kie.ai/market/gpt-image/1-5-image-to-image",
    },
  ],
  [
    "gpt-image-2-image-to-image",
    {
      images: arr("input_urls", 16),
      doc: "https://docs.kie.ai/market/gpt/gpt-image-2-image-to-image",
    },
  ],
  [
    "ideogram/v3-edit",
    {
      images: str("image_url"),
      mask: str("mask_url"),
      doc: "https://docs.kie.ai/market/ideogram/v3-edit",
    },
  ],
  [
    "ideogram/v3-remix",
    { images: str("image_url"), doc: "https://docs.kie.ai/market/ideogram/v3-remix" },
  ],
  [
    "qwen/image-to-image",
    { images: str("image_url"), doc: "https://docs.kie.ai/market/qwen/image-to-image" },
  ],
  [
    "qwen/image-edit",
    { images: str("image_url"), doc: "https://docs.kie.ai/market/qwen/image-edit" },
  ],
  // qwen2/image-edit names its array `image_url` (singular) — as documented.
  [
    "qwen2/image-edit",
    { images: arr("image_url", 3), doc: "https://docs.kie.ai/market/qwen2/image-edit" },
  ],
  [
    "wan/2-7-image",
    { images: arr("input_urls", 9), doc: "https://docs.kie.ai/market/wan/2-7-image" },
  ],
  [
    "wan/2-7-image-pro",
    { images: arr("input_urls", 9), doc: "https://docs.kie.ai/market/wan/2-7-image-pro" },
  ],
]);

export const KIE_VIDEO_MEDIA_CONTRACTS: ReadonlyMap<string, KieMediaContract> = new Map([
  [
    "grok-imagine/image-to-video",
    {
      images: arr("image_urls", 7),
      doc: "https://docs.kie.ai/market/grok-imagine/image-to-video",
    },
  ],
  [
    "happyhorse/image-to-video",
    { images: arr("image_urls", 1), doc: "https://docs.kie.ai/market/happyhorse/image-to-video" },
  ],
  // Kling 3.0: image_urls[0] is the first frame, image_urls[1] the optional last frame.
  [
    "kling-3.0/video",
    { images: arr("image_urls", 2), doc: "https://docs.kie.ai/market/kling/kling-3-0" },
  ],
  [
    "hailuo/2-3-image-to-video-pro",
    {
      images: str("image_url"),
      doc: "https://docs.kie.ai/market/hailuo/2-3-image-to-video-pro",
    },
  ],
  [
    "wan/2-7-image-to-video",
    {
      images: str("first_frame_url"),
      lastFrame: str("last_frame_url"),
      videos: str("first_clip_url"),
      audio: str("driving_audio_url"),
      doc: "https://docs.kie.ai/market/wan/2-7-image-to-video",
    },
  ],
  [
    "wan/2-7-text-to-video",
    { audio: str("audio_url"), doc: "https://docs.kie.ai/market/wan/2-7-text-to-video" },
  ],
  [
    "bytedance/seedance-2",
    {
      images: str("first_frame_url"),
      lastFrame: str("last_frame_url"),
      videos: arr("reference_video_urls", 3),
      audio: arr("reference_audio_urls", 3),
      doc: "https://docs.kie.ai/market/bytedance/seedance-2",
    },
  ],
  // Veo 3.1: image_urls is 1 (first) or 2 (first + last) frames in
  // FIRST_AND_LAST_FRAMES_2_VIDEO mode.
  [
    "veo-3-1",
    { images: arr("image_urls", 2), doc: "https://docs.kie.ai/veo3-api/generate-veo-3-video" },
  ],
]);

/**
 * Veo 3.1 is one Market model (`veo-3-1`) whose tier is `input.model`
 * (docs.kie.ai/veo3-api/generate-veo-3-video): `veo3` is Quality, `veo3_fast` Fast.
 */
export const KIE_VIDEO_UPSTREAM_MODELS: ReadonlyMap<
  string,
  { model: string; input?: Record<string, unknown> }
> = new Map([
  ["veo/veo-3-1", { model: "veo-3-1", input: { model: "veo3" } }],
  ["veo/veo-3-1-fast", { model: "veo-3-1", input: { model: "veo3_fast" } }],
]);

export function resolveKieVideoUpstreamModel(publicModelId: string): {
  model: string;
  input?: Record<string, unknown>;
} {
  return KIE_VIDEO_UPSTREAM_MODELS.get(publicModelId) ?? { model: publicModelId };
}

/**
 * Which of the generic video options each Market model documents, and in what
 * form (docs.kie.ai, fetched 2026-12-04). KIE rejects keys a model does not
 * take (Wan 2.7 I2V answers 422 "ratio is not supported for image-to-video"),
 * so an option is only sent where the model's page lists it.
 *
 * - `duration`: the documented JSON type; `durationDefault` is sent only when
 *   the field is required and has no documented default.
 * - `aspectField` / `soundField`: the documented key, if any.
 * - `required`: documented required fields without a documented default, set
 *   to the first documented value (callers override them through `input`).
 *
 * Models without an entry keep the original request shape.
 */
export interface KieVideoOptionContract {
  duration?: "string" | "integer";
  durationDefault?: string | number;
  aspectField?: "aspect_ratio" | "ratio";
  soundField?: "sound" | "generate_audio";
  required?: Record<string, unknown>;
}

export const KIE_VIDEO_OPTION_CONTRACTS: ReadonlyMap<string, KieVideoOptionContract> = new Map<
  string,
  KieVideoOptionContract
>([
  ["grok-imagine/image-to-video", { duration: "string", aspectField: "aspect_ratio" }],
  ["grok-imagine/text-to-video", { duration: "integer", aspectField: "aspect_ratio" }],
  ["happyhorse/image-to-video", { duration: "integer" }],
  ["happyhorse/text-to-video", { duration: "integer", aspectField: "aspect_ratio" }],
  [
    "kling-3.0/video",
    {
      duration: "string",
      durationDefault: "5",
      aspectField: "aspect_ratio",
      soundField: "sound",
      required: { mode: "std", multi_shots: false },
    },
  ],
  [
    "hailuo/2-3-image-to-video-pro",
    { duration: "string", durationDefault: "6", required: { resolution: "768P" } },
  ],
  ["hailuo/02-text-to-video-pro", {}],
  ["wan/2-7-image-to-video", { duration: "integer" }],
  ["wan/2-7-text-to-video", { duration: "integer", aspectField: "ratio" }],
  [
    "bytedance/seedance-2",
    { duration: "integer", aspectField: "aspect_ratio", soundField: "generate_audio" },
  ],
  ["veo-3-1", { duration: "integer", aspectField: "aspect_ratio" }],
]);
