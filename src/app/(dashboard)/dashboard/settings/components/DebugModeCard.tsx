"use client";

import { Card, Toggle } from "@/shared/components";
import { useTranslations } from "next-intl";
import { useLoggingSetting } from "./useLoggingSetting";

export default function DebugModeCard() {
  const { checked, loading, save } = useLoggingSetting("debugMode", true);
  const t = useTranslations("settings");

  return (
    // Header-only card: the toggle sits in the header action slot, so the header's
    // bottom margin (there is no body below it) is dropped.
    <Card
      icon="bug_report"
      title={t("debugToggle")}
      className="[&>[data-slot=card-header]]:mb-0"
      action={
        <Toggle
          ariaLabel={t("debugToggle")}
          checked={checked}
          onChange={(value) => save({ debugMode: value })}
          disabled={loading}
        />
      }
    />
  );
}
