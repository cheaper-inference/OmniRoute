"use client";

/**
 * Toggle for "auto-restart an adopted process." When a supervisor's
 * probeBeforeSpawn finds a healthy instance already on its port, it adopts
 * that process rather than spawning a new one — but an adopted process has
 * no piped stdout/stderr (nothing was ever spawned to pipe from), so the
 * Logs panel stays empty for its whole lifetime. Enabling this immediately
 * kills an adopted process and spawns a fresh one this supervisor actually
 * owns, trading one restart for working log capture. Off by default —
 * killing a process the operator didn't ask to be killed should be opt-in.
 */

import { useTranslations } from "next-intl";
import ServiceFlagToggle from "./ServiceFlagToggle";

interface AutoRestartAdoptedToggleProps {
  name: string;
}

export function AutoRestartAdoptedToggle({ name }: AutoRestartAdoptedToggleProps) {
  const t = useTranslations("embeddedServices");
  return (
    <ServiceFlagToggle
      name={name}
      flag="autoRestartAdopted"
      label={t("autoRestartAdopted")}
      description={t("autoRestartAdoptedDescription")}
    />
  );
}
