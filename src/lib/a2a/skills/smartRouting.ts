/**
 * A2A Skill: Smart Routing
 *
 * Receives a prompt + metadata → routes via OmniRoute pipeline →
 * returns response with routing_explanation, cost_envelope, resilience_trace, policy_verdict.
 */

import { getTaskManager, type A2ATask, type TaskArtifact } from "../taskManager";
import { buildSelfLoopHeaders, type A2ACallerContext } from "../selfLoopAuth";
import { resolveOmniRouteBaseUrl } from "@/shared/utils/resolveOmniRouteBaseUrl";
import { resolveRequestedComboModel } from "@omniroute/open-sse/utils/resolveRequestedComboModel";

const OMNIROUTE_BASE_URL = resolveOmniRouteBaseUrl();

const DEFAULT_UPSTREAM_TIMEOUT_MS = 30_000;
// The longest delay a Node timer takes; a larger one fires after 1 ms.
const MAX_TIMER_MS = 2_147_483_647;

/**
 * How long the upstream /v1/chat/completions call may run, in milliseconds.
 *
 * OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS replaces the 30 s default, for requests whose answer
 * takes longer. It must be a positive integer: unset, empty or anything else keeps the default,
 * so a bad value never removes the bound. Read on each call. The task's own limits still apply:
 * a cancel or the task TTL aborts the call whatever this value is.
 */
function upstreamTimeoutMs(): number {
  const raw = process.env.OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS;
  if (typeof raw !== "string" || raw.trim() === "") return DEFAULT_UPSTREAM_TIMEOUT_MS;
  const parsed = Number(raw);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) return DEFAULT_UPSTREAM_TIMEOUT_MS;
  return Math.min(parsed, MAX_TIMER_MS);
}

async function routeFetch(
  path: string,
  options: RequestInit = {},
  caller?: A2ACallerContext
): Promise<any> {
  const url = `${OMNIROUTE_BASE_URL}${path}`;
  const headers = buildSelfLoopHeaders(caller, OMNIROUTE_BASE_URL);
  const timeout = AbortSignal.timeout(upstreamTimeoutMs());
  const res = await fetch(url, {
    ...options,
    headers: { ...headers, Accept: "application/json" },
    // Stop the upstream call when the task is cancelled (orsurf-20), not only at the timeout.
    signal: options.signal ? AbortSignal.any([timeout, options.signal]) : timeout,
    // Never follow a redirect while carrying the caller's API key.
    redirect: "error",
  });
  if (!res.ok) throw new Error(`API [${res.status}]: ${await res.text().catch(() => "error")}`);
  return res.json();
}

export interface SmartRoutingResult {
  artifacts: TaskArtifact[];
  metadata: {
    routing_explanation: string;
    /** Requested by the client; not necessarily confirmed by the gateway. */
    requested_combo: string | null;
    /** Only set when the gateway explicitly reports the combo used. */
    confirmed_combo: string | null;
    dispatched_model: string;
    response_model: string;
    cost_envelope: { estimated: number; actual: number; currency: string };
    resilience_trace: Array<{ event: string; provider: string; timestamp: string }>;
    policy_verdict: { allowed: boolean; reason: string };
  };
}

export async function executeSmartRouting(
  task: A2ATask,
  caller?: A2ACallerContext
): Promise<SmartRoutingResult> {
  const messages = task.input.messages;
  const model = (task.input.metadata?.model as string) || "auto";
  const route = resolveRequestedComboModel(model, task.input.metadata?.combo);
  const budget = task.input.metadata?.budget as number | undefined;

  const start = Date.now();
  const body: Record<string, unknown> = { model: route.model, messages, stream: false };

  const raw = await routeFetch(
    "/v1/chat/completions",
    { method: "POST", body: JSON.stringify(body), signal: getTaskManager().getTaskSignal(task.id) },
    caller
  );
  const latencyMs = Date.now() - start;

  const content = raw?.choices?.[0]?.message?.content || "";
  const provider = raw?.provider || "unknown";
  const responseModel = typeof raw?.model === "string" && raw.model ? raw.model : route.model;
  // Do not claim that the gateway selected a requested combo unless its
  // response explicitly confirms it. Forced-model and other routing policies
  // may still override the request.
  const confirmedCombo =
    typeof raw?.combo === "string" && raw.combo.trim() ? raw.combo.trim() : null;
  const actualCost = raw?.cost || 0;
  const promptTokens = raw?.usage?.prompt_tokens || 0;
  const estimatedCost = (promptTokens / 1_000_000) * 3.0; // rough estimate

  // Budget policy check
  const withinBudget = budget ? actualCost <= budget : true;

  return {
    artifacts: [{ type: "text", content }],
    metadata: {
      routing_explanation:
        `Selected ${responseModel} via provider "${provider}" ` +
        `(latency: ${latencyMs}ms, cost: $${actualCost.toFixed(4)})`,
      requested_combo: route.requestedCombo,
      confirmed_combo: confirmedCombo,
      dispatched_model: route.model,
      response_model: responseModel,
      cost_envelope: {
        estimated: Math.round(estimatedCost * 10000) / 10000,
        actual: Math.round(actualCost * 10000) / 10000,
        currency: "USD",
      },
      resilience_trace: [
        { event: "primary_selected", provider, timestamp: new Date().toISOString() },
        ...(raw?.fallbacksTriggered
          ? [
              {
                event: "fallback_needed",
                provider: "secondary",
                timestamp: new Date().toISOString(),
              },
            ]
          : []),
      ],
      policy_verdict: {
        allowed: withinBudget,
        reason: withinBudget
          ? "within budget and quota limits"
          : `cost $${actualCost} exceeds budget $${budget}`,
      },
    },
  };
}
