"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useConfirmDialog } from "@/shared/hooks/useConfirmDialog";
import {
  MODEL_PROBE_CAPABILITIES,
  MODEL_PROBE_FILTERS,
  isFreshProbe,
  type ModelProbeCapabilities,
  type ModelProbeFilter,
  type ModelProbeTarget,
} from "@/shared/contracts/modelCapabilityProbes";
import Button from "./Button";
import CapabilityBadge from "./CapabilityBadge";
import Checkbox from "./Checkbox";

export function ModelCapabilityProbeBadge({
  capabilities,
  now,
}: {
  capabilities: ModelProbeCapabilities;
  now: number;
}) {
  const t = useTranslations("common.modelCapabilityProbe");
  const chat = capabilities.chat;
  const confirmed = MODEL_PROBE_CAPABILITIES.filter((capability) => {
    const evidence = capabilities[capability];
    return capability !== "chat" && evidence?.verdict === "answered" && isFreshProbe(evidence, now);
  });
  if (!chat || !isFreshProbe(chat, now)) return null;
  return (
    <CapabilityBadge className="ml-1">
      {confirmed.length ? confirmed.map((capability) => t(capability)).join(", ") : t(chat.verdict)}
    </CapabilityBadge>
  );
}

type ControlsProps = {
  ready: boolean;
  progress: { done: number; total: number } | null;
  error: boolean;
  hasResults: boolean;
  filters: ReadonlySet<ModelProbeFilter>;
  onToggleFilter: (filter: ModelProbeFilter) => void;
  getPendingTargets: (probeAudio: boolean) => ModelProbeTarget[];
  detect: (targets: ModelProbeTarget[], probeAudio: boolean) => Promise<void>;
};

export function ModelCapabilityProbeControls({
  ready,
  progress,
  error,
  hasResults,
  filters,
  onToggleFilter,
  getPendingTargets,
  detect,
}: ControlsProps) {
  const t = useTranslations("common.modelCapabilityProbe");
  const { requestConfirm, confirmDialog } = useConfirmDialog();
  const [probeAudio, setProbeAudio] = useState(false);
  const pending = getPendingTargets(probeAudio);

  async function handleDetect() {
    if (!pending.length) return;
    const confirmed = await requestConfirm({
      message: t("confirm", { count: pending.length }),
      confirmText: t("detect"),
      variant: "primary",
    });
    if (confirmed) await detect(pending, probeAudio);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={!ready || Boolean(progress) || !pending.length}
          onClick={handleDetect}
        >
          {progress ? t("progress", progress) : t("detect")}
        </Button>
        <Checkbox
          checked={probeAudio}
          disabled={Boolean(progress)}
          onChange={(event) => setProbeAudio(event.target.checked)}
          label={t("includeAudio")}
        />
        {error && (
          <p role="status" className="text-xs text-error">
            {t("requestError")}
          </p>
        )}
      </div>
      {(hasResults || filters.size > 0) && (
        <div role="group" aria-label={t("measured")} className="flex flex-wrap items-center gap-1">
          <span className="text-xs text-text-muted">{t("measured")}</span>
          {MODEL_PROBE_FILTERS.map((filter) => (
            <Button
              key={filter}
              size="sm"
              variant={filters.has(filter) ? "primary" : "outline"}
              aria-pressed={filters.has(filter)}
              onClick={() => onToggleFilter(filter)}
            >
              {t(filter)}
            </Button>
          ))}
        </div>
      )}
      {confirmDialog}
    </div>
  );
}
