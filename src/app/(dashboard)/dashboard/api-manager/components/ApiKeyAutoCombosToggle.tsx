"use client";

import { useTranslations } from "next-intl";
import { ApiKeyPermissionToggle } from "./ApiKeyPermissionToggle";

/**
 * Per-key access to the built-in `auto/*` combos, used by the API key
 * permissions modal.
 *
 * `auto/*` ids are virtual, so `allowedCombos` cannot constrain them — this is
 * the only per-key gate that reaches them. Enabled by default: a key that has
 * never been configured keeps the historical access.
 */
export function ApiKeyAutoCombosToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  const tSettings = useTranslations("settings");

  return (
    <ApiKeyPermissionToggle
      title={tSettings("autoCombosTitle")}
      description={tSettings("autoCombosDesc")}
      enabled={enabled}
      onToggle={onToggle}
    />
  );
}
