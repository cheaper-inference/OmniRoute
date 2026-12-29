"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Badge, Card, Input, Notice, Select, Toggle } from "@/shared/components";
import type { MistralVibeTransportMode } from "@omniroute/open-sse/config/mistralVibe.ts";

interface RuntimeStatus {
  installed: boolean;
  runnable: boolean;
  command: string | null;
  commandPath: string | null;
  acpBinary: string;
  hasLocalEnvKey: boolean;
  envPath: string;
  httpCallSourceFlagEnabled: boolean;
}

interface MistralVibeConnectionSectionProps {
  provider?: string | null;
  providerSpecificData?: Record<string, unknown>;
  transportMode: MistralVibeTransportMode;
  httpCallSourceAttribution: boolean;
  acpBinary: string;
  vibeHome: string;
  onChange: (patch: {
    vibeTransportMode?: MistralVibeTransportMode;
    vibeHttpCallSourceAttribution?: boolean;
    vibeAcpBinary?: string;
    vibeHome?: string;
  }) => void;
}

function readVibeMeta(providerSpecificData?: Record<string, unknown>) {
  const planType =
    typeof providerSpecificData?.vibePlanType === "string"
      ? providerSpecificData.vibePlanType
      : null;
  const workspaceName =
    typeof providerSpecificData?.vibeWorkspaceName === "string"
      ? providerSpecificData.vibeWorkspaceName
      : typeof providerSpecificData?.vibeOrganizationName === "string"
        ? providerSpecificData.vibeOrganizationName
        : null;
  return { planType, workspaceName };
}

function MistralVibeAcpSettings({
  runtimeStatus,
  acpBinary,
  vibeHome,
  onChange,
}: {
  runtimeStatus: RuntimeStatus | null;
  acpBinary: string;
  vibeHome: string;
  onChange: MistralVibeConnectionSectionProps["onChange"];
}) {
  const t = useTranslations("providers");
  if (!runtimeStatus) return null;
  const command = runtimeStatus.commandPath || runtimeStatus.acpBinary || "vibe-acp";
  return (
    <>
      {runtimeStatus.runnable ? (
        <Notice variant="success" icon="check_circle">
          {t("mistralVibeRuntimeReady", { command })}
        </Notice>
      ) : (
        <Notice variant="warning" icon="warning">
          {t("mistralVibeRuntimeMissing")}
        </Notice>
      )}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label={t("mistralVibeAcpBinaryLabel")}
          value={acpBinary}
          onChange={(e) => onChange({ vibeAcpBinary: e.target.value })}
          placeholder={t("mistralVibeAcpBinaryPlaceholder")}
          inputClassName="text-xs"
          mono
        />
        <Input
          label={t("mistralVibeHomeLabel")}
          value={vibeHome}
          onChange={(e) => onChange({ vibeHome: e.target.value })}
          placeholder={t("mistralVibeHomePlaceholder")}
          inputClassName="text-xs"
          mono
        />
      </div>
    </>
  );
}

function MistralVibeHttpSettings({
  httpCallSourceAttribution,
  runtimeStatus,
  onChange,
}: {
  httpCallSourceAttribution: boolean;
  runtimeStatus: RuntimeStatus | null;
  onChange: MistralVibeConnectionSectionProps["onChange"];
}) {
  const t = useTranslations("providers");
  return (
    <div className="flex flex-col gap-3">
      <Toggle
        checked={httpCallSourceAttribution}
        onChange={(checked) => onChange({ vibeHttpCallSourceAttribution: checked })}
        label={t("mistralVibeCallSourceLabel")}
        description={t("mistralVibeCallSourceHint")}
      />
      {httpCallSourceAttribution && runtimeStatus?.httpCallSourceFlagEnabled === false && (
        <Notice variant="warning" icon="flag">
          {t("mistralVibeCallSourceFlagOffNotice")}
        </Notice>
      )}
    </div>
  );
}

/**
 * Per-connection transport & attribution controls for `mistral-vibe` / `mvibe`.
 * Renders nothing for any other provider.
 */
export default function MistralVibeConnectionSection({
  provider,
  providerSpecificData,
  transportMode,
  httpCallSourceAttribution,
  acpBinary,
  vibeHome,
  onChange,
}: MistralVibeConnectionSectionProps) {
  const t = useTranslations("providers");
  const isMistralVibe = provider === "mistral-vibe" || provider === "mvibe";
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus | null>(null);

  useEffect(() => {
    if (!isMistralVibe) return;
    let active = true;
    fetch("/api/providers/mistral-vibe/runtime-status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RuntimeStatus | null) => {
        if (active && data) setRuntimeStatus(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [isMistralVibe]);

  if (!isMistralVibe) return null;
  const { planType, workspaceName } = readVibeMeta(providerSpecificData);

  return (
    <Card.Section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-text-main">{t("mistralVibeSectionTitle")}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {planType && <Badge variant="primary">{t("mistralVibePlanBadge", { planType })}</Badge>}
          {workspaceName && <Badge variant="default">{workspaceName}</Badge>}
        </div>
      </div>

      <Select
        label={t("mistralVibeTransportLabel")}
        value={transportMode}
        options={[
          { value: "acp", label: t("mistralVibeTransportAcp") },
          { value: "http", label: t("mistralVibeTransportHttp") },
        ]}
        onChange={(e) =>
          onChange({ vibeTransportMode: e.target.value === "http" ? "http" : "acp" })
        }
        hint={
          transportMode === "http"
            ? t("mistralVibeTransportHintHttp")
            : t("mistralVibeTransportHintAcp")
        }
      />

      {transportMode === "acp" ? (
        <>
          <Notice variant="info" icon="info">
            {t("mistralVibeAcpTextOnlyNotice")}
          </Notice>
          <MistralVibeAcpSettings
            runtimeStatus={runtimeStatus}
            acpBinary={acpBinary}
            vibeHome={vibeHome}
            onChange={onChange}
          />
        </>
      ) : (
        <MistralVibeHttpSettings
          httpCallSourceAttribution={httpCallSourceAttribution}
          runtimeStatus={runtimeStatus}
          onChange={onChange}
        />
      )}
    </Card.Section>
  );
}
