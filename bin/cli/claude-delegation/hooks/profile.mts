import type { Host } from "./session.mjs";
import type { Task } from "./task.js";
import { nativeRoute, type BindingV1 } from "./ownership.js";

type Data = Record<string, unknown>;
function record(value: unknown): Data {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid profile response");
  return value as Data;
}
function count(value: unknown) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0)
    throw new Error("Invalid shared capacity");
  return value;
}
async function query($: Host, name: string, selector: Data) {
  const result = await $.mcp.call("omniroute", "omniroute_orchestration_get_" + name, selector);
  if (result.isError) throw new Error("Profile read unavailable");
  if (result.structuredContent) return record(result.structuredContent);
  const text = result.content?.find((item) => item.type === "text");
  if (text?.type !== "text" || typeof text.text !== "string")
    throw new Error("Missing profile evidence");
  return record(JSON.parse(text.text));
}

function headroom(scope: Data, now: number) {
  if (scope.state !== "active" || scope.mode !== "native-prompt-enforcement") return;
  if (scope.deadlineAt !== null && count(scope.deadlineAt) <= now) return;
  if (scope.maxEstimatedCostUsd !== null) {
    const spent = scope.knownCostUsd ?? 0;
    const held = scope.outstandingEstimateUsd;
    if (
      typeof spent !== "number" ||
      typeof held !== "number" ||
      typeof scope.maxEstimatedCostUsd !== "number" ||
      scope.unknownCostAttempts !== 0 ||
      spent + held >= scope.maxEstimatedCostUsd
    )
      return;
  }
  return {
    upstreamCalls:
      count(scope.maxUpstreamCalls) - count(scope.attemptsConsumed) - count(scope.attemptsReserved),
    concurrentAttempts: count(scope.maxConcurrentAttempts) - count(scope.activeLeases),
  };
}

async function observed($: Host, id: string, revision: number) {
  const session = await query($, "activity", { sessionId: await $.session.id() });
  if (session.observed !== true || session.profileId !== id || !Array.isArray(session.bindings))
    return;
  const bindingId = record(session.bindings[0]).bindingId;
  if (typeof bindingId !== "string" || !bindingId) return;
  const trace = await query($, "activity", { bindingId, limit: 1 });
  const scope = record(trace.scope);
  if (scope.kind !== "binding" || scope.id !== bindingId || !Array.isArray(trace.requests)) return;
  const latest = record(trace.requests[0]);
  if (latest.profileId !== id || latest.profileRevision !== revision) return;
  return { scope, bindingId };
}

// Read the two v1 controls with the current Claude session's existing MCP
// authority. Never bind a different session, edit a profile or mint a budget.
function validExecutor(profile: Data, capabilities: Data) {
  const routing = record(profile.childRouting);
  if (routing.mode !== "explicit-role-aliases")
    return routing.mode === "configured-leaf" || routing.mode === "inherit-requested-route";
  const executor = record(record(profile.roles).executor);
  const targets = record(record(capabilities.roles).executor).targets;
  return (
    typeof executor.primaryStepId === "string" &&
    Array.isArray(targets) &&
    targets.some((target) => record(target).stepId === executor.primaryStepId)
  );
}
async function fromProfile($: Host, selected: string) {
  const parts = /^([A-Za-z0-9_.-]{1,128})@([1-9][0-9]{0,14})$/.exec(selected);
  if (!parts) return;
  const [, id, revision] = parts;
  const reply = await query($, "profile", { profileId: id });
  const profile = record(reply.profile);
  if (
    profile.profileId !== id ||
    profile.ownerMode !== "native" ||
    profile.revision !== Number(revision)
  )
    return;
  if (!validExecutor(profile, record(reply.capabilities))) return;
  const verified = await observed($, id, Number(revision));
  if (!verified) return;
  const binding: BindingV1 = {
    version: 1,
    binding: { profileId: id, status: "observed" },
    expectedRevision: Number(revision),
    profile: profile as unknown as BindingV1["profile"],
    capabilities: record(reply.capabilities) as unknown as BindingV1["capabilities"],
    remaining: headroom(verified.scope, await $.clock.now()),
  };
  return { binding, bindingId: verified.bindingId };
}

type Route = { model: string; bindingId?: string; profileSelector?: string };

export async function selectedRoute(
  $: Host,
  model: string,
  workers: number
): Promise<Route | undefined> {
  try {
    const selected = await $.env.get("OMNIROUTE_DELEGATION_PROFILE");
    if (!selected) return { model: nativeRoute(model, workers)! };
    const profile = await fromProfile($, selected);
    if (!profile) return;
    const route = nativeRoute(model, workers, profile.binding);
    if (!route || typeof route !== "string" || !/^[\w./:-]{1,160}$/.test(route)) return;
    return { model: route, bindingId: profile.bindingId, profileSelector: selected };
  } catch {
    return;
  }
}

export function matchesRoute(task: Task, route: Route | undefined): route is Route {
  return (
    !!route &&
    route.model === (task.route ?? task.model) &&
    route.bindingId === task.bindingId &&
    route.profileSelector === task.profileSelector
  );
}
