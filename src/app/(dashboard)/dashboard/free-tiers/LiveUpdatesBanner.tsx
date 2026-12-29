"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import { Button } from "@omniroute/ui-kit/button";
import { useLocalDismissal } from "@/shared/hooks/useLocalDismissal";

export async function requestRadarSync(): Promise<void> {
  await fetch("/api/radar/sync-all", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  }).catch(() => {
    // A failed download leaves the server's last signed copy available.
  });
}

async function activateLiveUpdates(): Promise<boolean> {
  const response = await fetch("/api/radar/settings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ optIn: true }),
  });
  if (!response.ok) return false;

  await requestRadarSync();
  return true;
}

export function LiveUpdatesBanner({
  visible,
  onActivated,
  activate = activateLiveUpdates,
}: {
  visible: boolean;
  onActivated: () => void;
  activate?: () => Promise<boolean>;
}) {
  const t = useTranslations("freeBudget");
  const { dismissed, dismiss } = useLocalDismissal("omniroute-free-tiers-live-banner-dismissed-v1");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!visible || dismissed) return null;

  async function handleActivate() {
    setSending(true);
    setFailed(false);
    const activated = await activate().catch(() => false);
    setFailed(!activated);
    setSending(false);
    if (activated) onActivated();
  }

  return (
    <Alert
      variant="info"
      title={t("live.bannerTitle")}
      description={
        <>
          <p>{t("live.bannerBody")}</p>
          <p className="mt-1">{t("live.bannerFooter")}</p>
          {failed && <p className="mt-2 text-warning">{t("live.bannerFailed")}</p>}
        </>
      }
      actions={
        <>
          <Button type="button" size="sm" disabled={sending} onClick={handleActivate}>
            {t("live.bannerAccept")}
          </Button>
          <Button type="button" variant="ghost" size="sm" disabled={sending} onClick={dismiss}>
            {t("live.bannerDecline")}
          </Button>
        </>
      }
      dismissLabel={t("live.bannerDecline")}
      dismissible={false}
    />
  );
}
