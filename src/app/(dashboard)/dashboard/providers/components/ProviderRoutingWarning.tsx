import { useLocale, useTranslations } from "next-intl";
import useEmailPrivacyStore from "@/store/emailPrivacyStore";
import { stableAccountSuffix } from "@/shared/utils/formatting";
import { pickDisplayValue } from "@/shared/utils/maskEmail";
import type { ProviderRoutingSkip } from "../hooks/useProviderRoutingSkips";

export default function ProviderRoutingWarning({ skips }: { skips: ProviderRoutingSkip[] }) {
  const t = useTranslations("providers");
  const common = useTranslations("common");
  const locale = useLocale();
  const emailsVisible = useEmailPrivacyStore((state) => state.emailsVisible);
  const formatTime = new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "medium" });

  return (
    <details className="mt-1 rounded-lg border border-warning/25 bg-warning/5 px-2.5 py-1.5 text-xs">
      <summary className="cursor-pointer font-medium text-warning">
        {t("routingSkippedConnections", { count: skips.length })}
      </summary>
      <ul className="mt-1.5 space-y-1.5 text-text-muted">
        {skips.map(({ connectionId, name, lastFailureAt, models }) => {
          const fallback = `${t("connectionFallback")} #${stableAccountSuffix(connectionId)}`;
          const label = pickDisplayValue(
            [name === connectionId ? null : name],
            emailsVisible,
            fallback
          );
          const failureMs = Date.parse(lastFailureAt ?? "");
          return (
            <li key={connectionId} className="flex flex-col gap-0.5 break-words">
              <span className="font-medium text-text-main">{label}</span>
              {models.length > 0 && (
                <span>{t("routingSkippedScopes", { scopes: models.join(", ") })}</span>
              )}
              {Number.isFinite(failureMs) && (
                <span>
                  {common("lastFailure")}{" "}
                  <time dateTime={lastFailureAt ?? undefined}>{formatTime.format(failureMs)}</time>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </details>
  );
}
