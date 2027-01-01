"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Card from "@/shared/components/Card";
import Toggle from "@/shared/components/Toggle";
import {
  DAILY_CHECK_IN_PROVIDERS,
  type DailyCheckInProvider,
  type DailyCheckInStatus,
} from "@/shared/constants/dailyCheckIn";

const settingsUrl = "/api/settings/checkin";

function isProviderStatus(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const { enabled, outcomes } = value as { enabled?: unknown; outcomes?: unknown };
  return typeof enabled === "boolean" && !!outcomes && typeof outcomes === "object";
}

/** The settings route's body, or null when it lacks a status for any provider. */
function parseStatus(value: unknown): DailyCheckInStatus | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  return DAILY_CHECK_IN_PROVIDERS.every((provider) => isProviderStatus(record[provider]))
    ? (value as DailyCheckInStatus)
    : null;
}

async function readStatus(response: Response): Promise<DailyCheckInStatus> {
  const status = parseStatus(await response.json());
  if (!status) throw new Error("Malformed daily check-in settings response");
  return status;
}
const providerLabels: Record<DailyCheckInProvider, string> = {
  "codebuddy-cn": "CodeBuddy CN",
  qoder: "Qoder",
  workbuddy: "WorkBuddy",
};
const providerRequirementKeys: Record<DailyCheckInProvider, string> = {
  "codebuddy-cn": "dailyCheckInCodeBuddyRequirement",
  qoder: "dailyCheckInQoderRequirement",
  workbuddy: "dailyCheckInWorkbuddyRequirement",
};
const outcomeKeys = {
  claimed: "dailyCheckInClaimed",
  "already-claimed": "dailyCheckInAlreadyClaimed",
  ineligible: "dailyCheckInIneligible",
  "auth-required": "dailyCheckInAuthRequired",
  failed: "dailyCheckInFailed",
  skipped: "dailyCheckInSkipped",
  pending: "dailyCheckInPending",
} as const;

function CheckInOutcomes({
  outcomes,
}: {
  outcomes: DailyCheckInStatus[DailyCheckInProvider]["outcomes"];
}) {
  const t = useTranslations("usage");
  const results = Object.entries(outcomeKeys).flatMap(([outcome, label]) => {
    const count = outcomes[outcome as keyof typeof outcomeKeys];
    return count ? [t(label, { count })] : [];
  });
  return (
    <p className="mt-1 text-xs text-text-muted">
      {results.join(" · ") || t("dailyCheckInNoAttempts")}
    </p>
  );
}

function CheckInProviderControl({
  provider,
  status,
  saving,
  onChange,
}: {
  provider: DailyCheckInProvider;
  status: DailyCheckInStatus[DailyCheckInProvider];
  saving: boolean;
  onChange: (enabled: boolean) => void;
}) {
  const t = useTranslations("usage");
  return (
    <div>
      <Toggle
        checked={status.enabled}
        disabled={saving}
        label={providerLabels[provider]}
        description={t(providerRequirementKeys[provider])}
        onChange={onChange}
      />
      {status.enabled && <CheckInOutcomes outcomes={status.outcomes} />}
    </div>
  );
}

export default function DailyCreditCheckIn() {
  const t = useTranslations("usage");
  const [status, setStatus] = useState<DailyCheckInStatus | null>(null);
  const [error, setError] = useState<"load" | "save" | "sign-in" | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(settingsUrl, { signal: controller.signal });
        if (response.status === 401 || response.status === 403) {
          setError("sign-in");
          return;
        }
        if (!response.ok) throw new Error();
        setStatus(await readStatus(response));
      } catch {
        if (!controller.signal.aborted) setError("load");
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  async function save(provider: DailyCheckInProvider, enabled: boolean) {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(settingsUrl, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, enabled }),
      });
      if (!response.ok) throw new Error();
      setStatus(await readStatus(response));
    } catch {
      setError("save");
    } finally {
      setSaving(false);
    }
  }

  const errorKey =
    error &&
    {
      load: "dailyCheckInLoadError",
      save: "dailyCheckInSaveError",
      "sign-in": "dailyCheckInSignIn",
    }[error];

  return (
    <Card padding="md">
      <h2 className="ci-heading" data-size="md">
        {t("dailyCheckInTitle")}
      </h2>
      <p className="mt-1 text-sm text-text-muted">{t("dailyCheckInDescription")}</p>
      {errorKey && (
        <p role="alert" className="mt-3 text-sm text-text-muted">
          {t(errorKey)}
        </p>
      )}
      {!status && !error && (
        <p role="status" className="mt-3 text-sm text-text-muted">
          {t("loadingQuotas")}
        </p>
      )}
      {status && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {DAILY_CHECK_IN_PROVIDERS.map((provider) => (
            <CheckInProviderControl
              key={provider}
              provider={provider}
              status={status[provider]}
              saving={saving}
              onChange={(enabled) => void save(provider, enabled)}
            />
          ))}
        </div>
      )}
    </Card>
  );
}
