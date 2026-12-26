"use client";

import { useTranslations } from "next-intl";
import DashboardErrorPanel, { type DashboardErrorProps } from "../DashboardErrorPanel";

export default function SettingsError(props: DashboardErrorProps) {
  const t = useTranslations("settings");
  return (
    <DashboardErrorPanel
      {...props}
      title={t("errorPage.title")}
      description={t("errorPage.description")}
      formatId={(id) => t("errorPage.errorId", { id })}
      retryLabel={t("errorPage.retry")}
      retryIcon="refresh"
    />
  );
}
