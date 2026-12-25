/** Which of a combo's targets an `emissary` combo may use right now. */
import { errorResponseWithComboDiagnostics } from "../../utils/error.ts";
import { logger } from "../../utils/logger.ts";
import type { EmissaryRoutingContext } from "../autoCombo/emissaryStrategy.ts";
import { normalizeAutoConnectionScope } from "../combo/autoConnectionScope.ts";
import { splitFingerprintPin } from "../combo/fingerprintExpansion.ts";
import type { ResolvedComboTarget } from "../combo/types.ts";
import { parseModel } from "../model.ts";
import { getCachedProviderPoolConnections } from "../providerConnectionPool.ts";
import { resolveProviderAlias } from "../providerAlias.ts";
import type { EmissaryHost } from "./host.ts";
import { createLogLimiter } from "./logLimit.ts";
import type { EmissaryRoutingConfig } from "./schema.ts";
import {
  connectionUsageBlock,
  describeUsageBlock,
  isStreamingRequest,
  upstreamFormat,
  type UsageBlockReason,
} from "./usageCapability.ts";

const log = logger("EMISSARY");
const shouldLog = createLogLimiter();

export type UsageStep = Pick<
  ResolvedComboTarget,
  "modelStr" | "provider" | "connectionId" | "allowedConnectionIds"
>;

export interface BlockedModel {
  modelStr: string;
  provider: string;
  reason: UsageBlockReason;
}

interface Connection {
  id: string;
  provider?: string;
  authType?: string | null;
  isActive?: boolean;
  providerSpecificData?: unknown;
}

/** The request facts that decide the upstream format. */
interface UsageRequest {
  streaming: boolean;
  sourceFormat: string | null;
}

/** A model string with its provider alias resolved, so `cx/m` and `codex/m` compare equal. */
export function targetKey(modelStr: string): string {
  const { provider, model, extendedContext } = parseModel(modelStr);
  if (!provider || !model) return modelStr;
  return `${provider}/${model}${extendedContext ? "[1m]" : ""}`;
}

const realId = (id: string) => splitFingerprintPin(id)?.realConnectionId ?? id;

function idScope(ids: readonly string[] | null | undefined): ReadonlySet<string> | null {
  return normalizeAutoConnectionScope(ids?.map(realId));
}

/** The active connections that could serve this step. A failed lookup counts as none. */
async function servingConnections(
  step: UsageStep,
  getConnections: typeof getCachedProviderPoolConnections,
  keyScope: ReadonlySet<string> | null
): Promise<Connection[]> {
  let rows: Connection[];
  try {
    const provider = resolveProviderAlias(step.provider) ?? step.provider;
    rows = (await getConnections({ provider, isActive: true })) as Connection[];
  } catch {
    return [];
  }
  const own = step.connectionId
    ? new Set([realId(step.connectionId)])
    : idScope(step.allowedConnectionIds);
  return rows.filter(
    (row) =>
      row.isActive !== false && (!keyScope || keyScope.has(row.id)) && (!own || own.has(row.id))
  );
}

/** Custom nodes are named by prefix in a combo; their format comes from the connection's node id. */
function formatProvider(step: UsageStep, connection: Connection | null): string {
  const own = connection?.provider;
  return own && /^(openai|anthropic)-compatible-/.test(own) ? own : step.provider;
}

/** Whether any of these connections turned stream usage off. */
function usageTurnedOff(connections: Connection[]): boolean {
  return connections.some(
    (connection) =>
      (connection.providerSpecificData as { disableStreamOptions?: unknown } | null | undefined)
        ?.disableStreamOptions
  );
}

/** Which of the connections can report usage, or why none of them can. */
async function judgeStep(
  step: UsageStep,
  connections: Connection[],
  host: EmissaryHost,
  request: UsageRequest
): Promise<{ able: Connection[]; reason: UsageBlockReason | null }> {
  let formats: Awaited<ReturnType<EmissaryHost["modelFormats"]>> | undefined;
  if (usageTurnedOff(connections) && host.reportsUsage(step.provider)) {
    try {
      formats = await host.modelFormats(step.modelStr, step.provider);
    } catch {
      // Without the overrides the format is unknown, and a wrong 400 is the worse mistake.
      return { able: connections, reason: null };
    }
  }
  const check = (connection: Connection | null) =>
    connectionUsageBlock({
      host,
      provider: formatProvider(step, connection),
      modelStr: step.modelStr,
      connection,
      formats,
      ...request,
    });
  if (connections.length === 0) return { able: [], reason: check(null) };
  const verdicts = connections.map((connection) => ({ connection, reason: check(connection) }));
  const able = verdicts.filter((verdict) => !verdict.reason).map((verdict) => verdict.connection);
  return { able, reason: able.length > 0 ? null : verdicts[0].reason };
}

/** The format this step's request is sent in. Its accounts are taken to share one. */
export async function stepTargetFormat(
  step: UsageStep,
  host: EmissaryHost,
  sourceFormat: string | null
): Promise<string> {
  const [connections, formats] = await Promise.all([
    servingConnections(step, getCachedProviderPoolConnections, null),
    host.modelFormats(step.modelStr, step.provider),
  ]);
  const connection = connections[0] ?? null;
  const provider = formatProvider(step, connection);
  return upstreamFormat({
    provider: resolveProviderAlias(provider) ?? provider,
    modelStr: step.modelStr,
    settings: (connection?.providerSpecificData ?? {}) as Record<string, unknown>,
    sourceFormat,
    formats,
  });
}

/** One entry per model, and only for models that no step can serve. */
function unservedModels(verdicts: { step: UsageStep; reason: UsageBlockReason | null }[]) {
  const served = new Set(verdicts.filter((v) => !v.reason).map((v) => targetKey(v.step.modelStr)));
  const blocked = new Map<string, BlockedModel>();
  for (const { step, reason } of verdicts) {
    const key = targetKey(step.modelStr);
    if (!reason || served.has(key)) continue;
    blocked.set(key, { modelStr: step.modelStr, provider: step.provider, reason });
  }
  return [...blocked.values()];
}

/** Without a host only the mapping is applied: usage isn't checked. */
export async function resolveEmissaryPool(args: {
  host: EmissaryHost | null;
  targets: ResolvedComboTarget[];
  config: EmissaryRoutingConfig;
  streaming: boolean;
  sourceFormat: string | null;
  apiKeyAllowedConnections?: string[] | null;
  getConnections?: typeof getCachedProviderPoolConnections;
}): Promise<{
  usable: ResolvedComboTarget[];
  blocked: BlockedModel[];
  subscriptionModels: ReadonlySet<string>;
}> {
  const { host, config, streaming, sourceFormat } = args;
  const getConnections = args.getConnections ?? getCachedProviderPoolConnections;
  const keyScope = idScope(args.apiKeyAllowedConnections);
  const mapped = new Map<string, string[]>();
  for (const target of config.models.flatMap((model) => model.targets)) {
    const key = targetKey(target);
    mapped.set(key, [...(mapped.get(key) ?? []), target]);
  }

  const subscriptionModels = new Set<string>();
  const verdicts = await Promise.all(
    args.targets.flatMap((target) => {
      const names = mapped.get(targetKey(target.modelStr));
      if (!names) return [];
      return [
        (async () => {
          if (!host) return { step: target, reason: null };
          const connections = await servingConnections(target, getConnections, keyScope);
          const request = { streaming, sourceFormat };
          const { able, reason } = await judgeStep(target, connections, host, request);
          if (able.some((connection) => host.isSubscriptionAuth(connection.authType))) {
            for (const name of names) subscriptionModels.add(name);
          }
          const narrow =
            !target.connectionId && able.length > 0 && able.length < connections.length;
          const step = narrow
            ? { ...target, allowedConnectionIds: able.map((connection) => connection.id) }
            : target;
          return { step, reason };
        })(),
      ];
    })
  );

  return {
    usable: verdicts.filter((verdict) => !verdict.reason).map((verdict) => verdict.step),
    blocked: unservedModels(verdicts),
    subscriptionModels,
  };
}

/** A bug in the usage check leaves only the mapping: the request is served all the same. */
async function poolForRequest(
  host: EmissaryHost | null,
  targets: ResolvedComboTarget[],
  config: EmissaryRoutingConfig,
  request: Omit<EmissaryRoutingContext, "subscriptionModels">
): ReturnType<typeof resolveEmissaryPool> {
  const { body, requestHeaders, sourceFormat, apiKeyAllowedConnections, comboName } = request;
  const args = { targets, config, sourceFormat, apiKeyAllowedConnections };
  try {
    const streaming = isStreamingRequest(body, requestHeaders, sourceFormat);
    return await resolveEmissaryPool({ ...args, host, streaming });
  } catch {
    // The error itself stays out of the log: its message could hold request data.
    if (shouldLog("error", comboName, "internal_error")) {
      log.error("Emissary usage check failed", { combo: comboName, reason: "internal_error" });
    }
    return resolveEmissaryPool({ ...args, host: null, streaming: true });
  }
}

/**
 * What the auto resolver starts an `emissary` combo from: its targets and the strategy's context,
 * or the 400 when no mapped model can report usage. Without a valid config, or a mapped model that
 * is still in the combo, every target stays and Emissary isn't asked.
 */
export async function prepareEmissaryRouting(
  host: EmissaryHost | null,
  targets: ResolvedComboTarget[],
  request: Omit<EmissaryRoutingContext, "subscriptionModels">
): Promise<
  { earlyResponse: Response } | { targets: ResolvedComboTarget[]; context: EmissaryRoutingContext }
> {
  const { resolution } = request;
  if (resolution.valid !== true) {
    return { targets, context: { ...request, subscriptionModels: new Set() } };
  }
  const { usable, blocked, subscriptionModels } = await poolForRequest(
    host,
    targets,
    resolution.config,
    request
  );
  if (usable.length === 0) {
    if (blocked.length > 0) return { earlyResponse: emissaryUsageRequiredResponse(blocked) };
    // None of the mapped models is in the combo any more: its other models serve.
    return { targets, context: { ...request, resolution: { valid: false }, subscriptionModels } };
  }
  return { targets: usable, context: { ...request, subscriptionModels } };
}

/** For saving a combo: assumes a streaming chat request and no key scope. */
export async function findUsageBlocks(
  steps: UsageStep[],
  host: EmissaryHost,
  getConnections: typeof getCachedProviderPoolConnections = getCachedProviderPoolConnections
): Promise<BlockedModel[]> {
  const verdicts = await Promise.all(
    steps.map(async (step) => {
      const connections = await servingConnections(step, getConnections, null);
      const request = { streaming: true, sourceFormat: "openai" };
      return { step, reason: (await judgeStep(step, connections, host, request)).reason };
    })
  );
  return unservedModels(verdicts);
}

export function emissaryUsageRequiredResponse(blocked: BlockedModel[]): Response {
  // One sentence per model: the error sanitizer drops everything after a newline.
  const lines = blocked.map(({ modelStr, reason }) => `${modelStr}: ${describeUsageBlock(reason)}`);
  return errorResponseWithComboDiagnostics(
    400,
    [
      "Emissary routing needs token usage, and none of this combo's mapped models can report it.",
      ...lines,
    ].join(" "),
    {
      poolSize: blocked.length,
      attempted: 0,
      excluded: blocked.map(({ provider, modelStr, reason }) => ({
        provider,
        model: modelStr,
        reason,
      })),
      attemptOrder: [],
      terminalReason: "emissary_usage_required",
    },
    { code: "emissary_usage_required", type: "invalid_request_error" }
  );
}
