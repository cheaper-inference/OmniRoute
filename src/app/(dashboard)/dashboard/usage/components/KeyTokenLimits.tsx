"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Button, Select } from "@/shared/components";
import Card from "@/shared/components/Card";
import NumberInput from "@/shared/components/NumberInput";
import { TOKEN_LIMIT_METRICS, type TokenLimitMetric } from "@/shared/constants/tokenLimitMetrics";
import type { TokenLimit } from "@/lib/db/tokenLimits";

const ENDPOINT = "/api/usage/token-limits";
const WINDOWS = {
  daily: "budgetResetDaily",
  weekly: "budgetResetWeekly",
  monthly: "budgetResetMonthly",
} as const;

type LimitSnapshot = TokenLimit & { tokensUsed: number; nextResetAt: number };

async function fetchLimits(apiKeyId: string, signal?: AbortSignal): Promise<LimitSnapshot[]> {
  const res = await fetch(`${ENDPOINT}?apiKeyId=${encodeURIComponent(apiKeyId)}`, { signal });
  if (!res.ok) throw new Error("Token limit list failed");
  const { limits }: { limits: LimitSnapshot[] } = await res.json();
  return limits.filter((limit) => limit.scopeType === "global");
}

export default function KeyTokenLimits({ apiKeyId }: { apiKeyId: string }) {
  const t = useTranslations("usage");
  const [limits, setLimits] = useState<LimitSnapshot[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<"tokenLimitLoadFailed" | "tokenLimitSaveFailed" | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchLimits(apiKeyId, controller.signal)
      .then(setLimits)
      .catch(() => {
        if (!controller.signal.aborted) setError("tokenLimitLoadFailed");
      });
    return () => controller.abort();
  }, [apiKeyId]);

  async function update(path: string, options: RequestInit) {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(path, options);
      if (!response.ok) throw new Error("Token limit update failed");
      setLimits(await fetchLimits(apiKeyId));
    } catch {
      setError("tokenLimitSaveFailed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card.Section>
      <h4 className="ci-eyebrow mb-3" data-size="2xs" data-weight="medium">
        {t("keyTokenLimits")}
      </h4>
      {limits && (
        <TokenLimitForm apiKeyId={apiKeyId} limits={limits} update={update} saving={saving} />
      )}
      {!limits && !error && <p role="status">{t("budgetLoading")}</p>}
      {error && (
        <p role="alert" className="text-sm text-error">
          {t(error)}
        </p>
      )}
    </Card.Section>
  );
}

type UpdateLimitFormProps = {
  apiKeyId: string;
  saving: boolean;
  update: (path: string, options: RequestInit) => Promise<void>;
};

function TokenLimitForm({ limits, ...props }: UpdateLimitFormProps & { limits: LimitSnapshot[] }) {
  const t = useTranslations("usage");
  const [period, setPeriod] = useState<keyof typeof WINDOWS>("daily");
  const [metric, setMetric] = useState<TokenLimitMetric>("total");
  const selected = limits.find(
    (limit) => limit.resetInterval === period && (limit.metric ?? "total") === metric
  );
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Select
          label={t("resetInterval")}
          value={period}
          disabled={props.saving}
          onChange={(e) => setPeriod(e.target.value as keyof typeof WINDOWS)}
        >
          {Object.entries(WINDOWS).map(([value, label]) => (
            <option key={value} value={value}>
              {t(label)}
            </option>
          ))}
        </Select>
        <Select
          label={t("keyTokenMetric")}
          value={metric}
          disabled={props.saving}
          onChange={(e) => setMetric(e.target.value as TokenLimitMetric)}
        >
          {TOKEN_LIMIT_METRICS.map((value) => (
            <option key={value} value={value}>
              {t(`tokenLimitMetrics.${value}`)}
            </option>
          ))}
        </Select>
      </div>
      <TokenLimitAmountForm
        key={`${period}-${metric}-${selected?.tokenLimit ?? ""}`}
        {...props}
        metric={metric}
        period={period}
        limit={selected}
      />
    </div>
  );
}

function TokenLimitAmountForm({
  apiKeyId,
  metric,
  period,
  limit,
  update,
  saving,
}: UpdateLimitFormProps & {
  metric: TokenLimitMetric;
  period: keyof typeof WINDOWS;
  limit: LimitSnapshot | undefined;
}) {
  const t = useTranslations("usage");
  const format = useFormatter();
  const [amount, setAmount] = useState<number | null>(limit?.tokenLimit ?? null);
  const minimum = metric === "total" ? 1 : 0;
  const validAmount = amount !== null && Number.isSafeInteger(amount) && amount >= minimum;

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validAmount || saving) return;
    void update(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: limit?.id,
        apiKeyId,
        scopeType: "global",
        metric,
        resetInterval: period,
        resetTime: limit?.resetTime,
        enabled: limit?.enabled,
        tokenLimit: amount,
      }),
    });
  }

  return (
    <form onSubmit={save} className="space-y-2">
      <NumberInput
        label={t(`tokenLimitMetrics.${metric}`)}
        min={minimum}
        step={1}
        value={amount}
        onValueChange={setAmount}
        disabled={saving}
      />
      {limit && (
        <p className="text-xs text-text-muted">
          {t("tokenLimitProgress", {
            used: format.number(limit.tokensUsed),
            limit: format.number(limit.tokenLimit),
            resetAt: format.dateTime(new Date(limit.nextResetAt), {
              dateStyle: "medium",
              timeStyle: "short",
              timeZone: "UTC",
            }),
          })}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button size="sm" type="submit" loading={saving} disabled={!validAmount}>
          {t("saveLimits")}
        </Button>
        {limit && (
          <Button
            size="sm"
            variant="ghost"
            type="button"
            disabled={saving}
            onClick={() =>
              void update(`${ENDPOINT}?id=${encodeURIComponent(limit.id)}`, { method: "DELETE" })
            }
          >
            {t("tokenLimitRemove")}
          </Button>
        )}
      </div>
    </form>
  );
}
