"use client";
import { useTranslations } from "next-intl";
import type { ActivityItem } from "../model/activityInbox";

function NextSteps({ item }: { item: ActivityItem }) {
  const t = useTranslations("orchestration.inbox");
  const { status, source } = item;
  return (
    <>
      {status === "waiting_input" && (
        <p>{source === "launcher" ? t("answerLocal") : t("answerClient")}</p>
      )}
      {status === "waiting_approval" && (
        <p>{source === "cloud-agent" ? t("reviewPlan") : t("reviewClient")}</p>
      )}
      {status === "blocked" && <p>{t("checkAccess")}</p>}
      {status === "interrupted" && <p>{t("inspectWork")}</p>}
      {status === "cancel_requested" && <p>{t("confirmStop")}</p>}
    </>
  );
}
function ResultDetails({ result }: { result: NonNullable<ActivityItem["result"]> }) {
  const t = useTranslations("orchestration.inbox");
  return (
    <>
      {result.changedFiles !== undefined && <p>{t("files", { count: result.changedFiles })}</p>}
      {result.tests && <p>{t("tests." + result.tests)}</p>}
      {result.tokens !== undefined && <p>{t("tokens", { count: result.tokens })}</p>}
      {result.credits !== undefined && <p>{t("credits", { count: result.credits })}</p>}
      {result.evidenceId && (
        <p>
          {t("evidence")} <bdi>{result.evidenceId}</bdi>
        </p>
      )}
    </>
  );
}
export function ActivityDetails({ item }: { item: ActivityItem }) {
  const t = useTranslations("orchestration.inbox");
  const { status, reason, action, completedSteps, denials, source, result } = item;
  const stopped = ["blocked", "interrupted", "failed", "skipped"].includes(status);
  return (
    <div className="space-y-1 break-words text-sm">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className={stopped ? "text-warning" : "text-primary"}>{t("status." + status)}</span>
        <span className="text-text-muted">{t("source." + source)}</span>
        {item.scheduled && <span>{t("scheduled")}</span>}
      </div>
      {action && stopped && <p>{t("action." + action)}</p>}
      {(stopped || reason) && <p>{reason ? t("reason." + reason) : t("unknown")}</p>}
      {denials > 1 && <p>{t("denials", { count: denials })}</p>}
      {completedSteps !== undefined && <p>{t("steps", { count: completedSteps })}</p>}
      <NextSteps item={item} />
      {result && <ResultDetails result={result} />}
      {status === "completed" && item.noChange && <p>{t("unchanged")}</p>}
    </div>
  );
}
