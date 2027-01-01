/**
 * Client-facing rejection for Budget Rules (per-person allowances and shared pools).
 *
 * Uses HTTP 400 for exceeded/unpriced budgets and HTTP 503 when a strict
 * budget check cannot read the store. The Messages surface receives the
 * Anthropic envelope and other routes the OpenAI envelope.
 *
 * @module lib/usage/budgetRuleLimits
 */

import type { BudgetVerdict } from "@/lib/budget/types";
import {
  buildErrorBody,
  errorResponse,
  sanitizeErrorMessage,
} from "@omniroute/open-sse/utils/error.ts";
import { markLocalModelPolicyResponse } from "@omniroute/open-sse/services/resolvedModelAccess.ts";
import { isAnthropicMessagesRequest } from "@/shared/utils/anthropicErrorEnvelope";

const ERROR_CODES = {
  allowance_exceeded: "budget_allowance_exceeded",
  pool_exceeded: "budget_pool_exceeded",
  unpriced_usage: "budget_unpriced_usage",
  budget_unavailable: "budget_unavailable",
} as const;

const BUDGET_UNAVAILABLE_MESSAGE = "Budget Rules are temporarily unavailable. Try again later.";

/** Refusal before dispatch: the existing local key-policy marker keeps provider health intact. */
export function budgetRulesUnavailableResponse(request?: Request | null): Response {
  if (request && isAnthropicMessagesRequest(request)) {
    return markLocalModelPolicyResponse(
      new Response(
        JSON.stringify({
          type: "error",
          error: {
            type: "api_error",
            message: BUDGET_UNAVAILABLE_MESSAGE,
            code: ERROR_CODES.budget_unavailable,
          },
        }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      )
    );
  }
  return markLocalModelPolicyResponse(
    errorResponse(503, BUDGET_UNAVAILABLE_MESSAGE, { code: ERROR_CODES.budget_unavailable })
  );
}

const usd = (value: number) => `$${value.toFixed(2)}`;

/** Human-readable reason for a blocking verdict, naming the limit and its reset time. */
export function describeBudgetVerdict(verdict: BudgetVerdict): string {
  if (verdict.reason === "budget_unavailable") return BUDGET_UNAVAILABLE_MESSAGE;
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
  const unavailable = verdict.reason === "budget_unavailable";
  if (isAnthropicMessagesRequest(request)) {
    const response = new Response(
      JSON.stringify({
        type: "error",
        error: { type: unavailable ? "api_error" : "invalid_request_error", message },
      }),
      { status: unavailable ? 503 : 400, headers }
    );
    return unavailable ? markLocalModelPolicyResponse(response) : response;
  }
  if (unavailable) return budgetRulesUnavailableResponse();
  const code = ERROR_CODES[verdict.reason ?? "allowance_exceeded"];
  return new Response(JSON.stringify(buildErrorBody(400, message, undefined, { code })), {
    status: 400,
    headers,
  });
}
