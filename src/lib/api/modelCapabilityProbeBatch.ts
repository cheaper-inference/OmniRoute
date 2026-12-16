import Bottleneck from "bottleneck";
import { POST as postChatCompletion } from "@/app/api/v1/chat/completions/handler";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import {
  getModelCapabilityProbes,
  saveModelCapabilityProbes,
} from "@/lib/db/modelCapabilityProbes";
import { getProviderNodeById, getRawProviderConnections } from "@/lib/db/providers";
import { getCachedSettings } from "@/lib/db/readCache";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import {
  ASSESSMENT_PROBE_MARK,
  chatProbeLeavesNoConversation,
} from "@/lib/providers/chatProbePolicy";
import { getProviderAlias } from "@/shared/constants/providers";
import { OMNIROUTE_RESPONSE_HEADERS } from "@/shared/constants/headers";
import {
  modelProbeKey,
  shouldPauseCapabilityProbes,
  type ModelProbeCapability,
  type ModelProbeResult,
  type ModelProbeTarget,
} from "@/shared/contracts/modelCapabilityProbes";
import { isFreeModel, providerHasFreeModels } from "@/shared/utils/freeModels";
import { runAsProbe } from "@/shared/utils/probeOrigin";
import { getComboForModel, getModelInfoOrRetirementResponse } from "@/sse/services/model";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { withRateLimit } from "@omniroute/open-sse/services/rateLimitManager";
import { getTrustedLocalRateLimitError } from "@omniroute/open-sse/services/rateLimitManager/errors";
import { errorResponse } from "@omniroute/open-sse/utils/error";
import { buildInternalChatRequest, detectTestKind } from "./modelTestRunner";
import { measureModelCapabilities } from "./modelCapabilityProbe";

const globalLimit = new Bottleneck({ maxConcurrent: 4 });
const providerLimits = new Bottleneck.Group({ maxConcurrent: 1, timeout: 60_000 });
providerLimits.on("created", (limiter) => limiter.chain(globalLimit));

type Connection = Awaited<ReturnType<typeof getRawProviderConnections>>[number];
type ResolvedTarget = ModelProbeTarget & { provider: string; resolvedModel: string };

function isChatProbeKind(kind: ReturnType<typeof detectTestKind>): boolean {
  return !(
    kind.isAudioSpeech ||
    kind.isAudioTranscription ||
    kind.isEmbedding ||
    kind.isRerank ||
    kind.isNonChatGeneration
  );
}

async function resolveTarget(
  target: ModelProbeTarget,
  connection: Connection,
  hidePaid: boolean
): Promise<ResolvedTarget | null> {
  const provider = String(connection.provider);
  if (isReservedComboName(target.model) || (await getComboForModel(target.model))) return null;
  if (await isConnectionUnavailableToAuxiliaryActivity(target.connectionId)) return null;
  if (!(await chatProbeLeavesNoConversation(provider))) return null;

  const info = await getModelInfoOrRetirementResponse(target.model);
  if (info instanceof Response || info.provider !== provider || typeof info.model !== "string")
    return null;
  const model = info.model;
  if (isModelExcludedByConnection(model, connection.providerSpecificData)) return null;
  if (hidePaid && !(providerHasFreeModels(provider) && isFreeModel(provider, { id: model })))
    return null;

  const node = await getProviderNodeById(provider);
  const apiType = typeof node?.apiType === "string" ? node.apiType : undefined;
  const kind = detectTestKind(target.model, info, apiType);
  if (!isChatProbeKind(kind)) return null;
  return { ...target, provider, resolvedModel: model };
}

function matchesProbedTarget(response: Response, target: ResolvedTarget): boolean {
  const headers = response.headers;
  return (
    headers.get(OMNIROUTE_RESPONSE_HEADERS.provider) === getProviderAlias(target.provider) &&
    headers.get(OMNIROUTE_RESPONSE_HEADERS.model) === target.resolvedModel &&
    headers.get(OMNIROUTE_RESPONSE_HEADERS.decision)?.startsWith("strategy=single;") === true &&
    headers.get(OMNIROUTE_RESPONSE_HEADERS.cacheHit) === "false"
  );
}

function bridgedMediaInput(response: Response, capability: ModelProbeCapability) {
  return (
    (capability === "vision" || capability === "audioInput") &&
    response.headers.has("x-omniroute-modality-bridge")
  );
}

async function dispatchProbe(
  target: ResolvedTarget,
  capability: ModelProbeCapability,
  body: Record<string, unknown>,
  batchSignal: AbortSignal
): Promise<Response> {
  const signal = AbortSignal.any([batchSignal, AbortSignal.timeout(10_000)]);
  signal.throwIfAborted();
  const request = buildInternalChatRequest(body, signal, target.connectionId);
  request.headers.set("X-Internal-Test", ASSESSMENT_PROBE_MARK);
  try {
    const response = (await withRateLimit(
      target.provider,
      target.connectionId,
      target.model,
      () => runAsProbe(() => postChatCompletion(request), { isolateFailures: true }),
      signal
    )) as Response;
    signal.throwIfAborted();
    if (
      response.ok &&
      (!matchesProbedTarget(response, target) || bridgedMediaInput(response, capability))
    ) {
      await response.body?.cancel();
      return errorResponse(503, "The gateway did not return a direct model response for the probe");
    }
    return response;
  } catch (error) {
    if (getTrustedLocalRateLimitError(error)?.status === 429) {
      return errorResponse(429, "The connection is rate limited");
    }
    throw error;
  }
}

async function probeTarget(target: ResolvedTarget, probeAudio: boolean, signal: AbortSignal) {
  const now = Date.now();
  const cached = getModelCapabilityProbes(target, now);
  const verdicts = await measureModelCapabilities(
    target.model,
    cached.capabilities,
    probeAudio,
    now,
    (capability, body) => dispatchProbe(target, capability, body, signal)
  );
  if (!signal.aborted && Object.keys(verdicts).length > 0) {
    saveModelCapabilityProbes(target, verdicts, Date.now());
  }
  // Project the public target fields, including when no evidence has been stored yet.
  return getModelCapabilityProbes({ connectionId: target.connectionId, model: target.model });
}

export async function runModelCapabilityProbeBatch(
  targets: ModelProbeTarget[],
  probeAudio: boolean,
  signal: AbortSignal
): Promise<ModelProbeResult[]> {
  const activeConnections = await getRawProviderConnections({ isActive: true });
  const connections = new Map(activeConnections.map((connection) => [connection.id, connection]));
  const hidePaid = (await getCachedSettings()).hidePaidModels === true;
  const uniqueTargets = new Map(targets.map((target) => [modelProbeKey(target), target]));
  const blockedConnections = new Set<string>();
  const results = await Promise.allSettled(
    [...uniqueTargets.values()].map(async (target) => {
      const connection = connections.get(target.connectionId);
      if (!connection || signal.aborted) return null;
      return providerLimits.key(String(connection.provider)).schedule(async () => {
        if (signal.aborted || blockedConnections.has(target.connectionId)) return null;
        const resolved = await resolveTarget(target, connection, hidePaid);
        if (!resolved) return null;
        const result = await probeTarget(resolved, probeAudio, signal);
        if (shouldPauseCapabilityProbes(result.capabilities)) {
          blockedConnections.add(target.connectionId);
        }
        return result;
      });
    })
  );
  return results.flatMap((result) => {
    if (result.status === "rejected") throw result.reason;
    return result.value ? [result.value] : [];
  });
}
