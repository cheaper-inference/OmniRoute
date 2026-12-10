"use client";

import { useTranslations } from "next-intl";

import { OMNIROUTE_AI_CONTENT_REPORT_URL } from "@/shared/constants/projectLinks";

export default function ReportAiContentLink() {
  const t = useTranslations("playground");

  return (
    <a
      href={OMNIROUTE_AI_CONTENT_REPORT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-6 items-center rounded-sm text-xs text-text-muted underline underline-offset-2 hover:text-text-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {t("reportAiContent")}
    </a>
  );
}
