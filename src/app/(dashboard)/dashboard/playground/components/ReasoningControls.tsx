"use client";

// src/app/(dashboard)/dashboard/playground/components/ReasoningControls.tsx
//
// #6241: effort selector + thinking toggle for the Playground. Rendered only when the selected
// model supports thinking (spec.show); the effort options come from the model's `effort_tiers`
// (fallback to the canonical vocabulary), resolved by `resolveReasoningControls`.

import type { PlaygroundParams } from "./ParamSliders";
import type { ReasoningControlSpec } from "./reasoningControlUtils";
import { useTranslations } from "next-intl";
import Select from "@/shared/components/Select";
import Toggle from "@/shared/components/Toggle";

interface ReasoningControlsProps {
  spec: ReasoningControlSpec;
  params: PlaygroundParams;
  setParams: (params: PlaygroundParams) => void;
}

/** Human-friendly label for a canonical/tier effort value (e.g. "xhigh" -> "Xhigh"). */
function effortLabel(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function ReasoningControls({ spec, params, setParams }: ReasoningControlsProps) {
  const t = useTranslations("playground");
  if (!spec.show && !spec.persistentUnavailableReason) return null;

  function update<K extends keyof PlaygroundParams>(key: K, value: PlaygroundParams[K]) {
    setParams({ ...params, [key]: value });
  }

  const persistentActive = Boolean(params.persistent && spec.supportsPersistent);

  function togglePersistent() {
    const nextPersistent = !params.persistent;
    setParams({
      ...params,
      persistent: nextPersistent,
      effort: nextPersistent ? "" : params.effort,
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <span className="ci-eyebrow" data-weight="medium">
        {t("reasoningLabel")}
      </span>

      {spec.show && (
        <>
          {/* Thinking toggle */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted font-medium">{t("thinking")}</span>
            <Toggle
              size="sm"
              checked={params.thinking}
              ariaLabel={t("thinking")}
              onChange={() => update("thinking", !params.thinking)}
            />
          </div>

          {/* Effort selector (native kit select: disabled when opt-in Persistent mode is active) */}
          <Select
            label={t("effort")}
            value={persistentActive ? "" : params.effort}
            onChange={(e) => setParams({ ...params, effort: e.target.value, persistent: false })}
            nativeSize="xs"
            disabled={persistentActive}
          >
            <option value="">{t("effortDefault")}</option>
            {spec.effortOptions.map((opt) => (
              <option key={opt} value={opt}>
                {effortLabel(opt)}
              </option>
            ))}
          </Select>
        </>
      )}

      {/* Opt-in Persistent mode (24h): exposed ONLY when positive capability is verified */}
      {spec.supportsPersistent && (
        <div className="flex flex-col gap-1 pt-1 border-t border-border/60">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted font-medium">{t("persistentMode")}</span>
            <Toggle
              size="sm"
              checked={Boolean(params.persistent)}
              ariaLabel={t("persistentMode")}
              onChange={togglePersistent}
            />
          </div>
          <p className="text-[11px] leading-snug text-text-muted">{t("persistentModeHint")}</p>
        </div>
      )}

      {!spec.supportsPersistent && spec.persistentUnavailableReason && (
        <p className="text-[11px] leading-snug text-text-muted">
          {spec.persistentUnavailableReason}
        </p>
      )}
    </div>
  );
}
