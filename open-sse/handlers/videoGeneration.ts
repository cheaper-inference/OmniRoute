import { applyOpenRouterRouting } from "../services/openRouterRouting.ts";
/**
 * Video Generation Handler
 *
 * Handles POST /v1/videos/generations requests. Proxies to upstream video
 * generation providers (ComfyUI AnimateDiff/SVD, SD WebUI AnimateDiff, and
 * more — see the per-format handlers below). Response format (OpenAI-like):
 * { "created": 1234567890, "data": [{ "url": "https://…", "format": "mp4" }] }
 */

import { getRegistryEntry } from "../config/providerRegistry.ts";
import { getVideoProvider, parseVideoModel } from "../config/videoRegistry.ts";
import { kieExecutor } from "../executors/kie.ts";
import { buildKieVideoPayload } from "./kieMedia/video.ts";
import { vertexGenerateVideo } from "../executors/vertexMedia.ts";
import { handleGoogleFlowVideoGeneration } from "./videoGeneration/googleFlowHandler.ts";
import { handleDeepinfraVideoGeneration } from "./videoGeneration/deepinfraHandler.ts";
import { handleLeonardoVideoGeneration } from "./videoGeneration/leonardoHandler.ts";
import { handleDashscopeVideoGeneration } from "./videoGeneration/dashscopeHandler.ts";
import { handleMinimaxVideoGeneration } from "./videoGeneration/minimaxHandler.ts";
import { generatePixelRouter } from "./mediaGeneration/pixelrouter.ts";
import { handleNovitaVideoGeneration } from "./videoGeneration/novitaHandler.ts";
import { handleXaiVideoGeneration } from "./videoGeneration/xaiGrokImagineHandler.ts";
import { handleSegmindVideoGeneration } from "./videoGeneration/providers/segmind.ts";
import { handleUcVideoGeneration } from "./videoGeneration/providers/ucVideo.ts";
import { handleAdobeFireflyVideoGeneration } from "./videoGeneration/adobeFireflyHandler.ts";
import { handleSyntxVideoGeneration } from "./videoGeneration/syntxHandler.ts";
import { handleVarosityVideoGeneration } from "./videoGeneration/varosityHandler.ts";
import { handleViduVideoGeneration } from "./videoGeneration/viduHandler.ts";
import { handleOpenAIVideoGeneration } from "./videoGeneration/openai.ts";
import { handleGeminiOmniVideoGeneration } from "./videoGeneration/geminiOmniHandler.ts";
import { handleCheaperInferenceVideoGeneration } from "./videoGeneration/cheaperinferenceVideo.ts";
import {
  getVideoJobPreset,
  handleVideoJobGeneration,
  hasVideoJobAddress,
  type VideoJobCallRecord,
} from "./videoGeneration/job.ts";
import { abortedVideoResult, POLL_ABORTED, pollJsonAfter } from "./videoGeneration/abort.ts";
import { sleep } from "../utils/sleep.ts";
import { clampVideoPollIntervalMs, clampPollTimeoutMs } from "../utils/pollBounds.ts";
import { MAX_VIDEO_POLL_TIMEOUT_MS, clampPollBody } from "../utils/pollOptions.ts";
import {
  downloadResultVideo,
  extractRunwayFailureMessage,
  normalizeRunwayVideoResult,
  resultVideoErrorText,
  resolveRunwayDuration,
  resolveRunwayPromptImage,
  resolveRunwayRatio,
} from "./videoGeneration/runwayHelpers.ts";
import { getExecutor } from "../executors/index.ts";
import { getKieTaskId, isJsonObject, parseKieResultJson } from "../utils/kieTask.ts";
import {
  buildRunwayApiUrl,
  buildRunwayHeaders,
  RUNWAYML_IMAGE_REQUIRED_MODELS,
} from "../config/runway.ts";
import {
  submitComfyWorkflow,
  pollComfyResult,
  fetchComfyOutput,
  extractComfyOutputFiles,
  resolveComfyUiBaseUrl,
} from "../utils/comfyuiClient.ts";
import { saveCallLog, saveRequestUsage } from "@/lib/usageDb";
import { getAllCustomModels } from "@/lib/db/models";
import { sanitizeErrorMessage } from "../utils/error.ts";
import { readResponseTextWithinCap } from "../utils/responseBodyCap.ts";
import {
  ASSIGNED_PROXY_UNAVAILABLE,
  runWithAssignedConnectionProxy,
} from "../utils/assignedConnectionProxy.ts";
import {
  FetchTimeoutError,
  fetchWithTimeout,
  getConfiguredTimeout,
} from "@/shared/utils/fetchTimeout";
import { handleFalVideoGeneration } from "./mediaGeneration/fal.ts";

/** A provider JSON body under the shared non-streaming byte cap; an over-cap body throws. */
async function readJsonWithinCap(res: Response) {
  return JSON.parse(await readResponseTextWithinCap(res));
}

const VIDEO_PROVIDER_ERROR_FALLBACK = "Video provider error";

/** A provider error body under the same cap; an unreadable or over-cap body reads as a fixed text. */
function readErrorTextWithinCap(res: Response, fallback = VIDEO_PROVIDER_ERROR_FALLBACK) {
  return readResponseTextWithinCap(res).catch(() => fallback);
}

/**
 * Resolve the base URL for OpenAI-compatible video generation endpoints.
 * Prefers providerSpecificData.baseUrl (from custom node config), falls back to
 * top-level credentials.baseUrl, then to the provided fallback.
 */
export function resolveVideoBaseUrl(
  credentials:
    { baseUrl?: unknown; providerSpecificData?: { baseUrl?: unknown } | null } | null | undefined,
  fallback: string,
  failClosed = false
): string {
  const psd = credentials?.providerSpecificData;
  const psdBaseUrl =
    psd && typeof psd === "object" && typeof psd.baseUrl === "string" && psd.baseUrl.trim()
      ? psd.baseUrl.trim()
      : null;
  const topLevelBaseUrl =
    typeof credentials?.baseUrl === "string" && credentials.baseUrl.trim()
      ? credentials.baseUrl.trim()
      : null;
  const nodeBaseUrl = psdBaseUrl || topLevelBaseUrl;

  if (!nodeBaseUrl) return failClosed ? "" : fallback;

  // Trim trailing slashes
  let normalized = nodeBaseUrl;
  while (normalized.endsWith("/")) normalized = normalized.slice(0, -1);
  if (normalized.endsWith("/videos/generations")) return normalized;
  const stripped = normalized.replace(/\/videos\/generations$/, "");
  return `${stripped}/videos/generations`;
}

/**
 * Read generationConfig.preset from the custom model row for the given
 * provider/model id. Returns null when the model has no preset configured (or
 * the registry is unreadable), so callers can fall back to the sync path.
 */
async function getCustomModelVideoPreset(
  providerId: string,
  modelId: string
): Promise<string | null> {
  try {
    const customModelsMap = (await getAllCustomModels()) as Record<
      string,
      Array<Record<string, unknown>>
    >;
    const models = customModelsMap[providerId];
    if (!Array.isArray(models)) return null;
    for (const model of models) {
      if (!model || typeof model !== "object" || model.id !== modelId) continue;
      const generationConfig = model.generationConfig;
      if (
        generationConfig &&
        typeof generationConfig === "object" &&
        typeof (generationConfig as Record<string, unknown>).preset === "string"
      ) {
        return (generationConfig as Record<string, unknown>).preset as string;
      }
      return null;
    }
    return null;
  } catch {
    return null;
  }
}

function resolveVideoJobPollingOverrides(body: Record<string, unknown>): {
  maxPolls?: number;
  pollIntervalMs?: number;
} {
  const maxPolls = Number(body.max_polls);
  // 0 marks "not sent": the preset's own interval (2-5 s) then applies.
  const pollIntervalMs = clampVideoPollIntervalMs(body.poll_interval_ms, 0);
  return {
    ...(Number.isFinite(maxPolls) && maxPolls > 0 ? { maxPolls: Math.floor(maxPolls) } : {}),
    ...(pollIntervalMs > 0 ? { pollIntervalMs } : {}),
  };
}

/**
 * Record a finished job-preset generation in both usage surfaces.
 *
 * The job pipeline previously wrote neither, so a job-preset provider was invisible in
 * the request log and in the usage view while the synchronous video handlers appeared
 * in both. `path`/`duration` are the names the call-log writer reads, and `endpoint` is
 * what the usage row reports. Injected into `handleVideoJobGeneration` so the job
 * module keeps no dependency on the usage DB.
 */
export async function recordVideoJobCall({
  provider,
  model,
  result,
  durationMs,
}: VideoJobCallRecord): Promise<void> {
  const status = result.success ? 200 : (result.status ?? 502);
  const error = result.success ? undefined : result.error;
  await Promise.allSettled([
    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status,
      model: `${provider}/${model}`,
      provider,
      duration: durationMs,
      ...(error ? { error } : {}),
    }),
    saveRequestUsage(
      {
        provider,
        model,
        endpoint: "video",
        status: String(status),
        success: result.success,
        latencyMs: durationMs,
        ...(result.costUsd !== undefined && { tokens: { cost_usd: result.costUsd } }),
        ...(error ? { errorCode: error.slice(0, 200) } : {}),
      },
      { deduplicate: false }
    ),
  ]);
}

async function handleVideoGenerationWithProxy(
  options: Parameters<typeof handleVideoGeneration>[0]
) {
  if (options.signal?.aborted) return abortedVideoResult();
  return runWithAssignedConnectionProxy(
    options.credentials?.connectionId,
    () => handleVideoGeneration(options),
    () => ASSIGNED_PROXY_UNAVAILABLE
  );
}

export { handleVideoGenerationWithProxy as handleVideoGeneration };

/**
 * Handle video generation request
 */
async function handleVideoGeneration({
  body,
  credentials,
  log,
  resolvedProvider = null,
  // #16372 — route-injected media sink (owner + public origin) for auth-gated job results.
  mediaSink = undefined,
  prepareFalInput = null,
  signal = null,
}) {
  if (signal?.aborted) return abortedVideoResult();
  let { provider, model } = parseVideoModel(body.model);
  if (resolvedProvider) {
    provider = resolvedProvider;
    model = body.model.startsWith(provider + "/")
      ? body.model.slice(provider.length + 1)
      : body.model;
  }

  if (!provider) {
    return {
      success: false,
      status: 400,
      error: `Invalid video model: ${body.model}. Use format: provider/model`,
    };
  }

  if (provider === "openrouter") {
    const routing = await applyOpenRouterRouting(body, "video");
    if ("error" in routing) return { success: false, ...routing };
  }

  // xAI validates its own timing and answers 400 for out-of-range values; clamping first
  // would hide that. Every other provider gets the shared bounds.
  if (getVideoProvider(provider)?.format !== "xai-video") {
    body = clampPollBody(body, MAX_VIDEO_POLL_TIMEOUT_MS);
  }
  const providerConfig = getVideoProvider(provider);
  if (!providerConfig) {
    if (!resolvedProvider) {
      return {
        success: false,
        status: 400,
        error: `Unknown video provider: ${provider}`,
      };
    }
    // Custom provider node. When the custom model row carries a
    // generationConfig.preset (e.g. "agnes-video-job"), dispatch through the
    // submit → poll job pipeline; otherwise mirror the images route and use the
    // generic OpenAI-compatible handler with a synthetic config.
    const presetName = await getCustomModelVideoPreset(provider, model);
    if (presetName !== null) {
      const preset = getVideoJobPreset(presetName);
      if (!preset) {
        return {
          success: false,
          status: 502,
          error: `Unknown video job preset: ${presetName}`,
        };
      }
      if (!hasVideoJobAddress(preset, credentials, getRegistryEntry(provider)?.baseUrl)) {
        return {
          success: false,
          status: 501,
          error: `Video generation is not configured for custom provider: ${provider}. Set the base URL on its connection.`,
        };
      }
      if (log)
        log.info("VIDEO", `Custom model ${provider}/${model} — using job preset ${presetName}`);
      return handleVideoJobGeneration({
        model,
        presetName,
        body,
        credentials,
        log,
        mediaSink,
        provider,
        recordCall: recordVideoJobCall,
        signal,
        ...resolveVideoJobPollingOverrides(body),
      });
    }
    if (log)
      log.info("VIDEO", `Custom model ${provider}/${model} — using OpenAI-compatible handler`);
    const syntheticConfig = {
      id: provider,
      baseUrl: resolveVideoBaseUrl(credentials, "", true),
      authType: "apikey",
      authHeader: "bearer",
      format: "openai-video",
    };
    if (!syntheticConfig.baseUrl) {
      return {
        success: false,
        status: 501,
        error: `Video generation is not configured for custom provider: ${provider}`,
      };
    }

    return handleOpenAIVideoGeneration({
      model,
      body,
      credentials,
      provider,
      providerConfig: syntheticConfig,
      log,
    });
  }
  const modelJobPreset = providerConfig.models.find((entry) => entry.id === model)?.jobPreset;
  const jobPresetName =
    typeof modelJobPreset === "string" && modelJobPreset ? modelJobPreset : providerConfig.format;
  if (getVideoJobPreset(jobPresetName)) {
    return handleVideoJobGeneration({
      model,
      presetName: jobPresetName,
      body,
      credentials,
      log,
      mediaSink,
      provider,
      recordCall: recordVideoJobCall,
      signal,
      ...resolveVideoJobPollingOverrides(body),
    });
  }
  if (providerConfig.format === "pixelrouter-video") {
    const startTime = Date.now();
    const result = await generatePixelRouter({ type: "video", model, body, credentials, signal });
    await recordVideoJobCall({ provider, model, result, durationMs: Date.now() - startTime });
    if ("error" in result) return result;
    return {
      success: true,
      costUsd: result.costUsd,
      data: { created: Math.floor(Date.now() / 1000), data: [{ url: result.url, format: "mp4" }] },
    };
  }
  if (providerConfig.format === "openai-video") {
    return handleOpenAIVideoGeneration({ model, provider, providerConfig, body, credentials, log });
  }

  if (providerConfig.format === "vertex-veo") {
    return handleVertexVeoGeneration({ model, body, credentials, log });
  }

  if (providerConfig.format === "gemini-omni") {
    return handleGeminiOmniVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
      recordCall: recordVideoJobCall,
    });
  }

  if (providerConfig.format === "fal-ai-video") {
    return handleFalVideoGeneration({
      prepareFalInput,
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }

  if (providerConfig.format === "google-flow") {
    return handleGoogleFlowVideoGeneration({ model, providerConfig, body, credentials, log });
  }

  if (providerConfig.format === "comfyui") {
    return handleComfyUIVideoGeneration({
      model,
      provider,
      providerConfig: {
        ...providerConfig,
        baseUrl: resolveComfyUiBaseUrl(credentials, providerConfig.baseUrl),
      },
      body,
      log,
    });
  }

  if (providerConfig.format === "sdwebui-video") {
    return handleSDWebUIVideoGeneration({ model, provider, providerConfig, body, log });
  }

  if (providerConfig.format === "kie-video") {
    return handleKieVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }

  if (providerConfig.format === "runwayml") {
    return handleRunwayVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }

  if (providerConfig.format === "haiper-video") {
    return handleHaiperVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }

  if (providerConfig.format === "veoaifree-web") {
    return handleVeoAiFreeVideoGeneration({ model, provider, body, credentials, log });
  }

  if (providerConfig.format === "leonardo-video") {
    return handleLeonardoVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }

  if (providerConfig.format === "deepinfra-video") {
    return handleDeepinfraVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
    });
  }

  if (providerConfig.format === "dashscope-video") {
    return handleDashscopeVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }

  if (providerConfig.format === "minimax-video") {
    return handleMinimaxVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }

  if (providerConfig.format === "segmind") {
    return handleSegmindVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
    });
  }
  if (providerConfig.format === "novita-video") {
    return handleNovitaVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }
  if (providerConfig.format === "xai-video") {
    return handleXaiVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }
  if (providerConfig.format === "uc-video") {
    // UC (uncensored.com): one handler serves both surfaces, picking by
    // credential — persona web (Clerk JWT, un-metered, upload/generate + HEAD
    // poll) or uc-direct REST (X-api-key, metered, async submit + status poll).
    return handleUcVideoGeneration({ model, provider, body, credentials, log });
  }
  if (providerConfig.format === "adobe-firefly-video") {
    return handleAdobeFireflyVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
    });
  }
  if (providerConfig.format === "syntx-video") {
    return handleSyntxVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
    });
  }
  if (providerConfig.format === "vidu-video") {
    return handleViduVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
      recordCall: recordVideoJobCall,
    });
  }
  if (providerConfig.format === "varosity-video") {
    return handleVarosityVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
      recordCall: recordVideoJobCall,
    });
  }
  if (providerConfig.format === "cheaperinference-video") {
    return handleCheaperInferenceVideoGeneration({
      model,
      provider,
      providerConfig,
      body,
      credentials,
      log,
      signal,
      saveCallLog,
      saveRequestUsage,
    });
  }
  if (resolvedProvider) {
    // Custom provider with no matching built-in format — use OpenAI-compatible fallback
    return handleOpenAIVideoGeneration({ model, provider, providerConfig, body, credentials, log });
  }
  return {
    success: false,
    status: 400,
    error: `Unsupported video format: ${providerConfig.format}`,
  };
}

/**
 * Veo video generation via Vertex AI (predictLongRunning → poll → MP4).
 * Uses the Vertex chat credentials (Service Account JSON or Express key).
 */
async function handleVertexVeoGeneration({ model, body, credentials, log }) {
  try {
    const aspectRatio =
      typeof body.aspect_ratio === "string"
        ? body.aspect_ratio
        : typeof body.aspectRatio === "string"
          ? body.aspectRatio
          : typeof body.size === "string"
            ? body.size
            : undefined;
    const durationSeconds =
      typeof body.duration === "number"
        ? body.duration
        : typeof body.durationSeconds === "number"
          ? body.durationSeconds
          : undefined;

    const result = await vertexGenerateVideo(credentials, {
      model,
      prompt: String(body.prompt ?? ""),
      aspectRatio,
      durationSeconds,
      negativePrompt: typeof body.negative_prompt === "string" ? body.negative_prompt : undefined,
    });

    const item = result.base64
      ? { b64_json: result.base64, format: result.format }
      : { url: result.url, format: result.format };

    return {
      success: true,
      data: { created: Math.floor(Date.now() / 1000), data: [item] },
    };
  } catch (err: any) {
    log?.error?.("VIDEO", `Vertex Veo generation failed: ${err?.message}`);
    return {
      success: false,
      status: typeof err?.status === "number" ? err.status : 502,
      error: sanitizeErrorMessage(err?.message || "Vertex Veo generation failed"),
    };
  }
}

/**
 * Handle ComfyUI video generation
 * Submits an AnimateDiff or SVD workflow, polls for completion, fetches output video
 */
async function handleVeoAiFreeVideoGeneration({ model, provider, body, credentials, log }) {
  const executor = await getExecutor(provider);
  if (!executor) {
    return { success: false, status: 400, error: `Unknown video provider: ${provider}` };
  }

  const prompt = String(body.prompt ?? "");
  const systemParts = [];
  if (body.size) systemParts.push(`aspect_ratio: ${body.size}`);
  if (body.aspect_ratio) systemParts.push(`aspect_ratio: ${body.aspect_ratio}`);

  const response = await executor.execute({
    model,
    body: {
      ...body,
      model: `${provider}/${model}`,
      messages: [
        ...(systemParts.length > 0 ? [{ role: "system", content: systemParts.join("\n") }] : []),
        { role: "user", content: prompt },
      ],
    },
    stream: false,
    credentials: credentials || { connectionId: "noauth" },
    signal: null,
    log,
  });

  const upstreamResponse = response instanceof Response ? response : response.response;
  if (!upstreamResponse.ok) {
    return {
      success: false,
      status: upstreamResponse.status || 502,
      error: await readErrorTextWithinCap(upstreamResponse),
    };
  }

  const payload = await readJsonWithinCap(upstreamResponse).catch(() => null);
  const item = Array.isArray(payload?.data) ? payload.data[0] : null;
  if (
    !payload ||
    !Array.isArray(payload.data) ||
    payload.data.length !== 1 ||
    !item ||
    typeof item.b64_json !== "string" ||
    item.b64_json.trim().length === 0 ||
    item.format !== "mp4" ||
    typeof item.url === "string"
  ) {
    return {
      success: false,
      status: 502,
      error: {
        error: {
          message: "Veo AI Free did not return a valid MP4 artifact",
          type: "upstream_error",
          code: "VIDEO_ARTIFACT_UNAVAILABLE",
        },
      },
    };
  }

  return {
    success: true,
    data: payload,
  };
}

async function handleComfyUIVideoGeneration({ model, provider, providerConfig, body, log }) {
  const startTime = Date.now();
  const [width, height] = (body.size || "512x512").split("x").map(Number);
  const frames = body.frames || 16;

  // AnimateDiff workflow template
  const workflow = {
    "1": {
      class_type: "CheckpointLoaderSimple",
      inputs: { ckpt_name: model },
    },
    "2": {
      class_type: "CLIPTextEncode",
      inputs: { text: body.prompt, clip: ["1", 1] },
    },
    "3": {
      class_type: "CLIPTextEncode",
      inputs: { text: body.negative_prompt || "", clip: ["1", 1] },
    },
    "4": {
      class_type: "EmptyLatentImage",
      inputs: { width: width || 512, height: height || 512, batch_size: frames },
    },
    "5": {
      class_type: "KSampler",
      inputs: {
        seed: Math.floor(Math.random() * 2 ** 32),
        steps: body.steps || 20,
        cfg: body.cfg_scale || 7,
        sampler_name: "euler",
        scheduler: "normal",
        denoise: 1,
        model: ["1", 0],
        positive: ["2", 0],
        negative: ["3", 0],
        latent_image: ["4", 0],
      },
    },
    "6": {
      class_type: "VAEDecode",
      inputs: { samples: ["5", 0], vae: ["1", 2] },
    },
    "7": {
      class_type: "SaveAnimatedWEBP",
      inputs: {
        filename_prefix: "omniroute_video",
        fps: body.fps || 8,
        lossless: false,
        quality: 80,
        method: "default",
        images: ["6", 0],
      },
    },
  };

  if (log) {
    const promptPreview = String(body.prompt ?? "").slice(0, 60);
    log.info(
      "VIDEO",
      `${provider}/${model} (comfyui) | prompt: "${promptPreview}..." | frames: ${frames}`
    );
  }

  try {
    const promptId = await submitComfyWorkflow(providerConfig.baseUrl, workflow);
    const historyEntry = await pollComfyResult(providerConfig.baseUrl, promptId, 300_000);
    const outputFiles = extractComfyOutputFiles(historyEntry);

    const videos = [];
    for (const file of outputFiles) {
      const buffer = await fetchComfyOutput(
        providerConfig.baseUrl,
        file.filename,
        file.subfolder,
        file.type
      );
      const base64 = Buffer.from(buffer).toString("base64");
      videos.push({ b64_json: base64, format: "webp" });
    }

    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status: 200,
      model: `${provider}/${model}`,
      provider,
      duration: Date.now() - startTime,
      responseBody: { videos_count: videos.length },
    }).catch(() => {});

    return {
      success: true,
      data: { created: Math.floor(Date.now() / 1000), data: videos },
    };
  } catch (err) {
    if (log) log.error("VIDEO", `${provider} comfyui error: ${err.message}`);
    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status: 502,
      model: `${provider}/${model}`,
      provider,
      duration: Date.now() - startTime,
      error: err.message,
    }).catch(() => {});
    return {
      success: false,
      status: 502,
      error: sanitizeErrorMessage(err) || "Video provider error",
    };
  }
}

/**
 * Handle SD WebUI video generation via AnimateDiff extension
 * POST to the AnimateDiff API endpoint
 */
async function handleSDWebUIVideoGeneration({ model, provider, providerConfig, body, log }) {
  const startTime = Date.now();
  const [width, height] = (body.size || "512x512").split("x").map(Number);
  const url = `${providerConfig.baseUrl}/animatediff/v1/generate`;

  const upstreamBody = {
    prompt: body.prompt,
    negative_prompt: body.negative_prompt || "",
    width: width || 512,
    height: height || 512,
    steps: body.steps || 20,
    cfg_scale: body.cfg_scale || 7,
    frames: body.frames || 16,
    fps: body.fps || 8,
  };

  if (log) {
    const promptPreview = String(body.prompt ?? "").slice(0, 60);
    log.info("VIDEO", `${provider}/${model} (sdwebui) | prompt: "${promptPreview}..."`);
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(upstreamBody),
    });

    if (!response.ok) {
      const errorText = await readErrorTextWithinCap(response);
      if (log)
        log.error("VIDEO", `${provider} error ${response.status}: ${errorText.slice(0, 200)}`);
      saveCallLog({
        method: "POST",
        path: "/v1/videos/generations",
        status: response.status,
        model: `${provider}/${model}`,
        provider,
        duration: Date.now() - startTime,
        error: errorText.slice(0, 500),
      }).catch(() => {});
      return { success: false, status: response.status, error: errorText };
    }

    const data = await readJsonWithinCap(response);
    // SD WebUI AnimateDiff returns { video: "base64..." } or { images: [...] }
    const videos = [];
    if (data.video) {
      videos.push({ b64_json: data.video, format: "mp4" });
    } else if (data.images) {
      for (const img of data.images) {
        videos.push({ b64_json: typeof img === "string" ? img : img.image, format: "mp4" });
      }
    }

    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status: 200,
      model: `${provider}/${model}`,
      provider,
      duration: Date.now() - startTime,
      responseBody: { videos_count: videos.length },
    }).catch(() => {});

    return {
      success: true,
      data: { created: Math.floor(Date.now() / 1000), data: videos },
    };
  } catch (err) {
    if (log) log.error("VIDEO", `${provider} sdwebui error: ${err.message}`);
    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status: 502,
      model: `${provider}/${model}`,
      provider,
      duration: Date.now() - startTime,
      error: err.message,
    }).catch(() => {});
    return {
      success: false,
      status: 502,
      error: sanitizeErrorMessage(err) || "Video provider error",
    };
  }
}

function normalizeKieVideoResult(recordData: unknown): string[] {
  const record = isJsonObject(recordData) ? recordData : {};
  const data = isJsonObject(record.data) ? record.data : {};
  const response = isJsonObject(data.response) ? data.response : {};
  const resultJson = parseKieResultJson(recordData);
  // Veo 3.1 at 1080p or 4k answers here; `origin_urls` beside it is only the 720p copy.
  const upscaled = isJsonObject(resultJson.data) ? resultJson.data.result_urls : undefined;

  const urls = Array.isArray(upscaled)
    ? (upscaled as string[])
    : Array.isArray(resultJson?.resultUrls)
      ? (resultJson.resultUrls as string[])
      : Array.isArray(resultJson?.videoUrls)
        ? (resultJson.videoUrls as string[])
        : Array.isArray(response.resultUrls)
          ? (response.resultUrls as string[])
          : [];

  return urls.filter((url: unknown) => typeof url === "string" && url.length > 0);
}

async function handleKieVideoGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  signal = null,
}: {
  model: string;
  provider: string;
  providerConfig: {
    baseUrl: string;
    statusUrl?: string;
  };
  body: Record<string, unknown> & {
    prompt?: unknown;
    duration?: unknown;
    aspect_ratio?: unknown;
    sound?: unknown;
    timeout_ms?: unknown;
    poll_interval_ms?: unknown;
  };
  credentials?: {
    apiKey?: string;
    accessToken?: string;
  } | null;
  log?: {
    info: (scope: string, message: string) => void;
    error: (scope: string, message: string) => void;
  } | null;
  signal?: AbortSignal | null;
}) {
  const startTime = Date.now();
  const timeoutMs = clampPollTimeoutMs(body.timeout_ms, 300000);
  const pollIntervalMs = clampVideoPollIntervalMs(body.poll_interval_ms, 2500);
  const token = credentials?.apiKey || credentials?.accessToken;
  const baseUrl = providerConfig.baseUrl.replace(/\/$/, "");
  const prompt = typeof body.prompt === "string" ? body.prompt : String(body.prompt ?? "");

  if (!token) {
    return { success: false, status: 401, error: "KIE API key is required" };
  }

  if (log) {
    const promptPreview = String(body.prompt ?? "").slice(0, 60);
    log.info("VIDEO", `${provider}/${model} (kie-video) | prompt: "${promptPreview}..."`);
  }

  try {
    const payload = await buildKieVideoPayload({ model, prompt, body, token, signal });
    const createData = await kieExecutor.createTask({ baseUrl, token, payload });
    const taskId = getKieTaskId(createData);
    if (!taskId) {
      const errorMessage =
        createData?.msg ||
        createData?.message ||
        createData?.error ||
        "KIE video generation did not return taskId";
      if (log) {
        log.error("VIDEO", `KIE createTask failed: ${JSON.stringify(createData)}`);
      }
      return { success: false, status: 502, error: errorMessage };
    }

    const statusUrl = providerConfig.statusUrl || `${baseUrl}/api/v1/jobs/recordInfo`;

    const { data: recordData, state } = await kieExecutor.pollTask({
      statusUrl,
      taskId: String(taskId),
      token,
      timeoutMs,
      pollIntervalMs,
      signal,
    });

    if (state === "success") {
      const videoUrls = normalizeKieVideoResult(recordData);
      const videos = videoUrls.map((url) => ({ url, format: "mp4" }));

      saveCallLog({
        method: "POST",
        path: "/v1/videos/generations",
        status: 200,
        model: `${provider}/${model}`,
        provider,
        duration: Date.now() - startTime,
        responseBody: { videos_count: videos.length },
      }).catch(() => {});

      return {
        success: true,
        data: { created: Math.floor(Date.now() / 1000), data: videos },
      };
    }

    const record = isJsonObject(recordData) ? recordData : {};
    const data = isJsonObject(record.data) ? record.data : {};
    const errorMessage = data.failMsg || data.errorMessage || record.msg || "KIE video task failed";
    return { success: false, status: 502, error: String(errorMessage) };
  } catch (err: unknown) {
    return {
      success: false,
      status: isJsonObject(err) && Number.isFinite(Number(err.status)) ? Number(err.status) : 502,
      error: sanitizeErrorMessage(err) || "Video provider error",
    };
  }
}

async function handleRunwayVideoGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  signal = null,
}) {
  const startTime = Date.now();
  const token = credentials?.apiKey || credentials?.accessToken;
  if (!token) {
    return { success: false, status: 400, error: "No credentials for Runway provider" };
  }

  const promptImage = resolveRunwayPromptImage(body);
  const useImageToVideo = Boolean(promptImage);
  if (!useImageToVideo && RUNWAYML_IMAGE_REQUIRED_MODELS.has(model)) {
    return {
      success: false,
      status: 400,
      error: `Runway model ${model} requires promptImage for image-to-video generation`,
    };
  }

  const ratio = resolveRunwayRatio(body);
  const duration = resolveRunwayDuration(body);
  const timeoutMs = clampPollTimeoutMs(body.timeout_ms, 300000);
  const pollIntervalMs = clampVideoPollIntervalMs(body.poll_interval_ms, 5000);
  const submitUrl = buildRunwayApiUrl(
    useImageToVideo ? "/image_to_video" : "/text_to_video",
    providerConfig.baseUrl
  );
  const headers = buildRunwayHeaders(token);

  // prettier-ignore
  const upstreamBody: { model: typeof model; promptText: typeof body.prompt; ratio: typeof ratio; duration: typeof duration; promptImage?: typeof promptImage; seed?: number } = {
    model,
    promptText: body.prompt,
    ratio, duration,
  };

  if (useImageToVideo) upstreamBody.promptImage = promptImage;
  if (typeof body.seed === "number" && Number.isFinite(body.seed)) {
    upstreamBody.seed = Math.max(0, Math.floor(body.seed));
  }

  if (log) {
    const promptPreview = String(body.prompt ?? "").slice(0, 60);
    log.info(
      "VIDEO",
      `${provider}/${model} (runway ${useImageToVideo ? "image_to_video" : "text_to_video"}) | prompt: "${promptPreview}..."`
    );
  }

  try {
    const submitResponse = await fetch(submitUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(upstreamBody),
    });

    if (!submitResponse.ok) {
      const errorText = await readErrorTextWithinCap(submitResponse);
      if (log) {
        log.error(
          "VIDEO",
          `${provider} submit error ${submitResponse.status}: ${errorText.slice(0, 200)}`
        );
      }
      saveCallLog({
        method: "POST",
        path: "/v1/videos/generations",
        status: submitResponse.status,
        model: `${provider}/${model}`,
        provider,
        duration: Date.now() - startTime,
        error: errorText.slice(0, 500),
      }).catch(() => {});
      return { success: false, status: submitResponse.status, error: errorText };
    }

    const submitData = await readJsonWithinCap(submitResponse);
    const taskId = typeof submitData?.id === "string" ? submitData.id : "";
    if (!taskId) {
      const errorText = `Runway submit did not return task id: ${JSON.stringify(submitData).slice(0, 400)}`;
      saveCallLog({
        method: "POST",
        path: "/v1/videos/generations",
        status: 502,
        model: `${provider}/${model}`,
        provider,
        duration: Date.now() - startTime,
        error: errorText,
      }).catch(() => {});
      return { success: false, status: 502, error: errorText };
    }

    const deadline = Date.now() + timeoutMs;
    let lastTask = null;

    while (Date.now() < deadline) {
      const taskResponse = await fetch(
        buildRunwayApiUrl(`/tasks/${encodeURIComponent(taskId)}`, providerConfig.baseUrl),
        { method: "GET", headers, ...(signal ? { signal } : {}) }
      );

      if (!taskResponse.ok) {
        const errorText = await readErrorTextWithinCap(taskResponse);
        // The capped read swallows its own failure, an abort included: re-check the signal.
        if (signal?.aborted) return abortedVideoResult();
        if (log) {
          log.error(
            "VIDEO",
            `${provider} poll error ${taskResponse.status}: ${errorText.slice(0, 200)}`
          );
        }
        saveCallLog({
          method: "POST",
          path: "/v1/videos/generations",
          status: taskResponse.status,
          model: `${provider}/${model}`,
          provider,
          duration: Date.now() - startTime,
          error: errorText.slice(0, 500),
          responseBody: { taskId, stage: "poll" },
        }).catch(() => {});
        return { success: false, status: taskResponse.status, error: errorText };
      }

      const task = await readJsonWithinCap(taskResponse);
      lastTask = task;
      const status = String(task?.status || "").toUpperCase();

      if (status === "SUCCEEDED") {
        const videos = await normalizeRunwayVideoResult(task, body, signal);
        saveCallLog({
          method: "POST",
          path: "/v1/videos/generations",
          status: 200,
          model: `${provider}/${model}`,
          provider,
          duration: Date.now() - startTime,
          responseBody: { videos_count: videos.length, taskId, mode: "async" },
        }).catch(() => {});
        return {
          success: true,
          data: { created: Math.floor(Date.now() / 1000), data: videos },
        };
      }

      if (RUNWAY_TERMINAL_FAILURE_STATUSES.has(status)) {
        const errorText =
          extractRunwayFailureMessage(task) || `Runway task failed with status ${status}`;
        saveCallLog({
          method: "POST",
          path: "/v1/videos/generations",
          status: 502,
          model: `${provider}/${model}`,
          provider,
          duration: Date.now() - startTime,
          error: errorText.slice(0, 500),
          responseBody: { taskId, status },
        }).catch(() => {});
        return { success: false, status: 502, error: errorText };
      }

      await sleep(pollIntervalMs, signal);
      if (signal?.aborted) return abortedVideoResult();
    }

    const timeoutError = `Runway task timeout after ${timeoutMs}ms (taskId=${taskId}, status=${String(
      lastTask?.status || "unknown"
    )})`;
    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status: 504,
      model: `${provider}/${model}`,
      provider,
      duration: Date.now() - startTime,
      error: timeoutError,
      responseBody: { taskId, status: lastTask?.status ?? null },
    }).catch(() => {});
    return { success: false, status: 504, error: timeoutError };
  } catch (err) {
    if (signal?.aborted) return abortedVideoResult();
    if (log) log.error("VIDEO", `${provider} runway error: ${err.message}`);
    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status: 502,
      model: `${provider}/${model}`,
      provider,
      duration: Date.now() - startTime,
      error: err.message,
    }).catch(() => {});
    return {
      success: false,
      status: 502,
      error: sanitizeErrorMessage(err) || "Video provider error",
    };
  }
}

const RUNWAY_TERMINAL_FAILURE_STATUSES = new Set([
  "FAILED",
  "CANCELED",
  "CANCELLED",
  "ABORTED",
  "DELETED",
]);

/** Downloads a finished Haiper video and builds the handler result. */
async function deliverHaiperVideo({ videoUrl, model, provider, startTime, signal }) {
  let buf: Buffer;
  try {
    buf = await downloadResultVideo(videoUrl, signal);
  } catch (err) {
    if (signal?.aborted) return abortedVideoResult();
    return { success: false, status: 502, error: resultVideoErrorText(err) };
  }
  saveCallLog({
    method: "POST",
    path: "/v1/videos/generations",
    status: 200,
    model: `${provider}/${model}`,
    provider,
    duration: Date.now() - startTime,
  }).catch(() => {});
  return {
    success: true,
    data: {
      created: Math.floor(Date.now() / 1000),
      data: [{ b64_json: buf.toString("base64"), format: "mp4" }],
    },
  };
}

/** Log an unreadable Haiper submission answer and turn it into a 502 handler result. */
function haiperSubmissionReadFailure(
  err: Error,
  { provider, model, startTime }: { provider: string; model: string; startTime: number }
) {
  saveCallLog({
    method: "POST",
    path: "/v1/videos/generations",
    status: 502,
    model: `${provider}/${model}`,
    provider,
    duration: Date.now() - startTime,
    error: err.message,
  }).catch(() => {});
  return {
    success: false,
    status: 502,
    error: sanitizeErrorMessage(err) || "Video provider error",
  };
}

async function handleHaiperVideoGeneration({
  model,
  provider,
  providerConfig,
  body,
  credentials,
  log,
  signal = null,
}) {
  const startTime = Date.now();
  const token = credentials?.apiKey || "";
  const res = await fetch(providerConfig.baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", HAIPER_KEY: token },
    body: JSON.stringify({ prompt: body.prompt, duration: 4, aspect_ratio: "16:9" }),
  });
  if (!res.ok) {
    const errorText = await readErrorTextWithinCap(res);
    saveCallLog({
      method: "POST",
      path: "/v1/videos/generations",
      status: res.status,
      model: `${provider}/${model}`,
      provider,
      duration: Date.now() - startTime,
      error: errorText.slice(0, 500),
    }).catch(() => {});
    return { success: false, status: res.status, error: errorText };
  }
  let job_id: unknown;
  try {
    ({ job_id } = await readJsonWithinCap(res));
  } catch (err) {
    // An over-cap (or unparsable) submission answer is a provider failure, not a rejection.
    return haiperSubmissionReadFailure(err, { provider, model, startTime });
  }
  const deadline = Date.now() + 300000;
  while (Date.now() < deadline) {
    const status = await pollJsonAfter(
      5000,

      `${providerConfig.statusUrl}/${job_id}`,
      { HAIPER_KEY: token },
      signal
    );
    if (status === POLL_ABORTED) return abortedVideoResult();
    if (status.status === "completed" || status.status === "succeeded") {
      const videoUrl = status.creation_url || status.output?.video_url;
      if (videoUrl) {
        return deliverHaiperVideo({ videoUrl, model, provider, startTime, signal });
      }
    }
    if (status.status === "failed") {
      saveCallLog({
        method: "POST",
        path: "/v1/videos/generations",
        status: 502,
        model: `${provider}/${model}`,
        provider,
        duration: Date.now() - startTime,
        error: "Haiper video generation failed",
      }).catch(() => {});
      return { success: false, status: 502, error: "Haiper video generation failed" };
    }
  }
  saveCallLog({
    method: "POST",
    path: "/v1/videos/generations",
    status: 504,
    model: `${provider}/${model}`,
    provider,
    duration: Date.now() - startTime,
    error: "Haiper video generation timed out",
  }).catch(() => {});
  return { success: false, status: 504, error: "Haiper video generation timed out" };
}
