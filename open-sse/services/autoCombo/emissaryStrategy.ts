/**
 * `emissary` auto-router strategy: Emissary ranks the combo's mapped models for each request, and
 * the fallback strategy (`rules`) picks the connection within a model.
 *
 * - Its answer becomes `ownedOrder`: one group of the pool's models per label, best first.
 * - It fails open. On any problem the default label's models are served first, then the other
 *   mapped ones, with `emissary: fallback (<reason>)` as the reason. A request never fails here.
 * - One decision per request: the request scope (emissary/scope.ts) keeps the outcome, and a
 *   second resolution of the same combo applies it to its own pool.
 * - Reasons and log lines hold codes, decision ids and the combo's own labels: never the key, a
 *   URL, the prompt, or a label or message that only Emissary sent.
 */
import { FORMATS } from "../../translator/formats.ts";
import { logger } from "../../utils/logger.ts";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import { sharedEmissaryBreaker, type EmissaryBreaker } from "../emissary/breaker.ts";
import {
  requestRoute,
  resolveEmissaryEndpoint,
  routeRequestTooLarge,
  type EmissaryEffort,
  type EmissaryEndpoint,
  type EmissaryTransport,
  type RouteAnswer,
  type RouteRequest,
} from "../emissary/client.ts";
import { recordComboRouterDecision } from "../combo/decisionTrace.ts";
import { buildRouteBody, forwardedHeaders, hashSession } from "../emissary/routeBody.ts";
import { buildRouterConfig } from "../emissary/routerConfig.ts";
import type { EmissaryConfigResolution, EmissaryRoutingConfig } from "../emissary/schema.ts";
import {
  currentEmissaryScope,
  type EmissaryDecision,
  type EmissaryFallback,
  type EmissaryFallbackReason,
  type EmissaryOutcome,
  type EmissaryScope,
} from "../emissary/scope.ts";
import { targetKey } from "../emissary/targets.ts";
import { extractExternalSessionId } from "../sessionManager.ts";
import type { RouterStrategy, RoutingContext, RoutingDecision } from "./routerStrategy.ts";
import type { ProviderCandidate } from "./scoring.ts";

const log = logger("EMISSARY");

const LOG_INTERVAL_MS = 60_000;
const ROUTED_FORMATS: ReadonlySet<string | null> = new Set([
  FORMATS.OPENAI,
  FORMATS.CLAUDE,
  FORMATS.OPENAI_RESPONSES,
]);
const COUNTED_FAILURES: ReadonlySet<EmissaryFallbackReason> = new Set([
  "timeout",
  "network_error",
  "http_5xx",
]);
/** Failures the operator has to fix. */
const OPERATOR_ERRORS: ReadonlySet<EmissaryFallbackReason> = new Set([
  "unauthorized",
  "invalid_router_config",
]);

/** What the strategy needs from the request; set only for an `emissary` combo. */
export interface EmissaryRoutingContext {
  resolution: EmissaryConfigResolution;
  comboName: string;
  body: Record<string, unknown>;
  sourceFormat: string | null;
  requestHeaders: Headers | Record<string, unknown> | null;
  apiKeyId: string | null;
  apiKeyAllowedConnections: string[] | null;
  /** Models served through a subscription, which have no API price. */
  subscriptionModels: ReadonlySet<string>;
  /** The combo invocation id, sent as `request_id`. */
  invocationId: string | null;
  signal: AbortSignal | null;
}

export interface EmissaryStrategyOptions {
  /** Picks the connection within a label, and takes over when there is no default to serve. */
  fallback: RouterStrategy;
  transport?: EmissaryTransport;
  breaker?: EmissaryBreaker;
  resolveEndpoint?: typeof resolveEmissaryEndpoint;
}

/** The pool's candidates by the label they are mapped to. */
type LabelGroups = ReadonlyMap<string, ProviderCandidate[]>;

interface RouteCall {
  request: EmissaryRoutingContext;
  config: EmissaryRoutingConfig;
  groups: LabelGroups;
  scope: EmissaryScope;
}

/** The pool's own spelling of the model: the later combo stages compare with it. */
function modelStrOf(candidate: ProviderCandidate): string {
  const { modelStr } = candidate as ProviderCandidate & { modelStr?: string };
  return modelStr ?? `${candidate.provider}/${candidate.model}`;
}

/** Each model once: two accounts can serve the same one. */
function modelStrsOf(candidates: ProviderCandidate[]): string[] {
  return [...new Set(candidates.map(modelStrOf))];
}

/** Unmapped candidates are left out. */
function groupByLabel(config: EmissaryRoutingConfig, pool: ProviderCandidate[]): LabelGroups {
  const labels = new Map(
    config.models.flatMap(({ label, targets }) =>
      targets.map((target) => [targetKey(target), label] as const)
    )
  );
  const groups = new Map<string, ProviderCandidate[]>();
  for (const candidate of pool) {
    const label = labels.get(targetKey(modelStrOf(candidate)));
    if (label !== undefined) groups.set(label, [...(groups.get(label) ?? []), candidate]);
  }
  return groups;
}

/** The mapped targets that name one of `models`, in the config's own spelling. */
function configTargets(config: EmissaryRoutingConfig, models: Iterable<string>): Set<string> {
  const keys = new Set([...models].map(targetKey));
  return new Set(
    config.models.flatMap(({ targets }) => targets).filter((target) => keys.has(targetKey(target)))
  );
}

/** Only a session the client named in a header; a plain header record is read like `Headers`. */
function clientSession(headers: EmissaryRoutingContext["requestHeaders"]): string | null {
  if (!headers || headers instanceof Headers) return extractExternalSessionId(headers);
  const values = new Map(
    Object.entries(headers).map(([name, value]) => [name.toLowerCase(), value])
  );
  return extractExternalSessionId({
    get: (name) => {
      const value = values.get(name);
      return typeof value === "string" ? value : null;
    },
  });
}

async function buildRouteRequest(call: RouteCall, noLog: boolean): Promise<RouteRequest> {
  const { request, config, groups, scope } = call;
  const session = hashSession(request.apiKeyId, clientSession(request.requestHeaders));
  return {
    router_config: await buildRouterConfig({
      config,
      comboName: request.comboName,
      enabledModels: configTargets(config, [...groups.values()].flat().map(modelStrOf)),
      subscriptionModels: configTargets(config, request.subscriptionModels),
      forceZdr: noLog,
      facts: scope.host.modelFacts,
    }),
    body: buildRouteBody(request.body),
    headers: forwardedHeaders(request.requestHeaders),
    ...(session ? { session_id: session } : {}),
    ...(request.invocationId ? { request_id: request.invocationId } : {}),
  };
}

/** Labels the combo doesn't map are dropped here, so nothing later can use or print them. */
function toOutcome(
  answer: RouteAnswer,
  call: RouteCall,
  endpoint: EmissaryEndpoint,
  reportable: boolean
): EmissaryOutcome {
  const { config, groups, request } = call;
  const unseen = new Map(config.models.map((model) => [model.label, model]));
  const effortByLabel = new Map<string, EmissaryEffort>();
  const candidates = answer.candidates.filter(({ label, effort }) => {
    const model = unseen.get(label);
    if (!model) return false;
    unseen.delete(label);
    if (model.effortRouting && effort) effortByLabel.set(label, effort);
    return true;
  });
  if (!candidates.some(({ label }) => groups.has(label))) {
    return { fallback: "no_mapped_candidate" };
  }
  const labelByModel = labelsByModel(config, groups);
  return {
    decisionId: answer.decisionId,
    reason: answer.reason,
    comboName: request.comboName,
    endpoint,
    reportable,
    candidates,
    labelByModel,
    effortByModel: new Map(
      [...labelByModel].flatMap(([modelStr, label]) => {
        const effort = effortByLabel.get(label);
        return effort ? [[modelStr, effort] as const] : [];
      })
    ),
  };
}

/** The config's targets too: one that isn't in the pool can still serve, as a last resort. */
function labelsByModel(config: EmissaryRoutingConfig, groups: LabelGroups): Map<string, string> {
  return new Map([
    ...config.models.flatMap(({ label, targets }) =>
      targets.map((target) => [target, label] as const)
    ),
    ...[...groups].flatMap(([label, group]) =>
      modelStrsOf(group).map((modelStr) => [modelStr, label] as const)
    ),
  ]);
}

/** Keeps the outcome in the combo's decision trace. Never throws: the last-resort fallback calls it. */
function traceOutcome(context: RoutingContext, outcome: EmissaryOutcome): void {
  try {
    const request = context.emissary;
    if (!request?.invocationId) return;
    const { resolution, invocationId } = request;
    const decision = "fallback" in outcome ? null : outcome;
    recordComboRouterDecision(invocationId, {
      router: "emissary",
      decisionId: decision?.decisionId ?? null,
      routerModel: resolution.valid === true ? resolution.config.routerModel : null,
      candidates: decision?.candidates ?? [],
      fallback: "fallback" in outcome ? outcome.fallback : null,
    });
  } catch {
    // A missing trace must not cost the request.
  }
}

function describeFallback({ fallback, status }: EmissaryFallback): string {
  return `emissary: fallback (${fallback}${status === undefined ? "" : `, status ${status}`})`;
}

export class EmissaryStrategyImpl implements RouterStrategy {
  readonly name = "emissary";
  readonly description =
    "Asks Emissary which of the combo's mapped models fits the request; connection choice falls back to the rules strategy, and every failure serves the default model first";

  private readonly fallback: RouterStrategy;
  private readonly transport: EmissaryTransport | undefined;
  private readonly breaker: EmissaryBreaker;
  private readonly resolveEndpoint: typeof resolveEmissaryEndpoint;
  private readonly loggedAt = new Map<string, number>();

  constructor(options: EmissaryStrategyOptions) {
    this.fallback = options.fallback;
    this.transport = options.transport;
    this.breaker = options.breaker ?? sharedEmissaryBreaker;
    this.resolveEndpoint = options.resolveEndpoint ?? resolveEmissaryEndpoint;
  }

  /** The decision needs I/O, so a sync caller gets the fallback's pick. */
  select(pool: ProviderCandidate[], context: RoutingContext): RoutingDecision {
    return this.fallback.select(pool, context);
  }

  async selectAsync(pool: ProviderCandidate[], context: RoutingContext): Promise<RoutingDecision> {
    const healthy = pool.filter((candidate) => candidate.circuitBreakerState !== "OPEN");
    const candidates = healthy.length > 0 ? healthy : pool;
    if (candidates.length === 0) throw new Error("[EmissaryStrategy] No candidates available");
    try {
      return await this.route(candidates, context);
    } catch {
      this.logInternalError();
      return this.plainFallback(candidates, context, { fallback: "invalid_response" });
    }
  }

  private async route(
    candidates: ProviderCandidate[],
    context: RoutingContext
  ): Promise<RoutingDecision> {
    const request = context.emissary;
    if (request?.resolution.valid !== true) {
      return this.plainFallback(candidates, context, { fallback: "not_configured" });
    }
    const { config } = request.resolution;
    const groups = groupByLabel(config, candidates);
    const scope = currentEmissaryScope();
    const outcome: EmissaryOutcome = scope
      ? await scope.decideOnce(request.comboName, () =>
          this.decide({ request, config, groups, scope })
        )
      : { fallback: "unsupported_request_type" };
    if ("fallback" in outcome) {
      return this.defaultFirst(candidates, context, config, groups, outcome);
    }
    return this.decided(candidates, context, config, groups, outcome);
  }

  /** The pool can differ from the one the decision was made for, so both are matched here. */
  private decided(
    candidates: ProviderCandidate[],
    context: RoutingContext,
    config: EmissaryRoutingConfig,
    groups: LabelGroups,
    decision: EmissaryDecision
  ): RoutingDecision {
    const picks = decision.candidates.flatMap(({ label, effort }) => {
      const group = groups.get(label);
      return group ? [{ label, effort, group }] : [];
    });
    if (picks.length === 0) {
      const outcome: EmissaryFallback = { fallback: "no_mapped_candidate" };
      return this.defaultFirst(candidates, context, config, groups, outcome);
    }
    traceOutcome(context, decision);
    const [first] = picks;
    const picked = first.effort ? `${first.label}@${first.effort}` : first.label;
    const labels = picks.map(({ label }) => label).join(", ");
    return {
      ...this.fallback.select(first.group, context),
      strategy: this.name,
      reason: `emissary: decision ${decision.decisionId} ${decision.reason} picked ${picked} of [${labels}]`,
      candidatesConsidered: candidates.length,
      ownedOrder: picks.map(({ group }) => modelStrsOf(group)),
    };
  }

  /** The default label's models, then the other mapped ones; the fallback picks within each. */
  private defaultFirst(
    candidates: ProviderCandidate[],
    context: RoutingContext,
    config: EmissaryRoutingConfig,
    groups: LabelGroups,
    outcome: EmissaryFallback
  ): RoutingDecision {
    const defaults = groups.get(config.default);
    const others = [...groups].flatMap(([label, group]) => (label === config.default ? [] : group));
    if (!defaults) {
      return this.plainFallback(others.length > 0 ? others : candidates, context, outcome);
    }
    return {
      ...this.plainFallback(defaults, context, outcome),
      candidatesConsidered: candidates.length,
      ownedOrder: [defaults, others].filter((group) => group.length > 0).map(modelStrsOf),
    };
  }

  private plainFallback(
    candidates: ProviderCandidate[],
    context: RoutingContext,
    outcome: EmissaryFallback
  ): RoutingDecision {
    traceOutcome(context, outcome);
    return { ...this.fallback.select(candidates, context), reason: describeFallback(outcome) };
  }

  /** Never throws: a bug is logged as a code and becomes `invalid_response`. */
  private async decide(call: RouteCall): Promise<EmissaryOutcome> {
    const { request, config } = call;
    if (!ROUTED_FORMATS.has(request.sourceFormat)) return { fallback: "unsupported_request_type" };
    try {
      const endpoint = await this.resolveEndpoint({
        connectionId: config.connectionId,
        apiKeyAllowedConnections: request.apiKeyAllowedConnections,
      });
      if (!endpoint) return { fallback: "missing_credential" };
      return config.circuitBreakerEnabled
        ? await this.askBehindBreaker(call, endpoint)
        : await this.ask(call, endpoint);
    } catch {
      this.logInternalError(request.comboName);
      return { fallback: "invalid_response" };
    }
  }

  private async askBehindBreaker(
    call: RouteCall,
    endpoint: EmissaryEndpoint
  ): Promise<EmissaryOutcome> {
    const key = JSON.stringify([call.request.comboName, opaqueTokenFingerprint(endpoint.apiKey)]);
    if (!this.breaker.allow(key)) return { fallback: "circuit_open" };
    try {
      const outcome = await this.ask(call, endpoint);
      const failure = "fallback" in outcome ? outcome.fallback : null;
      if (failure === null || failure === "no_mapped_candidate") {
        this.breaker.success(key);
      } else if (COUNTED_FAILURES.has(failure)) {
        this.breaker.failure(key, call.config.circuitBreakerCooldownSeconds * 1000);
      }
      return outcome;
    } finally {
      this.breaker.release(key);
    }
  }

  private async ask(call: RouteCall, endpoint: EmissaryEndpoint): Promise<EmissaryOutcome> {
    const { request, config, scope } = call;
    const noLog = request.apiKeyId ? scope.host.isNoLog(request.apiKeyId) : false;
    const payload = await buildRouteRequest(call, noLog);
    if (routeRequestTooLarge(payload)) return { fallback: "request_too_large" };

    const combo = request.comboName;
    const result = await requestRoute(endpoint, payload, {
      timeoutMs: config.timeoutMs,
      signal: request.signal,
      ...(this.transport ? { transport: this.transport } : {}),
    });
    if (result.ok === false) {
      const { reason, status, fields } = result;
      if (OPERATOR_ERRORS.has(reason) && this.shouldLog("error", combo, reason)) {
        log.error("Emissary refused the route request", { combo, reason, status, fields });
      }
      return { fallback: reason, ...(status === undefined ? {} : { status }) };
    }
    const warnings = result.value.warningCodes.filter((code) =>
      this.shouldLog("warn", combo, code)
    );
    if (warnings.length > 0) log.warn("Emissary returned warnings", { combo, warnings });
    return toOutcome(result.value, call, endpoint, !noLog);
  }

  /** The error itself stays out of the log: its message could hold request data. */
  private logInternalError(combo = ""): void {
    if (this.shouldLog("error", combo, "internal_error")) {
      log.error("Emissary routing failed", { combo, reason: "internal_error" });
    }
  }

  /** At most once a minute per combo and code. */
  private shouldLog(level: "warn" | "error", comboName: string, code: string): boolean {
    const now = Date.now();
    for (const [key, at] of this.loggedAt) {
      if (now - at >= LOG_INTERVAL_MS) this.loggedAt.delete(key);
    }
    const key = JSON.stringify([level, comboName, code]);
    if (this.loggedAt.has(key)) return false;
    this.loggedAt.set(key, now);
    return true;
  }
}
