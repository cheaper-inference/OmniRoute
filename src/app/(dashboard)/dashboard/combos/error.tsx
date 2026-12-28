"use client";

import { useTranslations } from "next-intl";
import DashboardErrorPanel, { type DashboardErrorProps } from "../DashboardErrorPanel";

export default function CombosError(props: DashboardErrorProps) {
  const t = useTranslations("combos");
  return (
    <DashboardErrorPanel
      {...props}
      title={t("errorTitle")}
      description={t("errorDescription")}
      formatId={(id) => t("errorId", { id })}
      retryLabel={t("errorRetry")}
    />
  );
}
