"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import ProxyRegistryManager from "../ProxyRegistryManager";
import VercelRelayModal from "./VercelRelayModal";
import DenoRelayModal from "./DenoRelayModal";
import CloudflareRelayModal from "./CloudflareRelayModal";
import ProxyTrafficPanel from "./ProxyTrafficPanel";
import type { ProxyItem } from "../proxyRegistryTypes";
import { useNotificationStore } from "@/store/notificationStore";

export default function ProxyPoolTab() {
  const t = useTranslations("settings");
  const notifySuccess = useNotificationStore((s) => s.success);
  const [registryRevision, setRegistryRevision] = useState(0);
  const [vercelModalOpen, setVercelModalOpen] = useState(false);
  const [denoModalOpen, setDenoModalOpen] = useState(false);
  const [cloudflareModalOpen, setCloudflareModalOpen] = useState(false);
  const [recovery, setRecovery] = useState<{ proxy: ProxyItem; refresh: () => void } | null>(null);

  const showVercelRelay = process.env.NEXT_PUBLIC_VERCEL_RELAY_ENABLED !== "false";
  const showDenoRelay = process.env.NEXT_PUBLIC_DENO_RELAY_ENABLED !== "false";
  const showCloudflareRelay = process.env.NEXT_PUBLIC_CLOUDFLARE_RELAY_ENABLED !== "false";

  const handleVercelDeployed = (_poolProxyId: string, relayUrl: string) => {
    setRegistryRevision((v) => v + 1);
    notifySuccess(relayUrl, t("vercelRelaySuccess"));
  };

  const handleDenoDeployed = (_poolProxyId: string, relayUrl: string) => {
    setRegistryRevision((v) => v + 1);
    notifySuccess(relayUrl, t("denoRelaySuccess"));
  };

  const handleCloudflareDeployed = (_poolProxyId: string, relayUrl: string) => {
    setRegistryRevision((v) => v + 1);
    notifySuccess(relayUrl, t("cloudflareRelaySuccess"));
  };
  const handleRedeployRelay = (proxy: ProxyItem, refresh: () => void) => {
    if (proxy.type === "vercel") setVercelModalOpen(true);
    else if (proxy.type === "deno") setDenoModalOpen(true);
    else if (proxy.type === "cloudflare" && showCloudflareRelay) {
      setRecovery({ proxy, refresh });
      setCloudflareModalOpen(true);
    }
  };

  return (
    <div className="space-y-4">
      <ProxyTrafficPanel />
      <ProxyRegistryManager
        registryRevision={registryRevision}
        onRedeployRelay={handleRedeployRelay}
        showVercelRelay={showVercelRelay}
        showDenoRelay={showDenoRelay}
        showCloudflareRelay={showCloudflareRelay}
        onOpenVercelRelay={() => setVercelModalOpen(true)}
        onOpenDenoRelay={() => setDenoModalOpen(true)}
        onOpenCloudflareRelay={() => setCloudflareModalOpen(true)}
      />
      <VercelRelayModal
        isOpen={vercelModalOpen}
        onClose={() => setVercelModalOpen(false)}
        onDeployed={handleVercelDeployed}
      />
      <DenoRelayModal
        isOpen={denoModalOpen}
        onClose={() => setDenoModalOpen(false)}
        onDeployed={handleDenoDeployed}
      />
      {cloudflareModalOpen && (
        <CloudflareRelayModal
          isOpen
          selected={recovery?.proxy}
          onClose={() => {
            setCloudflareModalOpen(false);
            setRecovery(null);
          }}
          onDeployed={
            recovery
              ? (_id, url) => {
                  setRegistryRevision((v) => v + 1);
                  notifySuccess(url, t("cloudflareRelayVerified"));
                  recovery.refresh();
                }
              : handleCloudflareDeployed
          }
        />
      )}
    </div>
  );
}
