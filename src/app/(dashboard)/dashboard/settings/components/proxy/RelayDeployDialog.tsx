"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button, Modal } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import Notice from "@/shared/components/Notice";

interface Props {
  provider: "deno" | "vercel";
  isOpen: boolean;
  onClose: () => void;
  deploying: boolean;
  onDeploy: () => Promise<void>;
  error: string | null;
  children: ReactNode;
}

export default function RelayDeployDialog({
  provider,
  isOpen,
  onClose,
  deploying,
  onDeploy,
  error,
  children,
}: Props) {
  const t = useTranslations("settings");
  const deno = provider === "deno";
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      closeOnOverlay={false}
      title={
        <span className="flex items-center gap-2">
          <Icon name={deno ? "terminal" : "cloud_upload"} />
          {deno ? t("denoRelayModalTitle") : t("vercelRelayModalTitle")}
        </span>
      }
      footer={
        <>
          <Button variant="secondary" size="sm" onClick={onClose} disabled={deploying}>
            {t("cancel")}
          </Button>
          <Button variant="primary" size="sm" onClick={onDeploy} loading={deploying}>
            {deploying
              ? deno
                ? t("denoRelayDeploying")
                : t("vercelRelayDeploying")
              : deno
                ? t("denoRelayDeploy")
                : t("vercelRelayDeploy")}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="rounded border border-warning/30 bg-warning-bg p-3 text-xs text-text-main space-y-1">
          {deno ? t("denoRelayWarning") : t("vercelRelayWarning")}
        </div>

        <div className="space-y-3">{children}</div>

        {error && <Notice variant="critical">{error}</Notice>}

        <p className="text-xs text-text-muted">
          {deno ? t("denoRelayFreeTierNote") : t("vercelRelayFreeTierNote")}
        </p>
      </div>
    </Modal>
  );
}
