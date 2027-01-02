"use client";

import { useEffect, useState } from "react";
import { ChatGptUsageSummary, type LocalUsageCounters } from "./ChatGptPlanUi";

function isCounter(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isLocalUsage(value: unknown): value is LocalUsageCounters {
  return (
    typeof value === "object" &&
    value !== null &&
    "source" in value &&
    value.source === "retained_local_history" &&
    "requests" in value &&
    isCounter(value.requests) &&
    "tokens" in value &&
    isCounter(value.tokens) &&
    "activeDays" in value &&
    isCounter(value.activeDays)
  );
}

export default function ChatGptLocalUsage({
  connectionId,
  limitReached = false,
}: {
  connectionId: string;
  limitReached?: boolean;
}) {
  const [result, setResult] = useState<{
    connectionId: string;
    revision: number;
    usage?: LocalUsageCounters;
    error?: boolean;
  } | null>(null);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let current = true;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(
          `/api/usage/local-summary?connectionId=${encodeURIComponent(connectionId)}`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );
        if (!response.ok) throw new Error("Local usage unavailable");
        const usage: unknown = await response.json();
        if (!isLocalUsage(usage)) throw new Error("Invalid local usage");
        if (current) setResult({ connectionId, revision, usage });
      } catch {
        if (current) setResult({ connectionId, revision, error: true });
      }
    }
    void load();
    return () => {
      current = false;
      controller.abort();
    };
  }, [connectionId, revision]);
  const active =
    result?.connectionId === connectionId && result.revision === revision ? result : null;
  return (
    <ChatGptUsageSummary
      usage={active?.usage}
      loading={!active}
      error={active?.error}
      onRefresh={() => setRevision((value) => value + 1)}
      limitReached={limitReached}
    />
  );
}
