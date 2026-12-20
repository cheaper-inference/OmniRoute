"use client";

import { useTranslations } from "next-intl";
import { Select } from "@/shared/components";
import { isOpenAICompatibleProvider } from "@/shared/constants/providers";
import { OPENAI_FORMAT_CACHE_CONTROL } from "./connectionCacheControlPassthrough";

export default function CacheControlPassthroughField({
  provider,
  enabled,
  onChange,
}: {
  provider?: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}) {
  const t = useTranslations("providers");
  if (!isOpenAICompatibleProvider(provider)) return null;

  return (
    <Select
      native
      label={t("cacheControlPassthroughLabel")}
      hint={t("cacheControlPassthroughHint")}
      value={enabled ? OPENAI_FORMAT_CACHE_CONTROL : "default"}
      onChange={(event) => onChange(event.target.value === OPENAI_FORMAT_CACHE_CONTROL)}
      options={[
        { value: "default", label: t("cacheControlPassthroughDefault") },
        { value: OPENAI_FORMAT_CACHE_CONTROL, label: t("cacheControlPassthroughOpenAIFormat") },
      ]}
    />
  );
}
