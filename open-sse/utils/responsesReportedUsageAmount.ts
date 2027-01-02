import { normalizeResponsesCompletedUsage } from "./responsesStreamHelpers.ts";
import {
  carryCacheCreationMarker,
  carryEstimatedUsageMarker,
  pickReportedCostUsd,
} from "./usageTracking.ts";

type JsonRecord = Record<string, unknown>;

interface ProviderCostSource {
  provider?: string | null;
  providerUrl?: string | null;
}

function record(value: unknown): JsonRecord | undefined {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : undefined;
}

function usesOpenRouterUsd({ provider, providerUrl }: ProviderCostSource): boolean {
  if (!providerUrl) return provider === "openrouter";
  try {
    const url = new URL(providerUrl);
    return url.origin === "https://openrouter.ai" || url.origin === "https://eu.openrouter.ai";
  } catch {
    return false;
  }
}

function isUsd(value: unknown): boolean {
  return typeof value === "string" && value.trim().toUpperCase() === "USD";
}

/** Project only provider-reported USD, never a pricing estimate or a credit count. */
export function readResponsesReportedUsd(
  usageValue: unknown,
  source: ProviderCostSource
): number | undefined {
  const usage = record(usageValue);
  if (!usage) return undefined;
  const currencies = [usage.currency, usage.cost_currency, record(usage.cost)?.currency].filter(
    (value) => value != null
  );
  if (currencies.some((value) => !isUsd(value))) return undefined;

  const ticks = usage.cost_in_usd_ticks;
  // Match the exact-cost unit in the existing billing path: 10^10 ticks per USD.
  if (typeof ticks === "number" && Number.isFinite(ticks) && ticks >= 0) return ticks / 1e10;

  if (
    (typeof usage.cost_usd === "number" &&
      Number.isFinite(usage.cost_usd) &&
      usage.cost_usd >= 0) ||
    currencies.length > 0 ||
    usesOpenRouterUsd(source)
  ) {
    return pickReportedCostUsd(usage);
  }
  return undefined;
}

/** Add verified USD to existing accounting evidence, without replacing exact ticks. */
export function withReportedResponsesAccounting<T>(usage: T, amountUsd: number | undefined): T {
  const fields = record(usage);
  if (!fields || amountUsd === undefined) return usage;
  const ticks = fields.cost_in_usd_ticks;
  if (typeof ticks === "number" && Number.isFinite(ticks) && ticks >= 0) return usage;
  return carryCacheCreationMarker(
    usage,
    carryEstimatedUsageMarker(usage, { ...fields, cost_usd: amountUsd })
  ) as T;
}

function decimalAmount(amount: number): string {
  const [mantissa, exponent] = String(amount).split("e");
  if (exponent === undefined) return mantissa;
  const [whole, fraction = ""] = mantissa.split(".");
  const digits = whole + fraction;
  const point = whole.length + Number(exponent);
  if (point <= 0) return `0.${"0".repeat(-point)}${digits}`;
  if (point >= digits.length) return digits + "0".repeat(point - digits.length);
  return `${digits.slice(0, point)}.${digits.slice(point)}`;
}

/** Attach a verified USD amount and its currency without changing token usage. */
export function withResponsesUsageAmount<T extends JsonRecord>(
  response: T,
  amountUsd: number | undefined
): T {
  const metadata = record(response.usage_metadata);
  if (amountUsd !== undefined) {
    return {
      ...response,
      usage: { ...record(response.usage), currency: "USD" },
      usage_metadata: { ...metadata, amount: decimalAmount(amountUsd) },
    };
  }
  if (!metadata || !Object.hasOwn(metadata, "amount")) return response;
  const { amount: _amount, ...otherMetadata } = metadata;
  return {
    ...response,
    usage_metadata: Object.keys(otherMetadata).length > 0 ? otherMetadata : undefined,
  };
}

const TERMINAL_RESPONSES = new Set(["response.completed", "response.incomplete", "response.done"]);

export function responsesEventTypeOf(payload: unknown): string | null {
  const type = record(payload)?.type;
  return typeof type === "string" && type.startsWith("response.") ? type : null;
}

function terminalResponse(event: JsonRecord | undefined): JsonRecord | undefined {
  const type = event?.event ?? event?.type;
  if (typeof type !== "string" || !TERMINAL_RESPONSES.has(type)) return undefined;
  return record(record(event?.data ?? event)?.response);
}

/** Keep native upstream accounting evidence separate from client projection. */
export function createResponsesUsageAmountTracker(source: ProviderCostSource) {
  let amountUsd: number | undefined;
  let nativeAmountUsd: number | undefined;
  return {
    observe(payload: unknown): void {
      const event = record(payload);
      const type = event?.event ?? event?.type;
      const nativeResponse = terminalResponse(event);
      const usage =
        typeof type === "string" && type.startsWith("response.")
          ? record(nativeResponse?.usage)
          : record(event?.usage);
      if (
        usage &&
        ["cost", "cost_usd", "cost_in_usd_ticks"].some((key) => Object.hasOwn(usage, key))
      ) {
        amountUsd = readResponsesReportedUsd(usage, source);
        if (nativeResponse) nativeAmountUsd = amountUsd;
      }
    },
    nativeUsd: () => nativeAmountUsd,
    apply(payload: unknown): boolean {
      const event = record(payload);
      const response = terminalResponse(event);
      if (!event || !response || amountUsd === undefined) return false;
      // An amount the provider already sent passes through as it came.
      if (record(response.usage_metadata)?.amount != null) return false;
      const envelope = record(event.data ?? event)!;
      envelope.response = withResponsesUsageAmount(response, amountUsd);
      return true;
    },
  };
}

export function normalizeNativeUsage(
  event: unknown,
  tracker: ReturnType<typeof createResponsesUsageAmountTracker> | null
): boolean {
  const amountChanged = tracker?.apply(event) ?? false;
  return normalizeResponsesCompletedUsage(event) || amountChanged;
}
