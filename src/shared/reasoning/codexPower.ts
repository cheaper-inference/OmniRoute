// All fields here are safe for a dashboard preview. Never serialize account rows.
import {
  GPT_6_3_ASTRA_PRICING,
  withOpenAiLongContextTier,
} from "../constants/pricing/shared-tiers";
const modelPattern =
  /^((?:cx|codex)\/gpt-(?:6\.3-astra|6\.2-(?:sol|astra)))(?:-(low|medium|high|xhigh|max)|\(([^()]*)\))?$/;
const fixed = ["low", "medium", "high", "xhigh", "max"];
const astra = "gpt-6.3-astra";
type RecordData = Record<string, unknown>;
function record(value: unknown): RecordData {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as RecordData) : {};
}
function positive(value: unknown): value is number {
  return Number.isSafeInteger(value) && Number(value) > 0;
}
function count(value: unknown): value is number {
  return Number.isSafeInteger(value) && Number(value) >= 0;
}
function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}
function common(values: unknown[]) {
  const first = values[0];
  return values.length && values.every((value) => value === first) ? first : undefined;
}

export function readProfile(value: string) {
  const match = modelPattern.exec(value);
  if (!match) return null;
  let effort = match[2] ?? "",
    speed = "";
  for (const token of match[3]?.split(",").map((v) => v.trim()) ?? []) {
    if (!effort && fixed.includes(token)) effort = token;
    else if (!speed && ["standard", "fast"].includes(token))
      speed = token === "fast" ? "priority" : "default";
    else return null;
  }
  return { model: match[1], effort, speed };
}
export function composeProfile(model: string, effort: string, speed: string) {
  if (
    readProfile(model)?.model !== model ||
    (effort && !fixed.includes(effort)) ||
    !["", "priority", "default"].includes(speed)
  )
    throw Error("Unsupported Codex profile");
  if (!speed) return model + (effort ? "-" + effort : "");
  return (
    model +
    "(" +
    [effort, speed === "priority" ? "fast" : "standard"].filter(Boolean).join(",") +
    ")"
  );
}

function contextLimits(
  data: RecordData[],
  live: boolean,
  clientLimit: number | undefined,
  reserve: number
) {
  const minimum = (key: string) => {
    const values = data.map((row) => row[key]);
    return live && values.every(positive) ? Math.min(...values) : null;
  };
  const configured = minimum("contextWindow");
  const ceiling = minimum("maxContextWindow");
  const effective = configured
    ? Math.min(configured, ceiling ?? Infinity, positive(clientLimit) ? clientLimit : Infinity)
    : null;
  return {
    configured,
    ceiling,
    effective,
    reserve,
    inputLimit: effective && count(reserve) ? Math.max(0, effective - reserve) : null,
  };
}

// Intersect only eligible offers. Raw restricted rows cannot grant a picker option.
export function selectPower(
  model: string,
  rows: unknown[],
  clientLimit?: number,
  reserve = 0,
  exactId?: string
) {
  const id = exactId ?? readProfile(model)?.model.split("/")[1];
  const data = rows.map(record);
  const live = Boolean(
    id &&
    data.length &&
    data.every(
      (r) =>
        r.id === id &&
        r.discoverySource === "live" &&
        r.supportedInApi !== false &&
        r.catalogOrigin !== "registry" &&
        r.availableInPlans === undefined &&
        r.visibility !== "hide" &&
        r.visibility !== "hidden"
    )
  );
  const efforts = live
    ? fixed.filter((e) => data.every((r) => list(r.supportedThinkingEfforts).includes(e)))
    : [];
  const speedOn = (tier: string) =>
    data.every(
      (r) =>
        list(r.serviceTiers).some((t) => record(t).id === tier) ||
        list(r.additionalSpeedTiers).includes(tier === "priority" ? "fast" : tier)
    );
  const speeds = live
    ? [
        "default",
        ...(speedOn("priority") ? ["priority"] : []),
        ...(readProfile(model)?.model.split("/")[1] !== astra && speedOn("ultrafast")
          ? ["ultrafast"]
          : []),
      ]
    : [];
  const windows = contextLimits(data, live, clientLimit, reserve);
  const defaultEffort = common(data.map((row) => row.defaultThinkingEffort));
  return {
    model,
    live,
    efforts,
    speeds,
    defaultEffort:
      typeof defaultEffort === "string" && efforts.includes(defaultEffort) ? defaultEffort : null,
    ...windows,
  };
}
export type Power = ReturnType<typeof selectPower>;
export type Preview = Power & {
  revision: string;
  resolvedModel?: string;
  literal?: boolean;
  policyTier: string | null;
  policyEffort: string | null;
  plan: string | null;
};
export function dispatchPower(power: Power, effort: string, speed: string) {
  if ((effort && !power.efforts.includes(effort)) || (speed && !power.speeds.includes(speed)))
    throw Error("Review unsupported model settings");
  return {
    ...(effort ? { reasoning_effort: effort } : {}),
    ...(speed ? { service_tier: speed } : {}),
  };
}

// Reviewed 2027-01-01 against https://learn.chatgpt.com/docs/pricing#speed-multipliers.
// Historical discounts use Pacific midnight; the published March transition is still scheduled.
export function creditFactor(id: string, tier: string, plan: string | null, at: number) {
  if (![astra, "gpt-6.2-astra", "gpt-6.2-sol"].includes(id)) return null;
  if (!Number.isFinite(at) || at < Date.parse("2026-12-11T00:00Z")) return null;
  if (tier === "default" || tier === "standard") return 1;
  if (tier === "priority" || tier === "fast") {
    if (
      !plan ||
      !["plus", "business", "pro", "enterprise", "eligible-overage", "included"].includes(plan)
    )
      return null;
    return plan === "business" && at < Date.parse("2027-01-01T08:00Z") ? 1 : 2;
  }
  return ultraFactor(id, tier, plan, at);
}
function ultraFactor(id: string, tier: string, plan: string | null, at: number) {
  if (tier === "ultrafast" && id !== astra) {
    if (plan === "included") return 6;
    if (plan === "eligible-overage") return at < Date.parse("2027-03-01T08:00Z") ? 3 : 6;
  }
  return null;
}

type UsageRoute = {
  resolvedModel?: string;
  sentModel?: string;
};

function reportedId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const match = /^(?:(?:codex|cx)\/)?(gpt-(?:6\.3-astra|6\.2-(?:sol|astra)))$/.exec(value.trim());
  return match?.[1] ?? null;
}
function reportedTier(value: unknown) {
  if (value === "standard") return "default";
  if (value === "fast") return "priority";
  return typeof value === "string" && ["default", "priority", "ultrafast", "flex"].includes(value)
    ? value
    : null;
}
function inclusiveCounts(usage: RecordData) {
  const input = usage.input_tokens ?? usage.prompt_tokens;
  const output = usage.output_tokens ?? usage.completion_tokens;
  const cached =
    record(usage.input_tokens_details ?? usage.prompt_tokens_details).cached_tokens ??
    usage.cached_tokens;
  if (!count(input) || !count(cached) || cached > input || !count(output)) return null;
  return { input, cached, output };
}
function estimate(
  id: string | null,
  tier: string | null,
  usage: RecordData,
  plan: string | null,
  at: number
) {
  const counts = inclusiveCounts(usage);
  if (!id || !counts || !Number.isFinite(at) || at < Date.parse("2026-12-11T00:00Z"))
    return { credits: null, apiEquivalent: null, rateVersion: null };
  const { input, output, cached } = counts;
  const factor = creditFactor(id, tier ?? "", plan, at);
  const rate = id === "gpt-6.2-sol" ? 50 : 200;
  const credits =
    factor === null
      ? null
      : (((input - cached) * rate + cached * (rate / 20) + output * rate * 5) * factor) / 1e6;
  const api = withOpenAiLongContextTier(GPT_6_3_ASTRA_PRICING);
  const rates = input > api.long_context.threshold ? { ...api, ...api.long_context } : api;
  const apiEquivalent =
    id === astra
      ? ((input - cached) * rates.input + cached * rates.cached + output * rates.output) / 1e6
      : null;
  return { credits, apiEquivalent, rateVersion: "2027-01-01" };
}

function tierMismatch(requested: string, sent: string, reported: string | null) {
  return (
    (!!requested && !!sent && reportedTier(requested) !== reportedTier(sent)) ||
    (!!reported && !!(sent || requested) && reported !== reportedTier(sent || requested))
  );
}

function readObservedCost(cost: unknown, previous: number | null) {
  return typeof cost === "number" && Number.isFinite(cost) && cost >= 0 ? cost : previous;
}

/** One tracker per send. Keep provider observations separate from client configuration. */
export function trackCodexUsage(
  model: string,
  requested: string,
  sent: string,
  at: number,
  plan: string | null = null,
  route: UsageRoute = {}
) {
  const configured = readProfile(model)?.model.split("/")[1] ?? null;
  const resolvedModel = route.resolvedModel ?? configured;
  const sentModel = route.sentModel ?? model;
  let reportedModel: string | null = null;
  let reported: string | null = null;
  let modelConflict = false;
  let tierConflict = false;
  let usage: RecordData | null = null;
  let responseId: string | null = null;
  let observed: number | null = null;

  function identify(row: RecordData) {
    if (row.model != null && row.model !== "unknown") {
      const id = reportedId(row.model);
      if (!id || (reportedModel && reportedModel !== id)) modelConflict = true;
      if (id) reportedModel = id;
    }
    if (row.service_tier != null) {
      const tier = reportedTier(row.service_tier);
      if (!tier || (reported && reported !== tier)) tierConflict = true;
      if (tier) reported = tier;
    }
  }
  function identifyResponse(root: RecordData, response: RecordData) {
    if (typeof response.id === "string" && (root.type === "response.created" || response.usage)) {
      if (responseId && responseId !== response.id) modelConflict = true;
      responseId = response.id;
    }
  }
  function ingest(event: unknown) {
    const root = record(event);
    const response = record(root.response ?? root);
    if (response.model === "keepalive" || response.id === "chatcmpl-keepalive") return;
    // A gateway echo is not provider evidence. A translated terminal carries
    // its own upstream identity, even if the client-facing model was rewritten.
    if (Object.hasOwn(response, "provider_model")) {
      identify({ ...response, model: response.provider_model });
      // Early deltas can carry just the request label. Wait for the actual terminal.
      if (!response.provider_model && response.usage) modelConflict = true;
    } else {
      identify(response);
      if (response !== root) identify(root);
    }
    identifyResponse(root, response);
    if (!response.usage || typeof response.usage !== "object") return;
    // Terminal usage is a snapshot, not an increment. Repeated done frames
    // cannot charge the same response twice or erase an observed provider cost.
    const snapshot = record(response.usage);
    if (!usage || inclusiveCounts(snapshot)) usage = snapshot;
    observed = readObservedCost(snapshot.cost_usd, observed);
  }
  function result() {
    const mismatch =
      modelConflict ||
      tierConflict ||
      (!!reportedModel && reportedModel !== resolvedModel) ||
      tierMismatch(requested, sent, reported);
    const effective = configured && !modelConflict ? reportedModel : null;
    return {
      requestedModel: model,
      resolvedModel,
      sentModel,
      reportedModel,
      mismatch,
      reported: tierConflict ? null : reported,
      requested: requested || null,
      sent: sent || null,
      observed,
      observedSource: observed === null ? null : "usage.cost_usd",
      ...estimate(effective, tierConflict ? null : reported, usage ?? {}, plan, at),
    };
  }
  return { ingest, result, hasUsage: () => usage !== null };
}

export function codexUsage(
  model: string,
  event: unknown,
  requested: string,
  sent: string,
  at: number,
  plan: string | null = null,
  route: UsageRoute = {}
) {
  const tracker = trackCodexUsage(model, requested, sent, at, plan, route);
  tracker.ingest(event);
  return tracker.result();
}
