/**
 * Client-facing rejection for Budget Rules (per-person allowances and shared pools).
 *
 * Mirrors {@link buildTeamUsageLimitPolicyRejection}: HTTP 400, the Anthropic
 * envelope on the Messages surface and the OpenAI envelope everywhere else.
 * The verdict itself comes from `lib/budget/enforce`, which fails open, so this
 * module never needs a 503 path.
 *
 * @module lib/usage/budgetRuleLimits
 */

import type { BudgetVerdict } from "@/lib/budget/types";
import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { isAnthropicMessagesRequest } from "@/shared/utils/anthropicErrorEnvelope";

const ERROR_CODES = {
  allowance_exceeded: "budget_allowance_exceeded",
  pool_exceeded: "budget_pool_exceeded",
  unpriced_usage: "budget_unpriced_usage",
} as const;

const usd = (value: number) => `$${value.toFixed(2)}`;

/** Human-readable reason for a blocking verdict, naming the limit and its reset time. */
export function describeBudgetVerdict(verdict: BudgetVerdict): string {
  const limit = verdict.limit;
  const label = limit?.label ?? "a budget rule";
  const period = limit?.period ?? "";
  const resets =
    verdict.resetAtMs === null
      ? "This budget does not reset."
      : `It resets at ${new Date(verdict.resetAtMs).toISOString()}.`;
  const spent = limit ? ` (${usd(verdict.spentUsd)} of ${usd(limit.amountUsd)} spent)` : "";
  if (verdict.reason === "pool_exceeded") {
    return `The ${period} shared budget of ${label} is used up${spent}. ${resets}`;
  }
  if (verdict.reason === "unpriced_usage") {
    return `Your ${period} budget allowance (${label}) cannot be verified: a recent request used a model with no configured price. An administrator must configure pricing or explicitly enable UNPRICED_USAGE_BUDGET_POLICY=count_as_zero. ${resets}`;
  }
  return `Your ${period} budget allowance (${label}) is used up${spent}. ${resets}`;
}

export function buildBudgetRulePolicyRejection(request: Request, verdict: BudgetVerdict): Response {
  const message = sanitizeErrorMessage(describeBudgetVerdict(verdict));
  const headers = { "Content-Type": "application/json" };
  if (isAnthropicMessagesRequest(request)) {
    return new Response(
      JSON.stringify({ type: "error", error: { type: "invalid_request_error", message } }),
      { status: 400, headers }
    );
  }
  const code = ERROR_CODES[verdict.reason ?? "allowance_exceeded"];
  return new Response(JSON.stringify(buildErrorBody(400, message, undefined, { code })), {
    status: 400,
    headers,
  });
}
