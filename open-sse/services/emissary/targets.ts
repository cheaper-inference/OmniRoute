/** Which of a combo's targets an `emissary` combo may use right now. */
import { errorResponseWithComboDiagnostics } from "../../utils/error.ts";
import { normalizeAutoConnectionScope } from "../combo/autoConnectionScope.ts";
import { splitFingerprintPin } from "../combo/fingerprintExpansion.ts";
import type { ResolvedComboTarget } from "../combo/types.ts";
import { parseModel } from "../model.ts";
import { getCachedProviderPoolConnections } from "../providerConnectionPool.ts";
import { resolveProviderAlias } from "../providerAlias.ts";
import type { EmissaryHost } from "./host.ts";
import type { EmissaryRoutingConfig } from "./schema.ts";
import {
  connectionUsageBlock,
  describeUsageBlock,
  type UsageBlockReason,
} from "./usageCapability.ts";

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

/** A model string with its provider alias resolved, so `cx/m` and `codex/m` compare equal. */
function targetKey(modelStr: string): string {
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

/** Why none of the connections can report usage, or which of them can. */
function judgeStep(
  step: UsageStep,
  connections: Connection[],
  host: Pick<EmissaryHost, "reportsUsage">,
  streaming: boolean
): { able: Connection[]; reason: UsageBlockReason | null } {
  const check = (connection: Connection | null) =>
    connectionUsageBlock({
      host,
      provider: formatProvider(step, connection),
      modelStr: step.modelStr,
      connection,
      streaming,
    });
  if (connections.length === 0) return { able: [], reason: check(null) };
  const verdicts = connections.map((connection) => ({ connection, reason: check(connection) }));
  const able = verdicts.filter((verdict) => !verdict.reason).map((verdict) => verdict.connection);
  return { able, reason: able.length > 0 ? null : verdicts[0].reason };
}

/** One entry per model, and only for models that no step can serve. */
function unservedModels(verdicts: { step: UsageStep; reason: UsageBlockReason | null }[]) {
  const served = new Set(verdicts.filter((v) => !v.reason).map((v) => v.step.modelStr));
  const blocked = new Map<string, BlockedModel>();
  for (const { step, reason } of verdicts) {
    if (!reason || served.has(step.modelStr)) continue;
    blocked.set(step.modelStr, { modelStr: step.modelStr, provider: step.provider, reason });
  }
  return [...blocked.values()];
}

export async function resolveEmissaryPool(args: {
  host: EmissaryHost;
  targets: ResolvedComboTarget[];
  config: EmissaryRoutingConfig;
  streaming: boolean;
  checkUsage: boolean;
  apiKeyAllowedConnections?: string[] | null;
  getConnections?: typeof getCachedProviderPoolConnections;
}): Promise<{
  usable: ResolvedComboTarget[];
  blocked: BlockedModel[];
  subscriptionModels: ReadonlySet<string>;
}> {
  const { host, config, streaming, checkUsage } = args;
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
          const connections = await servingConnections(target, getConnections, keyScope);
          if (connections.some((connection) => host.isSubscriptionAuth(connection.authType))) {
            for (const name of names) subscriptionModels.add(name);
          }
          if (!checkUsage) return { step: target, reason: null };
          const { able, reason } = judgeStep(target, connections, host, streaming);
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

/** For saving a combo: assumes streaming and every connection the key scope could allow. */
export async function findUsageBlocks(
  steps: UsageStep[],
  host: EmissaryHost,
  getConnections: typeof getCachedProviderPoolConnections = getCachedProviderPoolConnections
): Promise<BlockedModel[]> {
  const verdicts = await Promise.all(
    steps.map(async (step) => {
      const connections = await servingConnections(step, getConnections, null);
      return { step, reason: judgeStep(step, connections, host, true).reason };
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
      "Emissary routing needs token usage, and no model in this combo can report it.",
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
