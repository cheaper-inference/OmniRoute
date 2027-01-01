"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Checkbox, Input, Modal } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import Notice from "@/shared/components/Notice";
import type { ProxyItem } from "../proxyRegistryTypes";

interface CloudflareRelayModalProps {
  selected?: ProxyItem;
  isOpen: boolean;
  onClose: () => void;
  onDeployed: (poolProxyId: string, relayUrl: string) => void;
}

type DeploymentResponse = {
  success?: boolean;
  verified?: boolean;
  poolProxyId?: string;
  relayUrl?: string;
  error?: { message?: string; details?: { pending?: boolean } };
};

function initialProjectName(selected?: ProxyItem) {
  if (selected) return selected.relayInfo?.deployment?.projectName ?? "";
  return process.env.NEXT_PUBLIC_CLOUDFLARE_RELAY_DEFAULT_PROJECT || "omniroute-relay";
}

function failureMessage(data: DeploymentResponse, pending: string, failed: string) {
  const message = data.error?.message;
  return data.error?.details?.pending
    ? [message, pending].filter(Boolean).join(" ")
    : message || failed;
}

function validateDeployInputs(
  fields: { accountId: string; apiToken: string; projectName: string; replaceAuth: boolean },
  selected: ProxyItem | undefined,
  t: ReturnType<typeof useTranslations>
): string | null {
  if (!fields.accountId.trim() || !fields.apiToken.trim()) {
    return t("cloudflareRelayCredsRequired");
  }
  if (selected && !fields.projectName.trim()) {
    return t("cloudflareRelayNameRequired");
  }
  const pending = selected?.relayInfo?.deployment?.pending;
  if (selected?.relayInfo?.authMissing && !pending && !fields.replaceAuth) {
    return t("cloudflareConfirmReplacement");
  }
  return null;
}

async function submitCloudflareDeployment(
  fields: { accountId: string; apiToken: string; projectName: string; replaceAuth: boolean },
  signal: AbortSignal,
  selected: ProxyItem | undefined,
  t: ReturnType<typeof useTranslations>
): Promise<{ ok: true; poolProxyId: string; relayUrl: string } | { ok: false; error: string }> {
  const res = await fetch("/api/settings/proxy/cloudflare-deploy", {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      accountId: fields.accountId.trim(),
      apiToken: fields.apiToken.trim(),
      projectName: fields.projectName.trim(),
      ...(selected ? { proxyId: selected.id, replaceAuth: fields.replaceAuth } : {}),
    }),
  });
  const data: DeploymentResponse = await res.json();
  if (!res.ok || !data.success) {
    return {
      ok: false,
      error: failureMessage(data, t("cloudflareRelayPending"), t("cloudflareRelayDeployFailed")),
    };
  }
  if (
    !data.poolProxyId ||
    !data.relayUrl ||
    (selected && (data.poolProxyId !== selected.id || data.verified !== true))
  ) {
    return { ok: false, error: t("cloudflareRelayPending") };
  }
  return { ok: true, poolProxyId: data.poolProxyId, relayUrl: data.relayUrl };
}

function SelectedRelaySection({
  selected,
  replaceAuth,
  deploying,
  onReplaceAuth,
}: {
  selected: ProxyItem;
  replaceAuth: boolean;
  deploying: boolean;
  onReplaceAuth: (v: boolean) => void;
}) {
  const t = useTranslations("settings");
  const pending = selected.relayInfo?.deployment?.pending;
  return (
    <div className="space-y-2 text-sm">
      <p>{t("cloudflareRelaySelected", { name: selected.name, host: selected.host })}</p>
      {selected.relayInfo?.authState === "undecryptable" && (
        <p className="text-warning">{t("cloudflareRestoreKey")}</p>
      )}
      {pending ? (
        <p>{t("cloudflareRelayPending")}</p>
      ) : (
        <Checkbox
          id="cloudflare-replace-auth"
          label={t("cloudflareReplaceAuth")}
          checked={replaceAuth}
          disabled={deploying}
          onChange={(event) => onReplaceAuth(event.target.checked)}
        />
      )}
    </div>
  );
}

function CloudflareRelayFields(props: {
  selected?: ProxyItem;
  accountId: string;
  apiToken: string;
  projectName: string;
  replaceAuth: boolean;
  deploying: boolean;
  error: string | null;
  onAccountId: (v: string) => void;
  onApiToken: (v: string) => void;
  onProjectName: (v: string) => void;
  onReplaceAuth: (v: boolean) => void;
}) {
  const t = useTranslations("settings");
  return (
    <div className="space-y-4">
      <div className="rounded border border-warning/30 bg-warning-bg p-3 text-xs text-text-main space-y-1">
        <p>{t("cloudflareRelayWarning")}</p>
        <p className="text-text-muted">{t("cloudflareRelayTokenHowto")}</p>
      </div>
      {props.selected && (
        <SelectedRelaySection
          selected={props.selected}
          replaceAuth={props.replaceAuth}
          deploying={props.deploying}
          onReplaceAuth={props.onReplaceAuth}
        />
      )}
      <div className="space-y-3">
        <Input
          id="cloudflare-account-id"
          type="text"
          label={t("cloudflareRelayAccountIdLabel")}
          value={props.accountId}
          onChange={(e) => props.onAccountId(e.target.value)}
          placeholder="your-cloudflare-account-id"
          hint={t("cloudflareRelayAccountIdHint")}
        />
        <Input
          id="cloudflare-api-token"
          type="password"
          label={t("cloudflareRelayApiTokenLabel")}
          value={props.apiToken}
          onChange={(e) => props.onApiToken(e.target.value)}
          placeholder="cloudflare-api-token"
          hint={t("cloudflareRelayApiTokenHint")}
          autoComplete="off"
        />
        <Input
          id="cloudflare-project-name"
          type="text"
          label={t("cloudflareRelayProjectNameLabel")}
          value={props.projectName}
          onChange={(e) => props.onProjectName(e.target.value)}
          placeholder="omniroute-relay"
        />
      </div>
      {props.error && <Notice variant="critical">{props.error}</Notice>}
      <p className="text-xs text-text-muted">{t("cloudflareRelayFreeTierNote")}</p>
    </div>
  );
}

// Mirrors VercelRelayModal — shares the same x-relay-target/x-relay-auth
// header scheme on the wire, only the deployment surface differs.
export default function CloudflareRelayModal({
  isOpen,
  onClose,
  onDeployed,
  selected,
}: CloudflareRelayModalProps) {
  const t = useTranslations("settings");
  const [accountId, setAccountId] = useState("");
  const [apiToken, setApiToken] = useState("");
  const [projectName, setProjectName] = useState(() => initialProjectName(selected));
  const [replaceAuth, setReplaceAuth] = useState(false);
  const [deploying, setDeploying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);

  const close = () => {
    request.current?.abort();
    setApiToken("");
    onClose();
  };

  const handleDeploy = async () => {
    if (request.current) return;
    const fields = { accountId, apiToken, projectName, replaceAuth };
    const validationError = validateDeployInputs(fields, selected, t);
    if (validationError) {
      setError(validationError);
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setDeploying(true);
    setError(null);
    try {
      const outcome = await submitCloudflareDeployment(fields, controller.signal, selected, t);
      if (controller.signal.aborted) return;
      if (outcome.ok === false) {
        setError(outcome.error);
        return;
      }
      setApiToken("");
      onDeployed(outcome.poolProxyId, outcome.relayUrl);
      onClose();
    } catch {
      if (!controller.signal.aborted) setError(t("cloudflareRelayPending"));
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setDeploying(false);
    }
  };

  const footer = (
    <>
      <Button variant="secondary" size="sm" onClick={close} disabled={deploying}>
        {t("cancel")}
      </Button>
      <Button variant="primary" size="sm" onClick={handleDeploy} loading={deploying}>
        {deploying ? t("cloudflareRelayDeploying") : t("cloudflareRelayDeploy")}
      </Button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      closeOnOverlay={false}
      footer={footer}
      title={
        <span className="flex items-center gap-2">
          <Icon name="cloud" />
          {t("cloudflareRelayModalTitle")}
        </span>
      }
    >
      <CloudflareRelayFields
        selected={selected}
        accountId={accountId}
        apiToken={apiToken}
        projectName={projectName}
        replaceAuth={replaceAuth}
        deploying={deploying}
        error={error}
        onAccountId={setAccountId}
        onApiToken={setApiToken}
        onProjectName={setProjectName}
        onReplaceAuth={setReplaceAuth}
      />
    </Modal>
  );
}
