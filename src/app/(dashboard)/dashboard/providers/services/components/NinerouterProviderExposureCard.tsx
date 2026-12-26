/**
 * G-09 — Provider Exposure toggle for 9Router.
 * Persists the `providerExpose` field via POST /api/services/9router/provider-expose.
 * When enabled, 9Router models appear as `9router/...` in OmniRoute's model selection.
 */
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useServiceStatus } from "../hooks/useServiceStatus";
import ProviderExposureCard, { renderPrefix } from "./ProviderExposureCard";

const NAME = "9router";

export function NinerouterProviderExposureCard() {
  const t = useTranslations("embeddedServices");
  const { data, mutate } = useServiceStatus(NAME);
  const [pending, setPending] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleToggle(enabled: boolean) {
    setPending(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/services/${NAME}/provider-expose`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const errorMsg =
          body?.error?.message ??
          body?.message ??
          t("providerExposureUpdateFailed", { status: res.status });
        setMsg({ ok: false, text: errorMsg });
        return;
      }
      setMsg(null);
      mutate();
    } catch {
      setMsg({ ok: false, text: t("providerExposureNetworkFailed") });
    } finally {
      setPending(false);
    }
  }

  return (
    <ProviderExposureCard
      title={t("providerExposure")}
      description={t.rich("providerExposureDescription", { prefix: renderPrefix })}
      label={t.rich("providerExposureLabel", { prefix: renderPrefix })}
      hint={t("providerExposureHint")}
      msg={msg}
      checked={data?.providerExpose ?? false}
      disabled={pending || !data}
      onChange={handleToggle}
    />
  );
}
