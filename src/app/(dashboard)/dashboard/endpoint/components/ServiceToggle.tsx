"use client";

import { useTranslations } from "next-intl";
import { Switch } from "@omniroute/ui-kit/switch";
import Badge from "@/shared/components/Badge";

export type ServiceStatus = { online: boolean; loading: boolean };

export function ServiceToggle({
  namespace,
  label,
  status,
  enabled,
  onToggle,
  toggling,
}: {
  namespace: "a2aDashboard" | "mcpDashboard";
  label: string;
  status: ServiceStatus;
  enabled: boolean;
  onToggle: () => void;
  toggling: boolean;
}) {
  const t = useTranslations(namespace);
  const action = enabled ? t("disableLabel", { label }) : t("enableLabel", { label });
  const online = enabled && status.online;
  const loading = enabled && status.loading;

  return (
    <div className="flex items-center gap-3">
      <Badge variant={loading ? "default" : online ? "success" : "error"} dot>
        {loading ? "..." : online ? t("online") : t("offline")}
      </Badge>

      <Switch
        checked={enabled}
        onCheckedChange={onToggle}
        disabled={toggling}
        aria-label={action}
        title={action}
      />
    </div>
  );
}
