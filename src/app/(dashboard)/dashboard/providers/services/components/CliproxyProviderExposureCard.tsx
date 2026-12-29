/**
 * Provider Exposure toggle for CLIProxyAPI.
 * Persists the `providerExpose` field via POST /api/services/cliproxy/provider-expose.
 * When enabled, CLIProxyAPI models appear as `cliproxyapi/...` in OmniRoute's model selection.
 */
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useServiceStatus } from "../hooks/useServiceStatus";
import ProviderExposureCard, { renderPrefix } from "./ProviderExposureCard";

const NAME = "cliproxy";

export function CliproxyProviderExposureCard() {
  const t = useTranslations("cliproxyProviderExposure");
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
          body?.error?.message ?? body?.message ?? t("updateFailed", { status: res.status });
        setMsg({ ok: false, text: errorMsg });
        return;
      }
      setMsg(null);
      mutate();
    } catch {
      setMsg({ ok: false, text: t("networkError") });
      setPending(false);
    }
  }

  return (
    <ProviderExposureCard
      title={t("title")}
      description={t.rich("description", { prefix: renderPrefix })}
      label={t.rich("label", { prefix: renderPrefix })}
      hint={t("hint")}
      msg={msg}
      checked={data?.providerExpose ?? false}
      disabled={pending || !data}
      onChange={handleToggle}
    />
  );
}
