"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/shared/utils/cn";

export function StoreEditionNotice({ className }: { className?: string }) {
  const t = useTranslations("common");

  return <p className={cn("text-sm text-text-muted", className)}>{t("storeEditionUnavailable")}</p>;
}
