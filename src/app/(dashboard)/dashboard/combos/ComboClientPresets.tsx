"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import { useNotificationStore } from "@/store/notificationStore";

const CLIENT_PRESETS = [
  { preset: "cursor", label: "cursorDefaultPreset" },
  { preset: "claude", label: "claudeDefaultPreset" },
] as const;

type ClientPreset = (typeof CLIENT_PRESETS)[number]["preset"];
type PresetResult = { created: string[]; skipped: string[]; failed: string[] };

export default function ComboClientPresets({ onApplied }: { onApplied: () => Promise<unknown> }) {
  const t = useTranslations("combos");
  const notify = useNotificationStore();
  const [applying, setApplying] = useState<ClientPreset | null>(null);

  const apply = async (preset: ClientPreset) => {
    setApplying(preset);
    try {
      const response = await fetch("/api/combos/presets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preset }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { created, skipped, failed }: PresetResult = await response.json();
      if (created.length > 0) await onApplied();

      const summary = t("clientPresetResult", {
        created: created.length,
        skipped: skipped.length,
        failed: failed.length,
      });
      if (failed.length > 0) {
        notify.warning(`${summary}\n${failed.join(", ")}`);
      } else {
        notify.success(summary);
      }
    } catch {
      notify.error(t("clientPresetFailed"));
    } finally {
      setApplying(null);
    }
  };

  return (
    <div role="group" aria-label={t("clientPresets")} className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-text-muted">{t("clientPresets")}</span>
      {CLIENT_PRESETS.map(({ preset, label }) => (
        <Button
          key={preset}
          size="sm"
          variant="secondary"
          disabled={applying !== null}
          loading={applying === preset}
          onClick={() => void apply(preset)}
        >
          {t(label)}
        </Button>
      ))}
    </div>
  );
}
