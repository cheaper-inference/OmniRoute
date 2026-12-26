import { isKimiCoding } from "./kimiConcurrency.ts";

/**
 * Kimi Coding answers 403 for conditions that say nothing against the account: a model or a
 * context size outside the plan, a spent usage window, a membership it could not verify and a
 * client it does not accept. The error type cannot tell them apart from a real termination,
 * because `access_terminated_error` is used for several of them, so the message decides.
 *
 * Wording: https://www.kimi.com/code/docs/en/kimi-code/error-reference.html. That page lists the
 * usage windows under 429. The weekly one was also reported as a 403
 * (https://github.com/openclaw/openclaw/issues/142524), and a model outside the plan as a 401
 * (https://github.com/MoonshotAI/kimi-code/issues/3899).
 */
export type KimiRefusalScope =
  /** The plan does not include this model. The others keep working. */
  | "model"
  /** The plan includes the model with a smaller context than this request asked for. */
  | "context"
  /** The 5-hour or weekly window is spent and renews by itself. */
  | "window"
  /** The monthly limit of the billing cycle is spent. */
  | "billing"
  /** The membership was not verified, or the client was refused. */
  | "account";

// A real penalty wins over any text beside it. `\b` keeps "access_terminated_error" out.
const ACCOUNT_PENALTY = /\b(?:suspended|banned|terminated|deactivated|disabled)\b/i;
const PLAN_WITHOUT_MODEL = /\bcurrent subscription does not have access to (?:k\d|kimi-)/i;
const PLAN_CONTEXT = /\bcurrent plan supports only [\w.-]{1,64} up to \d/i;
const USAGE_WINDOW = /\breached your (?:5-hour|weekly)\b/i;
const BILLING_CYCLE = /\breached your monthly usage limit\b/i;
const MEMBERSHIP_OR_CLIENT =
  /\bcurrent subscription does not have access\b|\bunable to verify your membership\b|\bonly available for coding\b/i;

function asText(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value ?? "") ?? "";
  } catch {
    return "";
  }
}

/** What a Kimi Coding refusal is about, or null when it is not one of the texts above. */
export function kimiRefusalScope(
  provider: string | null | undefined,
  status: number,
  error: unknown
): KimiRefusalScope | null {
  if (!isKimiCoding(provider) || (status !== 401 && status !== 403)) return null;
  const text = asText(error);
  if (ACCOUNT_PENALTY.test(text)) return null;
  if (PLAN_WITHOUT_MODEL.test(text)) return "model";
  if (status !== 403) return null;
  if (PLAN_CONTEXT.test(text)) return "context";
  if (USAGE_WINDOW.test(text)) return "window";
  if (BILLING_CYCLE.test(text)) return "billing";
  return MEMBERSHIP_OR_CLIENT.test(text) ? "account" : null;
}
