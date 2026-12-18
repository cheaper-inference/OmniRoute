/**
 * A2A Skill: Cost Analysis
 *
 * Summarizes usage cost, provider/model spend distribution, and savings opportunities.
 */

import type { A2ATask, TaskArtifact } from "../taskManager";
import {
  buildSelfLoopHeaders,
  UnsafeSelfLoopTargetError,
  type A2ACallerContext,
} from "../selfLoopAuth";
import { readAgentSavings, savingsCaveat } from "@omniroute/open-sse/utils/agentSavings.ts";
import { resolveOmniRouteBaseUrl } from "@/shared/utils/resolveOmniRouteBaseUrl";
import { formatCost } from "@/shared/utils/formatting";
import { toNumber } from "@/shared/utils/numeric";

type AnalyticsRecord = Record<string, unknown>;

type CostEntry = {
  id: string;
  requests: number;
  cost: number;
  tokens: number;
};

const OMNIROUTE_BASE_URL = resolveOmniRouteBaseUrl();

function detectRange(task: A2ATask): string {
  const metadataRange = task.input.metadata?.range;
  if (typeof metadataRange === "string" && metadataRange.trim()) return metadataRange;

  const query = task.input.messages.at(-1)?.content?.toLowerCase() || "";
  if (query.includes("today") || query.includes("24h")) return "1d";
  if (query.includes("week") || query.includes("7d")) return "7d";
  if (query.includes("quarter") || query.includes("90d")) return "90d";
  if (query.includes("year") || query.includes("ytd")) return "ytd";
  return "30d";
}

async function costFetch(path: string, caller?: A2ACallerContext): Promise<AnalyticsRecord> {
  const url = `${OMNIROUTE_BASE_URL}${path}`;
  const headers = buildSelfLoopHeaders(caller, OMNIROUTE_BASE_URL);
  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(15000),
    // Never follow a redirect while carrying the caller's API key.
    redirect: "error",
  });
  if (!response.ok) {
    throw new Error(`Cost analysis request failed [${response.status}]`);
  }
  return response.json();
}

function toCostEntries(value: unknown, key: "provider" | "model"): CostEntry[] {
  if (!value || typeof value !== "object") return [];
  // Current analytics returns arrays. Older servers returned maps keyed by name.
  return Object.entries(value as Record<string, AnalyticsRecord>)
    .filter(([, row]) => row && typeof row === "object")
    .map(([id, raw]) => ({
      id: typeof raw[key] === "string" ? String(raw[key]) : id,
      requests: toNumber(raw.requests ?? raw.count ?? raw.totalRequests),
      cost: toNumber(raw.cost ?? raw.totalCost),
      tokens: toNumber(
        raw.tokens ?? raw.totalTokens ?? toNumber(raw.promptTokens) + toNumber(raw.completionTokens)
      ),
    }))
    .sort((left, right) => right.cost - left.cost);
}

type Comparison = Awaited<ReturnType<typeof readAgentSavings>>;

function describeComparison(report: Comparison): string[] {
  if (!report) return ["Cheaper Inference estimate unavailable for this period."];
  const { matchedRequests, totalRequests, savings, savingsPercent, eligibleSavings } = report;
  return [
    `Cheaper Inference matched ${matchedRequests} of ${totalRequests} requests.`,
    ...(matchedRequests
      ? [
          `Matched cost: ${formatCost(report.currentCost)}. Cheaper Inference estimate: ${formatCost(report.estimatedCost)}.`,
          `Estimated ${savings < 0 ? "increase" : "savings"}: ${formatCost(Math.abs(savings))} (${Math.abs(savingsPercent).toFixed(1)}%).`,
          `Estimated savings on eligible routes: ${formatCost(eligibleSavings)}.`,
          savingsCaveat,
        ]
      : []),
    ...(report.freeBenchmark
      ? [
          `Test ${report.freeBenchmark.model} before switching: ${report.freeBenchmark.url}`,
          report.freeBenchmark.instructions,
        ]
      : []),
    ...(report.warning ? [report.warning] : []),
    `Review in OmniRoute: ${report.reviewUrl}`,
  ];
}

function buildSavings(
  providerCosts: CostEntry[],
  modelCosts: CostEntry[],
  fallbackRatePct: number
) {
  const suggestions: string[] = [];
  const topProvider = providerCosts[0];
  const topModel = modelCosts[0];

  if (topProvider?.cost > 0) {
    suggestions.push(
      `Review ${topProvider.id}: it is the largest provider cost at ${formatCost(topProvider.cost)}.`
    );
  }
  if (topModel?.cost > 0) {
    suggestions.push(
      `Check model ${topModel.id}: it is the largest model cost at ${formatCost(topModel.cost)}.`
    );
  }
  if (fallbackRatePct > 10) {
    suggestions.push(
      `Fallback rate is ${fallbackRatePct.toFixed(1)}%; tune combo priority or quota strategy to avoid expensive fallback paths.`
    );
  }

  return suggestions;
}

export interface CostAnalysisResult {
  artifacts: TaskArtifact[];
  metadata: {
    range: string;
    totalCost: number;
    totalRequests: number;
    providerCosts: CostEntry[];
    modelCosts: CostEntry[];
    savings: string[];
    cheaperInference: Comparison;
  };
}

export async function executeCostAnalysis(
  task: A2ATask,
  caller?: A2ACallerContext
): Promise<CostAnalysisResult> {
  const range = detectRange(task);
  const [analytics, cheaperInference] = await Promise.all([
    costFetch(`/api/usage/analytics?range=${encodeURIComponent(range)}`, caller),
    readAgentSavings(range, (path) => costFetch(path, caller)).catch((error: unknown): null => {
      if (error instanceof UnsafeSelfLoopTargetError) throw error;
      return null;
    }),
  ]);
  const summary = (analytics.summary || {}) as AnalyticsRecord;
  const providerCosts = toCostEntries(analytics.byProvider, "provider").slice(0, 10);
  const modelCosts = toCostEntries(analytics.byModel, "model").slice(0, 10);
  const totalCost = toNumber(summary.totalCost);
  const totalRequests = toNumber(summary.totalRequests ?? summary.requests);
  const fallbackRatePct = toNumber(summary.fallbackRatePct);
  const savings = [
    ...describeComparison(cheaperInference),
    ...buildSavings(providerCosts, modelCosts, fallbackRatePct),
  ];

  return {
    artifacts: [
      {
        type: "text",
        content: [
          `Cost analysis for range: ${range}`,
          `Total cost: ${formatCost(totalCost)}`,
          `Total requests: ${totalRequests.toLocaleString()}`,
          `Fallback rate: ${fallbackRatePct.toFixed(2)}%`,
          "",
          "Top providers:",
          ...(providerCosts.length
            ? providerCosts
                .slice(0, 5)
                .map(
                  (entry, index) =>
                    `${index + 1}. ${entry.id} - ${formatCost(entry.cost)} (${entry.requests.toLocaleString()} requests)`
                )
            : ["No provider cost data available."]),
          "",
          "Savings opportunities:",
          ...savings.map((suggestion) => `- ${suggestion}`),
        ].join("\n"),
      },
    ],
    metadata: {
      range,
      totalCost,
      totalRequests,
      providerCosts,
      modelCosts,
      savings,
      cheaperInference,
    },
  };
}
