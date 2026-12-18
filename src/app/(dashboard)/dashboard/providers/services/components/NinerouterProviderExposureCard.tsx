/**
 * G-09 — Provider Exposure toggle for 9Router.
 * Persists the `providerExpose` field via POST /api/services/9router/provider-expose.
 * When enabled, 9Router models appear as `9router/...` in OmniRoute's model selection.
 */
"use client";

import { InlineCode } from "@omniroute/ui-kit/inline-code";
import Icon from "@/shared/components/Icon";

import type { ReactNode } from "react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Card, Toggle, IconChip } from "@/shared/components";
import { useServiceStatus } from "../hooks/useServiceStatus";

const NAME = "9router";

function renderPrefix(chunks: ReactNode) {
  return <InlineCode>{chunks}</InlineCode>;
}

function renderSmallPrefix(chunks: ReactNode) {
  return <InlineCode>{chunks}</InlineCode>;
}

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
    <Card padding="md">
      <div className="flex items-center gap-3 mb-3">
        <IconChip size="sm">
          <Icon name="hub" />
        </IconChip>
        <div>
          <h3 className="ci-heading" data-size="sm">
            {t("providerExposure")}
          </h3>
          <p className="text-xs text-text-muted">
            {t.rich("providerExposureDescription", {
              prefix: renderPrefix,
            })}
          </p>
        </div>
      </div>

      {msg && (
        <div
          className={`flex items-center gap-1.5 mb-3 px-2 py-1.5 rounded text-xs ${
            msg.ok ? "bg-success/10 text-success" : "bg-error/10 text-error"
          }`}
        >
          <Icon name={msg.ok ? "check_circle" : "error"} size={12} />
          {msg.text}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm">
            {t.rich("providerExposureLabel", {
              prefix: renderSmallPrefix,
            })}
          </p>
          <p className="text-xs text-text-muted mt-0.5">{t("providerExposureHint")}</p>
        </div>
        <Toggle
          ariaLabel={t("providerExposure")}
          checked={data?.providerExpose ?? false}
          onChange={handleToggle}
          disabled={pending || !data}
        />
      </div>
    </Card>
  );
}
