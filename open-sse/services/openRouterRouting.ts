import { z } from "zod";

import { readRegisteredSettings } from "../utils/registeredSettingsReader.ts";
import {
  OPENROUTER_ROUTING_SETTING,
  openRouterQuantizationsSchema,
  openRouterRoutingSchema,
  type OpenRouterRouting,
} from "../config/openRouterRouting.ts";

type Quantization = NonNullable<OpenRouterRouting["quantizations"]>[number];
type Endpoint = "completion" | "image" | "video" | "audio";
type RequestBody = Record<string, unknown>;
type RoutingFailure = { status: number; error: string };
type RoutingResult = { body: RequestBody } | RoutingFailure;

const providerPreferencesSchema = z.looseObject({
  zdr: z.boolean().nullish(),
  quantizations: openRouterQuantizationsSchema.nullish(),
});

const quantizationFamilies = new Map<Quantization, Quantization[]>([
  ["fp4", ["fp4", "mxfp4", "nvfp4"]],
  ["fp8", ["fp8", "mxfp8"]],
]);

// These proprietary model families do not publish their serving precision.
const undisclosedPrecisionModels = [
  /^anthropic\/claude(?:-|$)/,
  /^openai\/(?:gpt-(?!oss(?:-|:|$))|chatgpt-|o[1-9](?:-|:|$)|text-embedding-)/,
  /^google\/gemini-/,
  /^x-ai\/grok-(?:[3-9](?:[.:-]|$)|build-)/,
];

function allModelsHaveUndisclosedPrecision(body: RequestBody): boolean {
  if (body.preset != null) return false;
  const models = [body.model, ...(Array.isArray(body.models) ? body.models : [])].filter(
    (model) => model != null
  );
  return (
    models.length > 0 &&
    models.every(
      (model) =>
        typeof model === "string" &&
        !model.includes("@preset/") &&
        undisclosedPrecisionModels.some((pattern) => pattern.test(model))
    )
  );
}

function intersectQuantizations(
  allowed: Quantization[],
  requested: Quantization[]
): Quantization[] {
  const expand = (formats: Quantization[]) =>
    formats.flatMap((format) => quantizationFamilies.get(format) ?? [format]);
  const requestedFormats = new Set(expand(requested));
  const intersection = new Set(expand(allowed).filter((format) => requestedFormats.has(format)));
  for (const [family, members] of quantizationFamilies) {
    if (members.every((member) => intersection.has(member))) {
      for (const member of members) {
        if (member !== family) intersection.delete(member);
      }
    } else {
      intersection.delete(family);
    }
  }
  return [...intersection];
}

export async function readOpenRouterRouting() {
  const settings = await readRegisteredSettings();
  return openRouterRoutingSchema.nullable().safeParse(settings[OPENROUTER_ROUTING_SETTING] ?? null);
}

function enforceMediaZdr(
  endpoint: "image" | "video",
  policy: OpenRouterRouting,
  callerRequiresZdr: boolean
): RoutingFailure | null {
  const exception =
    endpoint === "image" ? policy.allowImageWithoutZdr : policy.allowVideoWithoutZdr;
  if (!callerRequiresZdr && (!policy.zdr || exception)) return null;
  const reason =
    endpoint === "image"
      ? "ZDR enforcement for dedicated OpenRouter image requests is unverified"
      : "OpenRouter video generation is ineligible for ZDR";
  return { status: 400, error: `${reason}. The ZDR requirement blocks this request.` };
}

function applyRouting(
  body: RequestBody,
  policy: OpenRouterRouting,
  endpoint: Endpoint
): RoutingResult {
  const supplied = providerPreferencesSchema.safeParse(body.provider ?? {});
  if (!supplied.success) {
    return { status: 400, error: "Invalid OpenRouter provider preferences" };
  }

  const preferences = supplied.data;
  const callerRequiresZdr = preferences.zdr === true;
  if (endpoint === "image" || endpoint === "video") {
    return enforceMediaZdr(endpoint, policy, callerRequiresZdr) ?? { body };
  }

  if (policy.zdr) preferences.zdr = true;
  if (
    endpoint === "completion" &&
    policy.quantizations &&
    !allModelsHaveUndisclosedPrecision(body)
  ) {
    const formats = preferences.quantizations
      ? intersectQuantizations(policy.quantizations, preferences.quantizations)
      : policy.quantizations;
    if (formats.length === 0) {
      return {
        status: 400,
        error: "OpenRouter request quantizations conflict with the routing policy",
      };
    }
    preferences.quantizations = formats;
  }
  return Object.keys(preferences).length ? { body: { ...body, provider: preferences } } : { body };
}

export async function applyOpenRouterRouting(
  body: RequestBody,
  endpoint: Endpoint
): Promise<RoutingResult> {
  try {
    const saved = await readOpenRouterRouting();
    if (saved.success) return applyRouting(body, saved.data ?? {}, endpoint);
  } catch (error) {
    console.error("[OPENROUTER] Failed to read routing policy", error);
  }
  return { status: 503, error: "OpenRouter routing policy is unavailable" };
}
