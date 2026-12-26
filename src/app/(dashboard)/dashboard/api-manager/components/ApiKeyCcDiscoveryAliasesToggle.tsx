"use client";

import { useTranslations } from "next-intl";
import { ApiKeyPermissionToggle } from "./ApiKeyPermissionToggle";

/**
 * Controls whether GET /v1/models adds `claude/...` compatibility mirrors for
 * this key. It only changes discovery output; the underlying model/combo
 * permissions remain authoritative for dispatch.
 */
export function ApiKeyCcDiscoveryAliasesToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  const tSettings = useTranslations("settings");

  return (
    <ApiKeyPermissionToggle
      title={tSettings("ccDiscoveryAliasesTitle")}
      description={tSettings("ccDiscoveryAliasesDesc")}
      enabled={enabled}
      onToggle={onToggle}
    />
  );
}
