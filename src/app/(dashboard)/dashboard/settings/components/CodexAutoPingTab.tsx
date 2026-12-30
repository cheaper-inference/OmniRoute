"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card, Toggle, InfoTooltip } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import {
  QUOTA_AUTOPING_PROVIDERS,
  type QuotaAutoPingProvider,
} from "@/shared/constants/quotaAutoPing";
import CodexWakeupsSection from "./CodexWakeupsSection";

type AutoPingConnection = {
  id: string;
  provider: string;
  authType?: string;
  isActive?: boolean;
  name?: string | null;
  email?: string | null;
  displayName?: string | null;
};

type SettingsKey = (typeof QUOTA_AUTOPING_PROVIDERS)[QuotaAutoPingProvider]["settingsKey"];

function connectionLabel(conn: AutoPingConnection): string {
  return conn.displayName || conn.name || conn.email || conn.id;
}

async function readAutoPingSettings(response: Response) {
  if (!response.ok) throw new Error("Failed to read auto-ping settings");
  return response.json();
}

function useAutoPingSettings(provider: QuotaAutoPingProvider, settingsKey: SettingsKey) {
  const [connections, setConnections] = useState<AutoPingConnection[]>([]);
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>({});
  const [revision, setRevision] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [status, setStatus] = useState<"" | "saved" | "error">("");

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch("/api/settings").then(readAutoPingSettings),
      fetch("/api/providers").then((res) => res.json()),
    ])
      .then(([settingsData, providersData]) => {
        if (cancelled) return;
        const oauthConnections: AutoPingConnection[] = (providersData?.connections || []).filter(
          (connection: AutoPingConnection) =>
            connection.provider === provider &&
            connection.authType === "oauth" &&
            (provider === "codex" || connection.isActive === true)
        );
        setConnections(oauthConnections);
        setEnabledMap(settingsData?.[settingsKey]?.connections || {});
        setRevision(settingsData?.settingsRevision);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [provider, settingsKey]);

  useEffect(() => {
    if (status !== "saved") return;
    const timer = setTimeout(() => setStatus(""), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const toggleConnection = async (connectionId: string, checked: boolean) => {
    if (savingId) return;
    setSavingId(connectionId);
    setStatus("");
    const previous = enabledMap;
    const next = { ...enabledMap, [connectionId]: checked };
    setEnabledMap(next);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [settingsKey]: { connections: next }, expectedRevision: revision }),
      });
      if (res.status === 409) {
        const current = await fetch("/api/settings").then(readAutoPingSettings);
        setEnabledMap(current?.[settingsKey]?.connections || {});
        setRevision(current?.settingsRevision);
        setStatus("error");
        return;
      }
      const saved = await readAutoPingSettings(res);
      setRevision(saved?.settingsRevision);
      setStatus("saved");
    } catch {
      setEnabledMap(previous);
      setStatus("error");
    } finally {
      setSavingId(null);
    }
  };

  return { connections, enabledMap, loading, savingId, status, toggleConnection };
}

function AutoPingStatus({
  status,
  settingsKey,
}: {
  status: "" | "saved" | "error";
  settingsKey: SettingsKey;
}) {
  const t = useTranslations("settings");
  if (status === "saved") {
    return (
      <span role="status" className="text-xs font-medium text-success flex items-center gap-1">
        <Icon name="check_circle" size={14} /> {t("saved")}
      </span>
    );
  }
  if (status === "error") {
    return (
      <span role="alert" className="text-xs font-medium text-error flex items-center gap-1">
        <Icon name="error" size={14} /> {t(`${settingsKey}SaveError`)}
      </span>
    );
  }
  return null;
}

function AutoPingConnectionList({
  connections,
  enabledMap,
  savingId,
  settingsKey,
  onToggle,
}: {
  connections: AutoPingConnection[];
  enabledMap: Record<string, boolean>;
  savingId: string | null;
  settingsKey: SettingsKey;
  onToggle: (connectionId: string, checked: boolean) => void;
}) {
  const t = useTranslations("settings");
  return (
    <div className="flex flex-col gap-2 border-t border-border pt-3">
      {connections.map((conn) => (
        <div key={conn.id} className="flex items-center justify-between gap-3 py-1">
          <span className="text-sm font-mono truncate">{connectionLabel(conn)}</span>
          <Toggle
            checked={enabledMap[conn.id] === true}
            onChange={(value) => onToggle(conn.id, value)}
            disabled={savingId !== null}
            ariaLabel={t(`${settingsKey}ToggleAria`, { connection: connectionLabel(conn) })}
          />
        </div>
      ))}
    </div>
  );
}

export default function CodexAutoPingTab({
  provider = "codex",
}: {
  provider?: QuotaAutoPingProvider;
}) {
  const t = useTranslations("settings");
  const { settingsKey } = QUOTA_AUTOPING_PROVIDERS[provider];
  const { connections, enabledMap, loading, savingId, status, toggleConnection } =
    useAutoPingSettings(provider, settingsKey);

  if (!loading && connections.length === 0) return null;

  return (
    <Card
      icon="bolt"
      title={
        <span className="flex items-center gap-1.5">
          {t(`${settingsKey}Title`)}
          <InfoTooltip text={t(`${settingsKey}Warning`)} />
        </span>
      }
      subtitle={t(`${settingsKey}Desc`)}
      action={<AutoPingStatus status={status} settingsKey={settingsKey} />}
    >
      {loading ? (
        <p className="text-sm text-text-muted" role="status">
          {t("loading")}
        </p>
      ) : (
        <>
          <AutoPingConnectionList
            connections={connections}
            enabledMap={enabledMap}
            savingId={savingId}
            settingsKey={settingsKey}
            onToggle={toggleConnection}
          />
          {provider === "codex" && (
            <CodexWakeupsSection
              accounts={connections.map((conn) => ({
                id: conn.id,
                label: connectionLabel(conn),
                inactive: conn.isActive === false,
              }))}
            />
          )}
        </>
      )}
    </Card>
  );
}
