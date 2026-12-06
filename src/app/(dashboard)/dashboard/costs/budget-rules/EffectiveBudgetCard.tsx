"use client";
import { useLocale, useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Notice from "@/shared/components/Notice";
import UsageBar from "./UsageBar";
import { useEffectiveBudget } from "./useBudgetRules";
import { money, usagePercent, type Effective } from "./helpers";

type Translate = ReturnType<typeof useTranslations>;

function useFormatters() {
  const t = useTranslations("budgetRules");
  const locale = useLocale();
  const date = (ms: number) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(ms);
  const per = (amount: number, period: string) =>
    period === "total"
      ? t("perTotal", { amount: money(amount, locale) })
      : t("perUnit", { amount: money(amount, locale), unit: t(`unit_${period}`) });
  return { t, locale, date, per };
}

type Fmt = ReturnType<typeof useFormatters>;

function allowanceSource(
  a: Effective["allowances"][number],
  replaced: Effective["replaced"],
  t: Translate,
  per: Fmt["per"]
): string {
  if (replaced.length > 0) {
    return replaced
      .map((r) => t("cardReplaces", { label: r.label, amount: per(r.amountUsd, r.period) }))
      .join(", ");
  }
  return t("cardFrom", { label: a.source === "override" ? t("personalLabel") : a.label });
}

function AllowanceRow({
  a,
  replaced,
  who,
  fmt,
}: {
  a: Effective["allowances"][number];
  replaced: Effective["replaced"];
  who: string;
  fmt: Fmt;
}) {
  const { t, locale, date, per } = fmt;
  return (
    <div className="flex flex-col gap-1">
      <p className="font-medium">
        {t("cardCanSpend", { name: who, amount: per(a.amountUsd, a.period) })}
        {" — "}
        {allowanceSource(a, replaced, t, per)}
      </p>
      <UsageBar percent={usagePercent(a.spentUsd, a.amountUsd)} label={a.label} />
      <p className="text-sm text-text-muted">
        {t("cardSpent", { amount: money(a.spentUsd, locale) })} ·{" "}
        {t("cardRemaining", { amount: money(a.remainingUsd, locale) })} ·{" "}
        {a.period === "total" ? t("cardNeverResets") : t("cardResets", { date: date(a.resetAtMs) })}
      </p>
    </div>
  );
}

function PoolRow({ p, fmt }: { p: Effective["pools"][number]; fmt: Fmt }) {
  const { t, locale, per } = fmt;
  const left = Math.max(0, p.amountUsd - p.spentUsd);
  return (
    <p className="text-sm">
      {left > 0
        ? t("cardPool", {
            label: p.label,
            remaining: money(left, locale),
            amount: per(p.amountUsd, p.period),
          })
        : t("cardPoolEmpty", { label: p.label })}
    </p>
  );
}

/** Plain-language view of what one key can spend, why, and what is left. */
export default function EffectiveBudgetCard({ keyId, name }: { keyId: string; name?: string }) {
  const fmt = useFormatters();
  const { t } = fmt;
  const { data, loading, error, reload } = useEffectiveBudget(keyId);
  const who = name || t("thisPerson");

  if (error) {
    return (
      <Notice variant="critical" icon="error">
        {t("cardLoadError")}{" "}
        <Button size="2xs" variant="outline" onClick={() => void reload()}>
          {t("retry")}
        </Button>
      </Notice>
    );
  }
  if (!data) {
    return loading ? (
      <p role="status" className="text-sm text-text-muted">
        {t("loading")}
      </p>
    ) : null;
  }
  // Live allowances are always shown: they are enforced whatever the exempt flag says.
  const exempt = data.exempt && data.allowances.length === 0;
  const empty = !exempt && data.allowances.length === 0 && data.pools.length === 0;
  return (
    <div className="flex flex-col gap-3" aria-label={t("cardTitle")}>
      {exempt && <p className="font-medium">{t("cardExempt", { name: who })}</p>}
      {empty && <p className="text-sm text-text-muted">{t("cardEmpty")}</p>}
      {data.allowances.map((a) => (
        <AllowanceRow
          key={`${a.period}-${a.label}`}
          a={a}
          replaced={data.replaced.filter((r) => r.period === a.period)}
          who={who}
          fmt={fmt}
        />
      ))}
      {data.pools.map((p) => (
        <PoolRow key={`${p.label}-${p.period}`} p={p} fmt={fmt} />
      ))}
      {data.otherLimits.length > 0 && (
        <Notice variant="info" icon="info">
          {t("cardOthers", { list: data.otherLimits.map((k) => t(`other_${k}`)).join(", ") })}
        </Notice>
      )}
    </div>
  );
}
