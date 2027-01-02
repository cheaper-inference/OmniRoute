/**
 * Provider failover for a bare model id that several active providers serve.
 *
 * Provider inference ranks the active candidates for an unprefixed id; it used to
 * hand dispatch only the first, so that provider's quota, outage or timeout failed
 * the request while another connected provider served the same model. Here the
 * request is dispatched as the same direct request pinned to the next candidate.
 *
 * - Which failures move on is the failover policy's call (`shouldFailover`):
 *   rate limits, timeouts, network errors, 5xx and exhausted quota; never auth,
 *   permission or invalid-request errors. At most `maxProviderAttempts` providers.
 * - Refusals of ours that the next provider may not share do not end the request either: the
 *   key's model rules or a hidden model leave the first provider out, and a connection
 *   allowlist without an account of it moves on. Nothing was sent, and the next provider is
 *   checked the same way.
 * - A request that names an account goes once, to the provider of that account.
 * - Only a failed response moves on, so nothing fails over after the first
 *   streamed byte (a started stream is a 2xx response), a request that
 *   continues another provider's session is pinned to it. Session-ownership
 *   refusals and local process-pressure responses are returned unchanged.
 * - Every attempt but the last runs with `providerFailoverPending`: no
 *   cooldown-wait restart, no same-account transport retry and no emergency
 *   model swap while another provider of the requested model is still queued.
 * - An alternate is authorized as if inference had picked it: the dispatch's own
 *   resolved-model gate, the bare id as request context, no combo grant. A
 *   target the key does not admit is skipped before any upstream call.
 * - A key limited to some connections fails over among the providers of those
 *   connections only, the same set its first choice is made from.
 */

import {
  DEFAULT_FAILOVER_POLICY,
  shouldFailover,
  type FailoverPolicy,
} from "@/lib/routing/adaptiveRouting";
import { classifyProviderFailure } from "@/lib/resilience/failureClassification";
import { getCachedProviderConnectionById } from "@/lib/db/readCache";
import { isMarkedLocalProcessPressureResponse } from "@omniroute/open-sse/utils/localPressureResponse.ts";
import { isLocalModelPolicyResponse } from "@/shared/utils/resolvedModelAccess";
import type { AllowedConnections } from "@omniroute/open-sse/services/model.ts";
import { getModelInfo } from "../../services/model";
import { resolveKeyAccounts, type RouteKey } from "../autoRouting";
import * as log from "../../utils/logger";
import { isProviderBoundResponse } from "./providerBoundResponse.ts";
import { createVisibleResolvedModelGate } from "./resolvedModelPolicy.ts";

export interface ProviderFailoverAttemptOptions {
  /** Another provider of the requested model is queued after this attempt. */
  providerFailoverPending?: boolean;
  /** The admitted request identity: the bare id the client asked for. */
  authorizationContextModel?: string;
  /** Providers tried before this one (response attribution). */
  fallbackAttempts?: number;
}

/** Why a request must stay on the route inference picked. */
export interface ProviderFailoverPins {
  forcedConnectionId?: string | null;
  managedLease?: unknown;
  comboLiveTest?: boolean;
  /**
   * The body continues a session that another provider served: opaque reasoning,
   * continuation ids, a response id, or a Muse session that already has an owner.
   * Replaying it on another provider would move provider-bound state across accounts.
   */
  boundContinuation?: boolean;
}

interface RoutedRequest {
  modelStr: string;
  apiKeyInfo: unknown;
  request: Request | null | undefined;
  pins: ProviderFailoverPins;
}

interface ScopedRequest extends RoutedRequest {
  /** What a key limited to some connections may use. The dispatch resolves the bare id among them. */
  keyAccounts: AllowedConnections;
}

interface Route {
  target: string;
  provider: string;
}

/** The route of `target`, or null when the key's model rules or a hidden model refuse it. */
async function admittedRoute(opts: ScopedRequest, target: string): Promise<Route | null> {
  const resolved = (await getModelInfo(target, opts.keyAccounts).catch(() => null)) as {
    provider?: string | null;
    model?: string | null;
  } | null;
  if (!resolved?.provider || !resolved.model) return null;
  const gate = createVisibleResolvedModelGate({
    apiKeyInfo: opts.apiKeyInfo,
    request: opts.request,
    contextModel: opts.modelStr,
    comboGrantsTargets: false,
    provider: resolved.provider,
    model: resolved.model,
    modelStr: target,
  });
  if (await gate([`${resolved.provider}/${resolved.model}`])) {
    log.debug("ROUTING", `${opts.modelStr}: target ${target} not admitted for this key`);
    return null;
  }
  return { target, provider: resolved.provider };
}

async function admittedAlternates(opts: ScopedRequest, limit: number): Promise<Route[]> {
  const info = (await getModelInfo(opts.modelStr, opts.keyAccounts).catch(() => null)) as {
    failoverTargets?: unknown;
  } | null;
  const targets = Array.isArray(info?.failoverTargets)
    ? info.failoverTargets.filter((t): t is string => typeof t === "string")
    : [];
  const admitted: Route[] = [];
  for (const target of targets) {
    if (admitted.length >= limit) break;
    const route = await admittedRoute(opts, target);
    if (route) admitted.push(route);
  }
  return admitted;
}

/** The targets to try, in order. Without an admitted alternate it is the bare id alone. */
async function routesToTry(routed: RoutedRequest, limit: number): Promise<string[]> {
  const key = routed.apiKeyInfo as RouteKey | null | undefined;
  const opts = { ...routed, keyAccounts: key ? await resolveKeyAccounts(key) : null };
  const alternates = await admittedAlternates(opts, limit);
  if (alternates.length === 0) return [opts.modelStr];
  const account = opts.pins.forcedConnectionId?.trim();
  if (account) {
    const connection = await getCachedProviderConnectionById(account).catch(() => null);
    const own = alternates.find((route) => route.provider === connection?.provider);
    return [own?.target ?? opts.modelStr];
  }
  const routes = alternates.map((route) => route.target);
  if (await admittedRoute(opts, opts.modelStr)) routes.unshift(opts.modelStr);
  return opts.pins.boundContinuation === true ? routes.slice(0, 1) : routes;
}

async function failureOf(response: Response, target: string) {
  let message = "";
  try {
    message = (await response.clone().text()).slice(0, 2000);
  } catch {
    // An unreadable body still classifies by status.
  }
  return classifyProviderFailure({ providerId: target, statusCode: response.status, message });
}

/** Our own 403, before any upstream call: the key may not use any account of this provider. */
async function keyHasNoAccountHere(response: Response): Promise<boolean> {
  if (!isLocalModelPolicyResponse(response)) return false;
  const body = (await response
    .clone()
    .json()
    .catch(() => null)) as { error?: { code?: unknown } } | null;
  return body?.error?.code === "blocked_by_key_policy";
}

/** How many other providers may be considered for the request (0 keeps the single dispatch). */
function failoverTargetBudget(
  policy: FailoverPolicy,
  modelStr: string,
  pins: ProviderFailoverPins
): number {
  if (!policy.allowCrossProviderFallback) return 0;
  if (policy.maxProviderAttempts <= 1) return 0;
  if (modelStr.includes("/")) return 0;
  if (pins.managedLease || pins.comboLiveTest === true) return 0;
  return policy.maxProviderAttempts - 1;
}

/** The options an attempt gets: pending flag while queued, attribution after the first. */
function attemptOptions(
  attempts: readonly string[],
  index: number,
  modelStr: string
): ProviderFailoverAttemptOptions {
  const last = index === attempts.length - 1;
  return {
    ...(last ? {} : { providerFailoverPending: true }),
    ...(attempts[index] === modelStr ? {} : { authorizationContextModel: modelStr }),
    ...(index > 0 ? { fallbackAttempts: index } : {}),
  };
}

/**
 * Dispatches `modelStr` as inference routes it and, when that fails in a way the
 * policy fails over on, as the same request pinned to the next active provider.
 * A prefixed id, a pinned request or a single candidate is dispatched exactly once.
 */
export async function dispatchWithProviderFailover(opts: {
  modelStr: string;
  apiKeyInfo: unknown;
  request: Request | null | undefined;
  signal?: AbortSignal | null;
  pins: ProviderFailoverPins;
  dispatch: (modelStr: string, options: ProviderFailoverAttemptOptions) => Promise<Response>;
  policy?: FailoverPolicy;
}): Promise<Response> {
  const policy = opts.policy ?? DEFAULT_FAILOVER_POLICY;
  const budget = failoverTargetBudget(policy, opts.modelStr, opts.pins);
  const attempts = budget > 0 ? await routesToTry(opts, budget) : [opts.modelStr];
  for (let index = 0; ; index++) {
    const response = await opts.dispatch(
      attempts[index],
      attemptOptions(attempts, index, opts.modelStr)
    );
    if (response.ok || index === attempts.length - 1 || opts.signal?.aborted) return response;
    if (isProviderBoundResponse(response) || isMarkedLocalProcessPressureResponse(response)) {
      return response;
    }
    const failure = await failureOf(response, attempts[index]);
    if (!shouldFailover(failure, policy) && !(await keyHasNoAccountHere(response))) return response;
    log.warn(
      "ROUTING",
      `${opts.modelStr}: ${attempts[index]} failed (${response.status} ${failure.type}), failing over to ${attempts[index + 1]}`
    );
    await response.body?.cancel().catch(() => {});
  }
}
