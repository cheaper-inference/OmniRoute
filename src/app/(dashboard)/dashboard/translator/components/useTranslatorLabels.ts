"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";

export function useTranslatorLabels() {
  const t = useTranslations("translator");
  const tr = useCallback(
    (key: string, fallback: string) => {
      try {
        const translated = t(key as Parameters<typeof t>[0]);
        return translated === key || translated === `translator.${key}` ? fallback : translated;
      } catch {
        return fallback;
      }
    },
    [t]
  );
  return { t, tr };
}
