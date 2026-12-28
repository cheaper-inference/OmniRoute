/**
 * OpenRouter image-generation model catalog.
 *
 * Extracted out of imageRegistryData.ts so the catalog lives in its own semantic
 * module, following the same pattern as the other provider registries. Models
 * mirror OpenRouter's public `GET https://openrouter.ai/api/v1/images/models`
 * catalog (captured 2026-12-28). Missing entries made `/v1/images/generations`
 * and `/v1/images/edits` combo projection drop valid OpenRouter targets before
 * dispatch. Krea K3 Edit, Recraft V4 Styles, and Recraft Remove Background are
 * edit-only (they require a reference image). Entries without inputModalities are
 * text-only in OpenRouter's catalog (the registry default). `chatCapable` marks the
 * models added here whose `architecture.output_modalities` also has text: they keep
 * answering on the chat endpoint.
 */
import type { ImageModelEntry } from "../../../imageRegistryData.ts";

export const OPENROUTER_IMAGE_MODELS: ImageModelEntry[] = [
  {
    id: "openai/gpt-5.4-image-2",
    name: "GPT-5.4 Image 2 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "openai/gpt-5-image-mini",
    name: "GPT Image 1 Mini (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "google/gemini-3.1-flash-image-preview",
    name: "Nano Banana 2 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "google/gemini-nano-banana-2.1",
    name: "Nano Banana 2.1 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "google/gemini-nano-banana-3",
    name: "Nano Banana 3 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "google/gemini-3-pro-image-preview",
    name: "Nano Banana Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "krea/k3-edit",
    name: "Krea K3 Edit (via OpenRouter)",
    inputModalities: ["text", "image"],
    imageRequired: true,
    editOnly: true,
    description: "Image editing only. Requires a reference image.",
  },
  {
    id: "black-forest-labs/flux.2-max",
    name: "FLUX.2 Max (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "black-forest-labs/flux.2-pro",
    name: "FLUX.2 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "black-forest-labs/flux.2-flex",
    name: "FLUX.2 Flex (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "openai/gpt-image-2.5-sunburst",
    name: "GPT Image 2.5 Sunburst (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "openai/gpt-image-2.5-flare",
    name: "GPT Image 2.5 Flare (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "openai/gpt-image-2.6-sunburst",
    name: "GPT Image 2.6 Sunburst (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "microsoft/mai-image-2.6",
    name: "MAI Image 2.6 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "microsoft/mai-image-2.6-flash",
    name: "MAI Image 2.6 Flash (via OpenRouter)",
    inputModalities: ["text", "image"],
  },

  // Additional OpenRouter image models from the public image catalog.
  {
    id: "black-forest-labs/flux-3-1-image",
    name: "FLUX 3.1 Image (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "black-forest-labs/flux-3-image",
    name: "FLUX 3 Image (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "black-forest-labs/flux-3-image-klein",
    name: "FLUX 3 Image Klein (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "black-forest-labs/flux.2-klein-4b",
    name: "FLUX.2 Klein 4B (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "bytedance-seed/seedream-4.5",
    name: "Seedream 4.5 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "bytedance-seed/seedream-5-0-flash",
    name: "Seedream 5.0 Flash (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "bytedance-seed/seedream-5-0-lite",
    name: "Seedream 5.0 Lite (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "bytedance-seed/seedream-5-0-pro",
    name: "Seedream 5.0 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "bytedance-seed/seedream-5-5",
    name: "Seedream 5.5 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "google/gemini-2.5-flash-image",
    name: "Nano Banana (Gemini 2.5 Flash Image) (via OpenRouter)",
    inputModalities: ["text", "image"],
    chatCapable: true,
  },
  {
    id: "google/gemini-3-pro-image",
    name: "Nano Banana Pro (Gemini 3 Pro Image) (via OpenRouter)",
    inputModalities: ["text", "image"],
    chatCapable: true,
  },
  {
    id: "google/gemini-3.1-flash-image",
    name: "Nano Banana 2 (Gemini 3.1 Flash Image) (via OpenRouter)",
    inputModalities: ["text", "image"],
    chatCapable: true,
  },
  {
    id: "google/gemini-3.1-flash-lite-image",
    name: "Nano Banana 2 Lite (Gemini 3.1 Flash Lite Image) (via OpenRouter)",
    inputModalities: ["text", "image"],
    chatCapable: true,
  },
  {
    id: "krea/krea-2-large",
    name: "Krea 2 Large (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "krea/krea-2-medium",
    name: "Krea 2 Medium (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "krea/krea-2-medium-turbo",
    name: "Krea 2 Medium Turbo (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "meta/muse-image",
    name: "Muse Image (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "meta/muse-image-2",
    name: "Muse Image 2 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "microsoft/mai-image-2.7",
    name: "MAI-Image-2.7 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "microsoft/mai-image-2.7-flash",
    name: "MAI-Image-2.7 Flash (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "minimax/minimax-h3-image",
    name: "MiniMax H3 Image (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "minimax/minimax-h3-image-highspeed",
    name: "MiniMax H3 Image Highspeed (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "openai/gpt-image-2",
    name: "GPT Image 2 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "openai/gpt-image-2.6-flare",
    name: "GPT Image 2.6 Flare (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "qwen/qwen-image-2.1-pro",
    name: "Qwen Image 2.1 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "qwen/qwen-image-2.1-turbo",
    name: "Qwen Image 2.1 Turbo (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "qwen/qwen-image-3",
    name: "Qwen Image 3 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "qwen/qwen-image-3-pro",
    name: "Qwen Image 3 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  { id: "recraft/recraft-v2", name: "Recraft V2 (via OpenRouter)" },
  {
    id: "recraft/recraft-v3",
    name: "Recraft V3 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4",
    name: "Recraft V4 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4-pro",
    name: "Recraft V4 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4-pro-vector",
    name: "Recraft V4 Pro Vector (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4-styles",
    name: "Recraft V4 Styles (via OpenRouter)",
    inputModalities: ["text", "image"],
    imageRequired: true,
    editOnly: true,
  },
  {
    id: "recraft/recraft-v4-styles-pro",
    name: "Recraft V4 Styles Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
    imageRequired: true,
    editOnly: true,
  },
  {
    id: "recraft/recraft-v4-styles-pro-vector",
    name: "Recraft V4 Styles Pro Vector (via OpenRouter)",
    inputModalities: ["text", "image"],
    imageRequired: true,
    editOnly: true,
  },
  {
    id: "recraft/recraft-v4-styles-vector",
    name: "Recraft V4 Styles Vector (via OpenRouter)",
    inputModalities: ["text", "image"],
    imageRequired: true,
    editOnly: true,
  },
  {
    id: "recraft/recraft-v4-vector",
    name: "Recraft V4 Vector (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4.1",
    name: "Recraft V4.1 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  { id: "recraft/recraft-v4.1-flash", name: "Recraft V4.1 Flash (via OpenRouter)" },
  { id: "recraft/recraft-v4.1-flash-v2", name: "Recraft V4.1 Flash V2 (via OpenRouter)" },
  {
    id: "recraft/recraft-v4.1-pro",
    name: "Recraft V4.1 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4.1-pro-vector",
    name: "Recraft V4.1 Pro Vector (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4.1-utility",
    name: "Recraft V4.1 Utility (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4.1-utility-pro",
    name: "Recraft V4.1 Utility Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/recraft-v4.1-vector",
    name: "Recraft V4.1 Vector (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "recraft/remove-background",
    name: "Remove Background (via OpenRouter)",
    inputModalities: ["image"],
    editOnly: true,
  },
  {
    id: "sourceful/riverflow-v2-fast",
    name: "Riverflow V2 Fast (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "sourceful/riverflow-v2-pro",
    name: "Riverflow V2 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "sourceful/riverflow-v2.5-fast",
    name: "Riverflow V2.5 Fast (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "sourceful/riverflow-v2.5-pro",
    name: "Riverflow V2.5 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "sourceful/riverflow-v2.6-pro",
    name: "Riverflow V2.6 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "sourceful/riverflow-v2.7-pro",
    name: "Riverflow V2.7 Pro (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  {
    id: "tencent/hy-image-v3.5-preview",
    name: "Hy Image 3.5 Preview (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
  { id: "tencent/hy-world-2.1-panorama", name: "HY-World 2.1 Panorama (via OpenRouter)" },
  {
    id: "x-ai/grok-imagine-image-2.0",
    name: "Grok Imagine Image 2.0 (via OpenRouter)",
    inputModalities: ["text", "image"],
  },
];
