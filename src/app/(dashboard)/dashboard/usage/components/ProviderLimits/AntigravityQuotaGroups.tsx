"use client";

import { useState } from "react";
import { Progress } from "@omniroute/ui-kit/progress";
import {
  antigravityRemainingPercentage,
  getAntigravityQuotaFamily,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";

import { formatCountdown, getBarColor } from "./utils";
import Button from "@/shared/components/Button";

export type QuotaWindow = {
  remainingPercentage?: number;
  resetAt?: string | null;
  retainedUntil?: number;
};

export type QuotaGroup = {
  id: string;
  displayName: string;
  windows?: { session?: QuotaWindow; weekly?: QuotaWindow };
  models?: string[];
};

function measuredWindow(value: unknown, now = Date.now()): QuotaWindow | undefined {
  if (!value || typeof value !== "object") return;
  const row = value as Record<string, unknown>;
  const resetAt = typeof row.resetAt === "string" ? row.resetAt : null;
  if (resetAt && Date.parse(resetAt) <= now) return;
  const remainingPercentage = antigravityRemainingPercentage(row, now);
  if (remainingPercentage === null) return;
  if (typeof row.retainedUntil === "number") {
    return { remainingPercentage, resetAt, retainedUntil: row.retainedUntil };
  }
  return { remainingPercentage, resetAt };
}

function measuredQuotaGroups(rawGroups: Array<Record<string, unknown>> | undefined, now: number) {
  const groups = new Map<string, QuotaGroup>();
  for (const raw of rawGroups ?? []) {
    if (typeof raw?.id !== "string") continue;
    const windows = raw.windows as QuotaGroup["windows"];
    groups.set(raw.id, {
      id: raw.id,
      displayName: typeof raw.displayName === "string" ? raw.displayName : raw.id,
      windows: {
        session: measuredWindow(windows?.session, now),
        weekly: measuredWindow(windows?.weekly, now),
      },
      models: Array.isArray(raw.models) ? raw.models.filter((id) => typeof id === "string") : [],
    });
  }
  return groups;
}

export function resolveAntigravityQuotaGroups(
  rawGroups?: Array<Record<string, unknown>>,
  quotas?: Array<Record<string, unknown>>,
  now = Date.now()
): QuotaGroup[] {
  const groups = measuredQuotaGroups(rawGroups, now);
  const rows = new Map<string, Record<string, unknown>>();
  for (const quota of quotas ?? []) {
    const key = quota?.modelKey ?? quota?.name;
    if (typeof key === "string") rows.set(key, quota);
  }
  for (const [id, family, displayName] of [
    ["gemini", "gemini", "Gemini Models"],
    ["claude_gpt", "claude", "Claude Models"],
    ["gemini_4_argon", "argon", "Gemini 4 Argon"],
  ] as const) {
    const group = groups.get(id);
    const session = group?.windows?.session ?? measuredWindow(rows.get(`${id}_session`), now);
    const weekly =
      group?.windows?.weekly ??
      measuredWindow(rows.get(`${id}_weekly`), now) ??
      (family === "argon" ? measuredWindow(rows.get("argon_weekly"), now) : undefined);
    if (!session && !weekly) continue;
    const models = group?.models?.length
      ? group.models
      : [...rows.keys()].filter(
          (key) => !/_(session|weekly)$/.test(key) && getAntigravityQuotaFamily(key) === family
        );
    groups.set(id, {
      id,
      displayName: group?.displayName ?? displayName,
      windows: { session, weekly },
      models,
    });
  }
  return [...groups.values()].filter((group) => group.windows?.session || group.windows?.weekly);
}

function formatModelName(model: string): string {
  return model
    .split("-")
    .map((part) => (part === "gpt" ? "GPT" : part === "gemini" ? "Gemini" : part))
    .join(" ");
}

function QuotaWindowRow({
  label,
  window,
  now,
}: {
  label: string;
  window?: QuotaWindow;
  now?: number;
}) {
  const remaining = measuredWindow(window, now)?.remainingPercentage;
  if (!window || remaining === undefined) {
    return <p className="text-xs text-text-muted">{label}: unavailable from upstream</p>;
  }

  const countdown = formatCountdown(window.resetAt || null, now);
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-2xs text-text-main">
        <span>{label}</span>
        <span className="font-medium">{Number(remaining.toFixed(2))}% left</span>
      </div>
      <Progress
        semantics="meter"
        value={remaining}
        size="sm"
        color={getBarColor(remaining).bar}
        animate={false}
        aria-label={label}
      />
      {countdown ? <span className="text-3xs text-text-muted">Resets in {countdown}</span> : null}
    </div>
  );
}

export default function AntigravityQuotaGroups({
  groups,
  now,
}: {
  groups: QuotaGroup[];
  now?: number;
}) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-3">
      {groups.map((group) => {
        const models = group.models || [];
        const expanded = expandedGroups[group.id] === true;
        const visibleModels = expanded ? models : models.slice(0, 4);
        return (
          <section
            key={group.id}
            className="rounded-md border border-border/60 bg-bg-subtle/40 p-2"
          >
            <h4 className="ci-heading mb-2" data-size="xs">
              {group.displayName}
            </h4>
            <div className="flex flex-col gap-2">
              <QuotaWindowRow label="5 hour" window={group.windows?.session} now={now} />
              <QuotaWindowRow label="Weekly" window={group.windows?.weekly} now={now} />
            </div>
            <div className="mt-2 border-t border-border/40 pt-2 text-2xs text-text-muted">
              <p>Models available: {models.length}</p>
              {visibleModels.map((model) => (
                <p key={model} className="truncate text-text-main" title={model}>
                  {formatModelName(model)}
                </p>
              ))}
              {models.length > visibleModels.length ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-1 h-auto min-h-0 px-0 py-0 text-primary hover:underline"
                  onClick={() => setExpandedGroups((current) => ({ ...current, [group.id]: true }))}
                >
                  Show {models.length - visibleModels.length} more
                </Button>
              ) : expanded && models.length > 4 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-1 h-auto min-h-0 px-0 py-0 text-primary hover:underline"
                  onClick={() =>
                    setExpandedGroups((current) => ({ ...current, [group.id]: false }))
                  }
                >
                  Show less
                </Button>
              ) : null}
            </div>
          </section>
        );
      })}
    </div>
  );
}
