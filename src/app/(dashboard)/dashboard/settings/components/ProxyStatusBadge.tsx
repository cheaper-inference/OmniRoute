"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/shared/components";
import { isInactiveProxyStatus } from "./proxyRegistryConstants";

interface ProxyStatusBadgeProps {
  status?: string;
}

export function ProxyStatusBadge({ status }: ProxyStatusBadgeProps) {
  const t = useTranslations("settings");
  const isInactive = isInactiveProxyStatus(status);
  return (
    <Badge variant={isInactive ? "error" : "success"} size="sm" dot>
      {isInactive ? t("proxyStatusInactive") : t("proxyStatusActive")}
    </Badge>
  );
}
