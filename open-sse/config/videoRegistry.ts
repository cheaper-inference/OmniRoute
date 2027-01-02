/**
 * Video Generation Provider Registry
 *
 * Defines providers that support the /v1/videos/generations endpoint.
 * Supports local providers plus hosted task-based APIs such as Runway.
 */

import { parseModelFromRegistry } from "./registryUtils.ts";
import { GROK_BUILD_PROXY_BASE_URL } from "./grokBuild.ts";
import { RUNWAYML_SUPPORTED_VIDEO_MODELS } from "./runway.ts";
import { SEGMIND_VIDEO_MODELS } from "./providers/registry/segmind/videoModels.ts";
import { CHEAPERINFERENCE_VIDEO_PROVIDER } from "./providers/registry/cheaperinference/videoModels.ts";
import { toRegistryVideoModels } from "../services/adobeFireflyModels.ts";
import { toRegistryVideoModels as toSyntxVideoModels } from "../services/syntxMediaCatalog.ts";

interface VideoModel {
  id: string;
  name: string;
  isMarket?: boolean;
  supportedSizes?: string[];
  mediaCapabilities?: Record<string, unknown>;
  /** Override the provider-level job preset for this model. */
  jobPreset?: string;
}

/** A model the provider closed. Not advertised, but a saved combo or a request may still name it. */
interface RetiredVideoModel {
  id: string;
  closedOn: string;
  /** Catalog id to use instead. */
  replacement: string;
}

interface VideoProvider {
  id: string;
  alias?: string;
  baseUrl: string;
  statusUrl?: string;
  /** Provider file-retrieval endpoint (MiniMax returns a file_id, not a URL, on success). */
  filesUrl?: string;
  authType: string;
  authHeader: string;
  format: string;
  models: VideoModel[];
  retiredModels?: RetiredVideoModel[];
  // #10285 — set when a provider is registered (so parseVideoModel/getVideoProvider
  // still resolve it for a clear diagnostic) but must NOT be advertised as a working
  // model in /v1/models or getAllVideoModels(). Keep unsupportedReason short and
  // stable — handlers may surface it verbatim in the fail-fast error message.
  unsupported?: boolean;
  unsupportedReason?: string;
}

export const VIDEO_PROVIDERS: Record<string, VideoProvider> = {
  agnes: {
    id: "agnes",
    baseUrl: "https://apihub.agnes-ai.com",
    statusUrl: "https://apihub.agnes-ai.com/agnesapi",
    authType: "apikey",
    authHeader: "bearer",
    format: "agnes-video-job",
    models: [
      {
        id: "agnes-video-v2.0",
        name: "Agnes Video V2.0",
      },
      {
        id: "agnes-video-2.5-flash",
        name: "Agnes Video 2.5 Flash",
        jobPreset: "agnes-video-2.5-job",
      },
      {
        id: "agnes-video-2.5",
        name: "Agnes Video 2.5",
        jobPreset: "agnes-video-2.5-job",
      },
    ],
  },

  "qwen-cloud-token-plan": {
    id: "qwen-cloud-token-plan",
    alias: "qct",
    baseUrl: "https://token-plan.ap-southeast-1.maas.aliyuncs.com/api/v1",
    statusUrl: "https://token-plan.ap-southeast-1.maas.aliyuncs.com/api/v1/tasks",
    authType: "apikey",
    authHeader: "bearer",
    format: "dashscope-video",
    models: [
      { id: "happyhorse-1.1-i2v", name: "HappyHorse 1.1 I2V" },
      { id: "happyhorse-1.1-t2v", name: "HappyHorse 1.1 T2V" },
      { id: "happyhorse-1.1-r2v", name: "HappyHorse 1.1 R2V" },
    ],
  },

  "bailian-coding-plan": {
    id: "bailian-coding-plan",
    alias: "bcp",
    baseUrl: "https://coding-intl.dashscope.aliyuncs.com/api/v1",
    statusUrl: "https://coding-intl.dashscope.aliyuncs.com/api/v1/tasks",
    authType: "apikey",
    authHeader: "bearer",
    format: "dashscope-video",
    models: [
      { id: "happyhorse-1.1-i2v", name: "HappyHorse 1.1 I2V" },
      { id: "happyhorse-1.1-t2v", name: "HappyHorse 1.1 T2V" },
      { id: "happyhorse-1.1-r2v", name: "HappyHorse 1.1 R2V" },
    ],
  },

  vertex: {
    id: "vertex",
    baseUrl: "https://us-central1-aiplatform.googleapis.com/v1",
    authType: "apikey",
    authHeader: "bearer",
    format: "vertex-veo",
    // Vertex uses the GA `-001` ids; the Gemini-API `*-generate-preview` names 404 here.
    // Veo 3.1 is GA in us-central1 (the default region).
    models: [
      { id: "veo-3.1-generate-001", name: "Veo 3.1 (Vertex)" },
      { id: "veo-3.1-fast-generate-001", name: "Veo 3.1 Fast (Vertex)" },
      { id: "veo-3.0-generate-001", name: "Veo 3.0 (Vertex)" },
      { id: "veo-3.0-fast-generate-001", name: "Veo 3.0 Fast (Vertex)" },
      { id: "veo-2.0-generate-001", name: "Veo 2.0 (Vertex)" },
    ],
  },

  "gmi-serving": {
    id: "gmi-serving",
    baseUrl: "https://console.gmicloud.ai/api/v1/ie/requestqueue/apikey",
    authType: "apikey",
    authHeader: "bearer",
    format: "gmi-video-job",
    models: [
      { id: "kling-3.0-turbo-t2v", name: "Kling 3.0 Turbo T2V" },
      { id: "happyhorse-1.1-t2v", name: "HappyHorse 1.1 T2V" },
      { id: "kling-3.0-turbo-i2v", name: "Kling 3.0 Turbo I2V" },
      { id: "happyhorse-1.1-i2v", name: "HappyHorse 1.1 I2V" },
    ],
  },

  "fal-ai": {
    id: "fal-ai",
    baseUrl: "https://queue.fal.run",
    authType: "apikey",
    authHeader: "key",
    format: "fal-ai-video",
    models: [
      { id: "veo3.1/lite", name: "Veo 3.1 Lite" },
      { id: "google/gemini-omni-flash", name: "Gemini Omni Flash" },
      {
        id: "xai/grok-imagine-video/text-to-video",
        name: "Grok Imagine Video",
      },
    ],
  },

  googleflow: {
    id: "googleflow",
    alias: "flow",
    // ⚠️ Wire host isolated for live HAR validation (Rule #18). The handler reuses
    // the Google account OAuth credential (accessToken + Cloud Code projectId) that
    // the Antigravity provider already establishes; no separate OAuth flow is added.
    baseUrl: "https://aisandbox-pa.googleapis.com",
    authType: "oauth",
    authHeader: "bearer",
    format: "google-flow",
    models: [
      { id: "veo-3.1-generate", name: "Veo 3.1 (Google Flow)" },
      { id: "veo-3.1-fast-generate", name: "Veo 3.1 Fast (Google Flow)" },
      { id: "veo-3.0-generate", name: "Veo 3.0 (Google Flow)" },
    ],
    // #10285 — live-validated: the submit/poll paths above (/v1:generateVideo,
    // /v1:fetchOperation) are 404 on aisandbox-pa; the reporter's measured working
    // path (POST /v1/video:batchAsyncGenerateVideoText) is undocumented and, even
    // reached, rejects the stored Cloud Code OAuth bearer (401 UNAUTHENTICATED —
    // the cclog/cloud-platform scopes do not grant aisandbox-pa). gflow-cli confirms
    // only a headed-browser reCAPTCHA session works for mutation endpoints. De-listed
    // until a viable server-side transport is confirmed live (see plan-file #10285).
    unsupported: true,
    unsupportedReason:
      "Google Flow video generation requires a browser-session transport " +
      "(Flow/Cloud Code session with reCAPTCHA) and is not supported over the stored " +
      "OAuth bearer. Generate video via labs.google/flow directly for now.",
  },

  kie: {
    id: "kie",
    baseUrl: "https://api.kie.ai",
    statusUrl: "https://api.kie.ai/api/v1/jobs/recordInfo",
    authType: "apikey",
    authHeader: "bearer",
    format: "kie-video",
    models: [
      { id: "veo/veo-3-1-lite", name: "Veo 3.1 Lite", isMarket: true },
      { id: "kling-3.0/video", name: "Kling 3.0", isMarket: true },
      { id: "bytedance/seedance-2", name: "Seedance v2.0", isMarket: true },
      { id: "wan/2-7-text-to-video", name: "Wan 2.7 T2V", isMarket: true },
      { id: "wan/2-7-image-to-video", name: "Wan 2.7 I2V", isMarket: true },
      { id: "hailuo/02-text-to-video-pro", name: "Hailuo Pro T2V", isMarket: true },
      { id: "hailuo/2-3-image-to-video-pro", name: "Hailuo 2.3 Pro I2V", isMarket: true },
      { id: "grok-imagine/text-to-video", name: "Grok Imagine T2V", isMarket: true },
      { id: "grok-imagine/image-to-video", name: "Grok Imagine I2V", isMarket: true },
      { id: "happyhorse/text-to-video", name: "HappyHorse T2V", isMarket: true },
      { id: "happyhorse/image-to-video", name: "HappyHorse I2V", isMarket: true },
      { id: "sora-2-text-to-video", name: "Sora 2 T2V", isMarket: true },
      { id: "sora-2-image-to-video", name: "Sora 2 I2V", isMarket: true },
      { id: "sora-2-pro-text-to-video", name: "Sora 2 Pro T2V", isMarket: true },
      { id: "sora-2-pro-image-to-video", name: "Sora 2 Pro I2V", isMarket: true },
    ],
    retiredModels: [
      { id: "veo/veo-3-1", closedOn: "2026-12-09", replacement: "veo/veo-3-1-lite" },
      { id: "veo/veo-3-1-fast", closedOn: "2026-12-09", replacement: "veo/veo-3-1-lite" },
    ],
  },

  haiper: {
    id: "haiper",
    baseUrl: "https://api.haiper.ai/v1/jobs/gen2/text2video",
    statusUrl: "https://api.haiper.ai/v1/jobs",
    authType: "apikey",
    authHeader: "HAIPER_KEY",
    format: "haiper-video",
    models: [{ id: "gen2", name: "Gen 2" }],
  },
  leonardo: {
    id: "leonardo",
    baseUrl: "https://cloud.leonardo.ai/api/rest/v1/generations-text-to-video",
    statusUrl: "https://cloud.leonardo.ai/api/rest/v1/generations",
    authType: "apikey",
    authHeader: "bearer",
    format: "leonardo-video",
    models: [
      { id: "motion-2.0", name: "Motion 2.0" },
      { id: "motion-2.0-fast", name: "Motion 2.0 Fast" },
    ],
  },
  pollinations: {
    id: "pollinations",
    baseUrl: "https://gen.pollinations.ai/video",
    authType: "apikey",
    authHeader: "bearer",
    format: "pollinations-video",
    // Живая проверка 2026-08-30: диспетчер videoGeneration.ts не разбирает
    // "pollinations-video" и отвечает 400 Unsupported video format — модель
    // висела в выдаче каталога, но не исполнялась ни при каких ключах.
    unsupported: true,
    unsupportedReason:
      "Pollinations video has no submit/poll transport in the dispatcher yet. " +
      "Use an image model or another video provider until one is added.",
    models: [{ id: "default", name: "Pollinations Video (Free)" }],
  },

  minimax: {
    id: "minimax",
    baseUrl: "https://api.minimax.io/v1/video_generation",
    statusUrl: "https://api.minimax.io/v1/query/video_generation",
    authType: "apikey",
    authHeader: "bearer",
    // Documented v1 transport: create → query?task_id → files/retrieve?file_id →
    // download_url. Dispatched by videoGeneration/minimaxHandler.ts.
    filesUrl: "https://api.minimax.io/v1/files/retrieve",
    format: "minimax-video",
    models: [
      { id: "MiniMax-Hailuo-2.3", name: "Hailuo 2.3" },
      { id: "MiniMax-Hailuo-02", name: "Hailuo 02" },
      { id: "T2V-01-Director", name: "T2V 01 Director" },
    ],
  },

  "minimax-cn": {
    id: "minimax-cn",
    baseUrl: "https://api.minimax.cn/v1/video_generation",
    statusUrl: "https://api.minimax.cn/v1/query/video_generation",
    authType: "apikey",
    authHeader: "bearer",
    filesUrl: "https://api.minimax.cn/v1/files/retrieve",
    format: "minimax-video",
    models: [
      { id: "MiniMax-Hailuo-2.3", name: "Hailuo 2.3" },
      { id: "MiniMax-Hailuo-02", name: "Hailuo 02" },
      { id: "T2V-01-Director", name: "T2V 01 Director" },
      { id: "T2V-01", name: "T2V 01" },
    ],
  },

  together: {
    id: "together",
    baseUrl: "https://api.together.xyz/videos",
    statusUrl: "https://api.together.xyz/videos",
    authType: "apikey",
    authHeader: "bearer",
    format: "together-video",
    // Не рекламируется по той же причине, что pollinations/minimax: формат
    // объявлен, ветки в диспетчере нет (проверено разбором 2026-08-30).
    unsupported: true,
    unsupportedReason:
      "Together video has no transport in the dispatcher yet. " +
      "Use another video provider until one is added.",
    models: [
      { id: "wan-ai/wan2.1-t2v-480p", name: "Wan 2.1 T2V 480p" },
      { id: "wan-ai/wan2.7-t2v", name: "Wan 2.7 T2V" },
    ],
  },

  replicate: {
    id: "replicate",
    baseUrl: "https://api.replicate.com/v1/predictions",
    statusUrl: "https://api.replicate.com/v1/predictions",
    authType: "apikey",
    authHeader: "bearer",
    format: "replicate-video",
    // Не рекламируется: формат объявлен, ветки в диспетчере нет
    // (проверено разбором 2026-08-30).
    unsupported: true,
    unsupportedReason:
      "Replicate video has no prediction submit/poll transport in the " +
      "dispatcher yet. Use another video provider until one is added.",
    models: [
      { id: "minimax/video-01", name: "MiniMax Video 01" },
      { id: "wan-ai/wan2.1-t2v-480p", name: "Wan 2.1 T2V" },
      { id: "tencent/hunyuan-video", name: "Hunyuan Video" },
    ],
  },
  comfyui: {
    id: "comfyui",
    baseUrl: "http://localhost:8188",
    authType: "none",
    authHeader: "none",
    format: "comfyui",
    models: [
      { id: "animatediff", name: "AnimateDiff" },
      { id: "svd-xt", name: "Stable Video Diffusion XT" },
    ],
  },

  sdwebui: {
    id: "sdwebui",
    baseUrl: "http://localhost:7860",
    authType: "none",
    authHeader: "none",
    format: "sdwebui-video",
    models: [{ id: "animatediff-webui", name: "AnimateDiff (WebUI)" }],
  },

  "veoaifree-web": {
    id: "veoaifree-web",
    alias: "veo-free",
    baseUrl: "https://veoaifree.com/wp-admin/admin-ajax.php",
    authType: "none",
    authHeader: "none",
    format: "veoaifree-web",
    models: [
      { id: "veo", name: "VEO 3.1" },
      { id: "seedance", name: "Seedance" },
    ],
  },

  runwayml: {
    id: "runwayml",
    baseUrl: "https://api.dev.runwayml.com/v1",
    authType: "bearer",
    authHeader: "Authorization",
    format: "runwayml",
    models: RUNWAYML_SUPPORTED_VIDEO_MODELS,
  },

  deepinfra: {
    id: "deepinfra",
    // Native DeepInfra inference endpoint — same host/auth already proven for reranking
    // (open-sse/config/rerankRegistry.ts). Reuses the stored deepinfra provider Bearer
    // apiKey (already registered for chat) — no separate credential flow.
    baseUrl: "https://api.deepinfra.com/v1/inference",
    authType: "apikey",
    authHeader: "bearer",
    format: "deepinfra-video",
    models: [
      { id: "Wan-AI/Wan2.2-T2V-A14B", name: "Wan 2.2 T2V A14B" },
      { id: "Wan-AI/Wan2.2-TI2V-5B", name: "Wan 2.2 TI2V 5B" },
      { id: "Wan-AI/Wan2.7-T2V", name: "Wan 2.7 T2V" },
      { id: "Lightricks/LTX-2.3-Distilled", name: "LTX 2.3 Distilled" },
    ],
  },

  alibaba: {
    id: "alibaba",
    alias: "ali",
    // DashScope (Alibaba Cloud Model Studio) async video-synthesis API. Reuses
    // the stored alibaba provider Bearer apiKey — no separate credential flow.
    baseUrl: "https://dashscope-intl.aliyuncs.com/api/v1",
    statusUrl: "https://dashscope-intl.aliyuncs.com/api/v1/tasks",
    authType: "apikey",
    authHeader: "bearer",
    format: "dashscope-video",
    models: [
      { id: "happyhorse-1.1-i2v", name: "HappyHorse 1.1 I2V" },
      { id: "happyhorse-1.1-t2v", name: "HappyHorse 1.1 T2V" },
      { id: "happyhorse-1.1-r2v", name: "HappyHorse 1.1 R2V" },
      { id: "happyhorse-1.0-video-edit", name: "HappyHorse 1.0 Video Edit" },
      { id: "wan2.7-i2v-2026-04-25", name: "Wan 2.7 I2V (2026-04-25)" },
      { id: "wan2.6-i2v-flash", name: "Wan 2.6 I2V Flash" },
      { id: "wan2.7-t2v-2026-06-12", name: "Wan 2.7 T2V (2026-06-12)" },
      { id: "wan2.7-r2v-2026-06-12", name: "Wan 2.7 R2V (2026-06-12)" },
      { id: "wan2.7-videoedit", name: "Wan 2.7 Video Edit" },
    ],
  },

  "qwen-cloud": {
    id: "qwen-cloud",
    alias: "qwc",
    baseUrl: "https://dashscope-intl.aliyuncs.com/api/v1",
    statusUrl: "https://dashscope-intl.aliyuncs.com/api/v1/tasks",
    authType: "apikey",
    authHeader: "bearer",
    format: "dashscope-video",
    models: [
      { id: "happyhorse-1.1-i2v", name: "HappyHorse 1.1 I2V" },
      { id: "happyhorse-1.1-t2v", name: "HappyHorse 1.1 T2V" },
      { id: "happyhorse-1.1-r2v", name: "HappyHorse 1.1 R2V" },
      { id: "happyhorse-1.0-video-edit", name: "HappyHorse 1.0 Video Edit" },
      { id: "wan2.7-t2v", name: "Wan 2.7 T2V" },
      { id: "wan2.7-i2v", name: "Wan 2.7 I2V" },
      { id: "wan2.7-r2v-2026-06-12", name: "Wan 2.7 R2V (2026-06-12)" },
      { id: "wan2.7-videoedit", name: "Wan 2.7 Video Edit" },
    ],
  },

  // Segmind video generation (#6656). Same `POST /v1/{model}` REST shape as
  // the image registry entry (imageRegistry.ts) — x-api-key auth, raw video
  // bytes response — routed through the dedicated "segmind" format handler.
  segmind: {
    id: "segmind",
    baseUrl: "https://api.segmind.com/v1",
    authType: "apikey",
    authHeader: "x-api-key",
    format: "segmind",
    models: SEGMIND_VIDEO_MODELS,
  },

  // deAPI OpenAI-compatible gateway: POST /v1/videos → poll GET /v1/videos/{id};
  // the finished clip is only served from the auth-gated /v1/videos/{id}/content,
  // handled by the "deapi-video-job" preset. `seconds`/`size` are validated per model.
  deapi: {
    id: "deapi",
    baseUrl: "https://oai.deapi.ai/v1/videos",
    authType: "apikey",
    authHeader: "bearer",
    format: "deapi-video-job",
    models: [
      { id: "Ltx2_5_22B_Dist_INT8", name: "LTX-2.5 22B (deAPI)" },
      { id: "MiniMaxH3_33B_Turbo_INT8", name: "MiniMax H3 Turbo (deAPI)" },
      { id: "Ltx2_3_22B_Dist_INT8", name: "LTX-2.3 22B (deAPI)" },
      { id: "Ltxv_13B_0_9_8_Distilled_FP8", name: "LTX-Video 13B Distilled (deAPI)" },
    ],
  },

  pixelrouter: {
    id: "pixelrouter",
    baseUrl: "https://pixelrouter.ai/v1",
    authType: "apikey",
    authHeader: "bearer",
    format: "pixelrouter-video",
    models: [
      { id: "auto-video", name: "Auto Video (Pixel Router)" },
      { id: "alibaba/wan-3-0-video", name: "WAN 3.0 (Pixel Router)" },
      { id: "bytedance/seedance-2-5", name: "Seedance 2.5 (Pixel Router)" },
    ],
  },

  // WaveSpeedAI async prediction API, handled by the "wavespeed-video-job" preset: the model id
  // is the submit path (POST /api/v3/<model id>) and the request body is the model's own input
  // (prompt, duration, aspect_ratio, resolution, ...).
  wavespeed: {
    id: "wavespeed",
    baseUrl: "https://api.wavespeed.ai",
    authType: "apikey",
    authHeader: "bearer",
    format: "wavespeed-video-job",
    models: [
      { id: "google/veo3.1-fast/text-to-video", name: "Veo 3.1 Fast (WaveSpeedAI)" },
      { id: "kwaivgi/kling-v4.0/text-to-video", name: "Kling 4.0 (WaveSpeedAI)" },
      { id: "bytedance/seedance-2.5/text-to-video", name: "Seedance 2.5 (WaveSpeedAI)" },
      { id: "alibaba/wan-3.0/text-to-video", name: "Wan 3.0 (WaveSpeedAI)" },
    ],
  },
  // ImagineArt async generation API, handled by the "imagineart-video-job" preset:
  // POST /v1/video/generate { model, input }, polled from /v1/generations/<id>/status.
  imagineart: {
    id: "imagineart",
    baseUrl: "https://api.imagine.art/v1",
    authType: "apikey",
    authHeader: "bearer",
    format: "imagineart-video-job",
    models: [{ id: "happy-wan", name: "Happy Wan (ImagineArt)" }],
  },
  // FlexAI: submit → poll on /v1/videos/generations, clip returned inline as base64;
  // handled by the "flexai-video-job" preset.
  flexai: {
    id: "flexai",
    baseUrl: "https://api.flex.ai/v1/videos/generations",
    statusUrl: "https://api.flex.ai/v1/videos/generations",
    authType: "apikey",
    authHeader: "bearer",
    format: "flexai-video-job",
    models: [{ id: "MiniMax-H3", name: "MiniMax H3" }],
  },

  novita: {
    id: "novita",
    // Novita's async video APIs are per-model: the model id IS the submit path
    // segment (`/v3/async/<model>`), all sharing one task-result poll endpoint.
    // Reuses the stored novita provider Bearer apiKey — no separate credential flow.
    baseUrl: "https://api.novita.ai/v3/async",
    statusUrl: "https://api.novita.ai/v3/async/task-result",
    authType: "apikey",
    authHeader: "bearer",
    format: "novita-video",
    models: [
      { id: "wan-t2v", name: "Wan 2.1 Text-to-Video" },
      { id: "kling-v1.6-t2v", name: "Kling V1.6 Text-to-Video" },
    ],
  },

  xai: {
    id: "xai",
    // xAI Grok Imagine async video-generation API. Reuses the stored xai
    // provider Bearer apiKey (same credential the image-generation "xai"
    // entry in imageRegistry.ts already uses) — no separate credential flow.
    baseUrl: "https://api.x.ai/v1/videos",
    statusUrl: "https://api.x.ai/v1/videos",
    authType: "apikey",
    authHeader: "bearer",
    format: "xai-video",
    models: [{ id: "grok-imagine-video", name: "Grok Imagine Video" }],
  },

  "grok-cli": {
    id: "grok-cli",
    alias: "gc",
    baseUrl: `${GROK_BUILD_PROXY_BASE_URL}/videos`,
    statusUrl: `${GROK_BUILD_PROXY_BASE_URL}/videos`,
    authType: "oauth",
    authHeader: "bearer",
    format: "xai-video",
    models: [{ id: "grok-imagine-video", name: "Grok Imagine Video (OAuth)" }],
  },

  // UC (uncensored.com) video generation. One handler (handleUcVideoGeneration)
  // serves BOTH surfaces, picking by credential: PERSONA web (un-metered, Clerk
  // JWT -> internal.chatuncensored.ai/{text,image}_to_video + moveinwater result
  // CDN HEAD poll 403->200) and uc-direct REST (metered, X-api-key ->
  // api.uncensored.com, async submit + status poll). authType is "apikey" so the
  // route resolves credentials for the metered path; the persona path pulls its
  // durable Clerk credential out of providerSpecificData inside the handler.
  uc: {
    id: "uc",
    baseUrl: "https://internal.chatuncensored.ai/image_to_video",
    statusUrl: "https://api.uncensored.com/api/v1/videos/generations",
    authType: "apikey",
    authHeader: "bearer",
    format: "uc-video",
    models: [
      // Persona web picker default + catalog.
      { id: "wan-2.2-spicy", name: "Wan 2.2 Spicy (UC)" },
      // uc-direct REST metered catalog (§2.3).
      { id: "t2v-turbo", name: "Text-to-Video Turbo (UC)" },
      { id: "t2v-standard", name: "Text-to-Video Standard (UC)" },
      { id: "i2v-turbo", name: "Image-to-Video Turbo (UC)" },
      { id: "i2v-standard", name: "Image-to-Video Standard (UC)" },
      { id: "i2v-pro", name: "Image-to-Video Pro (UC)" },
      { id: "i2v-sora", name: "Image-to-Video Sora (UC)" },
      { id: "i2v-sora-pro", name: "Image-to-Video Sora Pro (UC)" },
      { id: "cosmos-predict", name: "Cosmos Predict (UC)" },
      { id: "av-gen", name: "AV Gen (UC)" },
      { id: "ltx-distilled", name: "LTX Distilled (UC)" },
      { id: "seedance-2.0", name: "Seedance 2.0 (UC)" },
      { id: "seedance-2.0-fast", name: "Seedance 2.0 Fast (UC)" },
      { id: "happyhorse", name: "HappyHorse (UC)" },
    ],
  },

  // Adobe Firefly (unofficial) — same IMS/cookie credential as the image entry.
  // Exact async video models and capabilities from the verified discovery snapshot.
  "adobe-firefly": {
    id: "adobe-firefly",
    alias: "firefly",
    baseUrl: "https://firefly-3p.ff.adobe.io/v2/3p-videos/generate-async",
    authType: "apikey",
    authHeader: "bearer",
    format: "adobe-firefly-video",
    models: toRegistryVideoModels(),
  },

  nanogpt: {
    id: "nanogpt",
    baseUrl: "https://nano-gpt.com/api/v1/video/generations",
    authType: "apikey",
    authHeader: "bearer",
    // Диспетчер знает формат под именем "openai-video" — под "openai" ветки нет,
    // и провайдер отдавал 400 Unsupported video format (живая проверка
    // 2026-08-30). Тот же обработчик обслуживает кастомные OpenAI-совместимые
    // ноды, а baseUrl выше — ровно их путь.
    format: "openai-video",
    // Живая проверка 2026-08-30: адрес выше отдаёт 404 (HTML-страница), как и
    // вариант во множественном числе /api/v1/videos/generations. Контроль на том
    // же ключе: /api/v1/images/generations отвечает 401 JSON — то есть 404 здесь
    // значит «маршрута нет», а не «ключ не тот». Формат исправлен на рабочее имя
    // заранее, чтобы провайдер ожил правкой одного адреса, когда он появится.
    unsupported: true,
    unsupportedReason:
      "NanoGPT video endpoint returns 404 — no video route is published under " +
      "/api/v1/video(s)/generations. Use another video provider.",
    models: [{ id: "default", name: "NanoGPT Video" }],
  },
  syntx: {
    id: "syntx",
    alias: "stx",
    baseUrl: "https://api.syntx.ai/api/v1/video/generate",
    authType: "apikey",
    authHeader: "bearer",
    format: "syntx-video",
    models: toSyntxVideoModels(),
  },

  // Added locally. OpenRouter publishes video on POST /api/v1/videos (the
  // /videos/generations path is a 404). That endpoint is asynchronous: it
  // answers 202 with a job id, so `format` selects the submit→poll preset
  // rather than the synchronous openai-video handler, which returned 200
  // with no video. Model ids are OpenRouter's own slugs, passed through.
  openrouter: {
    id: "openrouter",
    baseUrl: "https://openrouter.ai/api/v1",
    authType: "apikey",
    authHeader: "bearer",
    format: "openrouter-video-job",
    models: [
      { id: "google/veo-3.1", name: "Veo 3.1" },
      { id: "google/veo-3.1-fast", name: "Veo 3.1 Fast" },
      { id: "google/veo-3.1-lite", name: "Veo 3.1 Lite" },
      { id: "openai/sora-2-pro", name: "Sora 2 Pro" },
      { id: "kwaivgi/kling-v3.0-pro", name: "Kling 3.0 Pro" },
      { id: "kwaivgi/kling-v3.0-std", name: "Kling 3.0 Standard" },
      { id: "bytedance/seedance-2.5", name: "Seedance 2.5" },
      { id: "bytedance/seedance-2.0", name: "Seedance 2.0" },
      { id: "minimax/hailuo-3-max", name: "Hailuo 3 Max" },
      { id: "minimax/hailuo-3", name: "Hailuo 3" },
      { id: "alibaba/wan-3.0", name: "Wan 3.0" },
      { id: "alibaba/wan-3.0-prime", name: "Wan 3.0 Prime" },
      { id: "x-ai/grok-imagine-video-1.5", name: "Grok Imagine Video 1.5" },
      { id: "runway/gen-4.5", name: "Runway Gen-4.5" },
    ],
  },
  gemini: {
    id: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    authType: "apikey",
    authHeader: "x-goog-api-key",
    format: "gemini-omni",
    models: [{ id: "gemini-omni-1.2-flash", name: "Gemini Omni 1.2 Flash" }],
  },
  // https://platform.vidu.com/docs. viduq3-pro-fast only animates an image.
  vidu: {
    id: "vidu",
    baseUrl: "https://api.vidu.com/ent/v2",
    authType: "apikey",
    authHeader: "token",
    format: "vidu-video",
    models: [
      { id: "viduq3-pro", name: "Vidu Q3 Pro" },
      { id: "viduq3-turbo", name: "Vidu Q3 Turbo" },
      { id: "viduq3-pro-fast", name: "Vidu Q3 Pro Fast" },
      { id: "viduq4-preview", name: "Vidu Q4 Preview" },
    ],
  },
  // Last on purpose, as in the image registry: varosity/<model> addresses the ids that an
  // earlier entry also serves.
  // https://varosity.ai/docs/agent-video-sdk. vidu-q4 only animates an image.
  varosity: {
    id: "varosity",
    baseUrl: "https://varosity.ai/api/v1",
    authType: "apikey",
    authHeader: "bearer",
    format: "varosity-video",
    models: [
      { id: "veo-3.1-lite", name: "Veo 3.1 Lite" },
      { id: "veo-3.1", name: "Veo 3.1" },
      { id: "kling-3.0", name: "Kling 3.0" },
      { id: "seedance-1.0-pro", name: "Seedance 1.0 Pro" },
      { id: "seedance-2.0", name: "Seedance 2.0" },
      { id: "wan-2.6", name: "Wan 2.6" },
      { id: "ltx-video", name: "LTX Video" },
      { id: "vidu-q4", name: "Vidu Q4" },
      { id: "minimax-h3", name: "MiniMax H3" },
    ],
  },
  // Registered LAST so shared bare ids (grok-imagine-video, seedance-2.0,
  // cosmos-predict, veo-3.1-*-generate-001) keep resolving to
  // the providers above; `cheaperinference/<id>` and `cinf/<id>` reach these.
  cheaperinference: CHEAPERINFERENCE_VIDEO_PROVIDER,
};

/**
 * Get video provider config by ID
 */
export function getVideoProvider(providerId: string): VideoProvider | null {
  return VIDEO_PROVIDERS[providerId] || null;
}

/**
 * Get a model the provider closed, so its old name is still known to be a video model
 */
export function getRetiredVideoModel(
  providerId: string,
  modelId: string
): RetiredVideoModel | null {
  return getVideoProvider(providerId)?.retiredModels?.find(({ id }) => id === modelId) ?? null;
}

/**
 * Parse video model string (format: "provider/model" or just "model")
 */
export function parseVideoModel(modelStr: string | null) {
  return parseModelFromRegistry(modelStr, VIDEO_PROVIDERS);
}

/**
 * Get all video models as a flat list
 */
export function getAllVideoModels() {
  return Object.entries(VIDEO_PROVIDERS)
    .filter(([, config]) => !config.unsupported)
    .flatMap(([providerId, config]) =>
      [providerId, config.alias]
        .filter((prefix): prefix is string => Boolean(prefix))
        .flatMap((prefix) =>
          config.models.map((model) => ({
            id: `${prefix}/${model.id}`,
            name: model.name,
            provider: providerId,
            supportedSizes: model.supportedSizes || [],
            mediaCapabilities: model.mediaCapabilities,
          }))
        )
    );
}
