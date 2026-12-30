"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Progress } from "@omniroute/ui-kit/progress";

import { formatCountdown, getBarColor } from "./utils";
import Button from "@/shared/components/Button";

export type QuotaWindow = {
  remainingPercentage?: number;
  resetAt?: string | null;
};

export type QuotaGroup = {
  id: string;
  displayName: string;
  windows?: { session?: QuotaWindow; weekly?: QuotaWindow };
  models?: string[];
};

export function resolveAntigravityQuotaGroups(
  rawGroups?: Array<Record<string, unknown>>,
  quotas?: any[]
): QuotaGroup[] {
  if (Array.isArray(rawGroups) && rawGroups.length > 0) {
    return rawGroups as QuotaGroup[];
  }

  if (!Array.isArray(quotas) || quotas.length === 0) {
    return [];
  }

  const geminiSession = quotas.find(
    (q) => q.name === "gemini_session" || q.modelKey === "gemini_session"
  );
  const geminiWeekly = quotas.find(
    (q) => q.name === "gemini_weekly" || q.modelKey === "gemini_weekly"
  );
  const claudeSession = quotas.find(
    (q) => q.name === "claude_gpt_session" || q.modelKey === "claude_gpt_session"
  );
  const claudeWeekly = quotas.find(
    (q) => q.name === "claude_gpt_weekly" || q.modelKey === "claude_gpt_weekly"
  );

  const isGeminiModel = (name: string) =>
    name.includes("gemini") && name !== "gemini_session" && name !== "gemini_weekly";
  const isClaudeModel = (name: string) =>
    (name.includes("claude") || name.includes("gpt")) &&
    name !== "claude_gpt_session" &&
    name !== "claude_gpt_weekly";

  const geminiModels = quotas.map((q) => q.modelKey || q.name || "").filter(isGeminiModel);
  const claudeModels = quotas.map((q) => q.modelKey || q.name || "").filter(isClaudeModel);

  const fallbackGeminiSession = !geminiSession
    ? quotas.find((q) => isGeminiModel(q.modelKey || q.name || ""))
    : undefined;
  const fallbackClaudeSession = !claudeSession
    ? quotas.find((q) => isClaudeModel(q.modelKey || q.name || ""))
    : undefined;

  const effectiveGeminiSession = geminiSession || fallbackGeminiSession;
  const effectiveClaudeSession = claudeSession || fallbackClaudeSession;

  const groups: QuotaGroup[] = [];

  if (effectiveGeminiSession || geminiWeekly || geminiModels.length > 0) {
    groups.push({
      id: "gemini",
      displayName: "Gemini Models",
      windows: {
        ...(effectiveGeminiSession
          ? {
              session: {
                remainingPercentage: effectiveGeminiSession.remainingPercentage,
                resetAt: effectiveGeminiSession.resetAt,
              },
            }
          : {}),
        ...(geminiWeekly
          ? {
              weekly: {
                remainingPercentage: geminiWeekly.remainingPercentage,
                resetAt: geminiWeekly.resetAt,
              },
            }
          : {}),
      },
      models: geminiModels,
    });
  }

  if (effectiveClaudeSession || claudeWeekly || claudeModels.length > 0) {
    groups.push({
      id: "claude_gpt",
      displayName: "Claude Models",
      windows: {
        ...(effectiveClaudeSession
          ? {
              session: {
                remainingPercentage: effectiveClaudeSession.remainingPercentage,
                resetAt: effectiveClaudeSession.resetAt,
              },
            }
          : {}),
        ...(claudeWeekly
          ? {
              weekly: {
                remainingPercentage: claudeWeekly.remainingPercentage,
                resetAt: claudeWeekly.resetAt,
              },
            }
          : {}),
      },
      models: claudeModels,
    });
  }

  return groups;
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
  const t = useTranslations("usage");
  if (!window) {
    return (
      <p className="text-xs text-text-muted">
        {label}: {t("noQuotaData")}
      </p>
    );
  }

  const remaining = Math.max(0, Math.min(100, Number(window.remainingPercentage) || 0));
  const countdown = formatCountdown(window.resetAt || null, now);
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-2xs text-text-main">
        <span>{label}</span>
        <span className="font-medium">
          {t("providerQuotaTotalPercent", { percent: Math.round(remaining) })}
        </span>
      </div>
      <Progress
        semantics="meter"
        value={remaining}
        size="sm"
        color={getBarColor(remaining).bar}
        animate={false}
        aria-label={label}
      />
      {countdown ? (
        <span className="text-3xs text-text-muted">
          {t("resetsIn")} {countdown}
        </span>
      ) : null}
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
  const t = useTranslations("usage");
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
              <QuotaWindowRow
                label={t("healthFiveHour")}
                window={group.windows?.session}
                now={now}
              />
              <QuotaWindowRow label={t("weekly")} window={group.windows?.weekly} now={now} />
            </div>
            <div className="mt-2 border-t border-border/40 pt-2 text-2xs text-text-muted">
              <p>{t("antigravityModelsAvailable", { count: models.length })}</p>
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
                  {t("showMoreQuotas", { count: models.length - visibleModels.length })}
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
                  {t("showLessQuotas")}
                </Button>
              ) : null}
            </div>
          </section>
        );
      })}
    </div>
  );
}
