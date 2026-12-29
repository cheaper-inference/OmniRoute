"use client";

import { Card, Toggle } from "@/shared/components";
import { useTranslations } from "next-intl";
import { useLoggingSetting } from "./useLoggingSetting";

export default function LogToolSourcesCard() {
  const { checked, loading, save } = useLoggingSetting("logToolSources", false);
  const t = useTranslations("settings");

  return (
    // Header-only card: the toggle sits in the header action slot (no body below it).
    <Card
      icon="troubleshoot"
      title={t("logToolSourcesToggle")}
      subtitle={t("logToolSourcesDescription")}
      className="[&>[data-slot=card-header]]:mb-0"
      action={
        <Toggle
          ariaLabel={t("logToolSourcesToggle")}
          checked={checked}
          onChange={(value) => save({ logToolSources: value })}
          disabled={loading}
        />
      }
    />
  );
}
