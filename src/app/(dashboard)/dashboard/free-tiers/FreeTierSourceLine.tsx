import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import { Button } from "@omniroute/ui-kit/button";
import {
  formatCuratedDate,
  formatRelativeAge,
} from "@/app/(dashboard)/dashboard/usage/components/FreeBudgetCard";
import type { FreeTierSummarySource } from "@/shared/types/freeTierSummary";
import type { resolveFreeTierSourceState } from "./freeTierSourceState";

export function FreeTierSourceLine({
  state,
  source,
  locale,
  onRefresh,
  refreshing = false,
}: {
  state: ReturnType<typeof resolveFreeTierSourceState>;
  source: FreeTierSummarySource;
  locale: string;
  onRefresh?: () => void;
  refreshing?: boolean;
}) {
  const t = useTranslations("freeBudget");
  if (state.kind === "release" || state.kind === "release-newer") {
    const date = source.generatedAt && formatCuratedDate(source.generatedAt, locale);
    return (
      <div className="space-y-1 text-sm text-text-muted">
        <p>{date ? t("live.sourceRelease", { date }) : t("live.sourceReleaseUnknown")}</p>
        {state.kind === "release-newer" && <p>{t("live.sourceReleaseNewer")}</p>}
      </div>
    );
  }

  const age =
    source.generatedAt &&
    formatRelativeAge(source.generatedAt, Date.parse(source.servedAt), locale);
  if (state.kind === "radar-fresh" && age) {
    return (
      <p className="text-sm text-text-muted">
        {t("live.sourceRadar", { version: source.version ?? "—", age })}
      </p>
    );
  }

  return (
    <Alert
      variant="warning"
      layout="inline"
      dismissible={false}
      description={age ? t("live.sourceOld", { age }) : t("live.sourceOldUnknown")}
      actions={
        state.canRefresh && onRefresh ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={refreshing}
            onClick={onRefresh}
          >
            {t("live.refreshNow")}
          </Button>
        ) : undefined
      }
    />
  );
}
