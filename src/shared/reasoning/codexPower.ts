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

// For a rotating route offer only the intersection. An unreported or stale connection
// removes optional settings rather than granting them from another account.
export function selectPower(model: string, rows: unknown[], clientLimit?: number, reserve = 0) {
  const id = readProfile(model)?.model.split("/")[1];
  const data = rows.map(record);
  const live = Boolean(
    id &&
    data.length &&
    data.every(
      (r) =>
        r.id === id &&
        r.discoverySource === "live" &&
        r.supportedInApi !== false &&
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
        ...(id !== astra && speedOn("ultrafast") ? ["ultrafast"] : []),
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

// Snapshot 2026-12-12. https://learn.chatgpt.com/docs/pricing
export function creditFactor(id: string, tier: string, plan: string | null, at: number) {
  if (![astra, "gpt-6.2-astra", "gpt-6.2-sol"].includes(id)) return null;
  if (tier === "default" || tier === "standard") return 1;
  if (!Number.isFinite(at) || at < Date.parse("2026-12-11T00:00Z")) return null;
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

export function codexUsage(
  model: string,
  event: unknown,
  requested: string,
  sent: string,
  at: number,
  plan: string | null = null
) {
  const root = record(event);
  const response = record(root.response ?? root);
  const usage = record(response.usage);
  const id = readProfile(model)?.model.split("/")[1];
  const { reported, observed } = observations(response, usage, id);
  const summary = { reported, requested: requested || null, sent: sent || null, observed };
  const counts = inclusiveCounts(usage);
  if (!id || !counts) return { ...summary, credits: null, apiEquivalent: null };
  const { input, output, cached } = counts;
  const factor = creditFactor(id, reported ?? "", plan, at);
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
  return { ...summary, credits, apiEquivalent };
}

function observations(response: RecordData, usage: RecordData, id: string | undefined) {
  const raw = response.service_tier;
  const reported =
    typeof raw === "string" &&
    ["default", "standard", "priority", "fast", "ultrafast", "flex"].includes(raw)
      ? raw
      : null;
  const exact = usage.cost_usd;
  const observed =
    id && typeof exact === "number" && Number.isFinite(exact) && exact >= 0 ? exact : null;
  return { reported, observed };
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
