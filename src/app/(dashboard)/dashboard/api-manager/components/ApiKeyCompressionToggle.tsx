"use client";

import { useTranslations } from "next-intl";
import { ApiKeyPermissionToggle } from "./ApiKeyPermissionToggle";

/** Per-key prompt-compression policy used by the API key permissions modal. */
export function ApiKeyCompressionToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  const tSettings = useTranslations("settings");

  return (
    <ApiKeyPermissionToggle
      title={tSettings("compressionTitle")}
      description={tSettings("compressionDesc")}
      enabled={enabled}
      onToggle={onToggle}
    />
  );
}
