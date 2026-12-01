"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@omniroute/ui-kit/alert";
import Button from "@/shared/components/Button";
import Icon from "@/shared/components/Icon";
import { Spinner } from "@/shared/components/Loading";
import Modal from "@/shared/components/Modal";
import ModelSelectField from "@/shared/components/ModelSelectField";
import Select from "@/shared/components/Select";
import { useDisplayBaseUrl } from "@/shared/hooks/useDisplayBaseUrl";
import {
  CC_SWITCH_APPS,
  CC_SWITCH_DOWNLOAD_URL,
  buildCcSwitchImportLink,
  canShowCcSwitchUsage,
  getCcSwitchApp,
  normalizeCcSwitchBaseUrl,
  type CcSwitchAppId,
} from "@/shared/utils/ccSwitchImportLink";

/** How long the button reads "Sent" after a click, so a double click does not import twice. */
const SENT_RESET_MS = 4000;

export interface CcSwitchImportTarget {
  id: string;
  name: string;
  hasSelfUsageScope: boolean;
  /** Resolves the full key (a reveal call, or the key just created); null when unavailable. */
  loadApiKey: () => Promise<string | null>;
}

export interface CcSwitchImportModalProps {
  target: CcSwitchImportTarget | null;
  onClose: () => void;
  /** Opens the ccswitch:// link; defaults to navigating the window (tests replace it). */
  openLink?: (link: string) => void;
}

export default function CcSwitchImportModal({
  target,
  onClose,
  openLink,
}: CcSwitchImportModalProps) {
  if (!target) return null;
  return (
    <CcSwitchImportForm key={target.id} target={target} onClose={onClose} openLink={openLink} />
  );
}

type KeyState = { status: "loading" } | { status: "ready"; key: string } | { status: "error" };

function navigateTo(link: string) {
  window.location.href = link;
}

function CcSwitchImportForm({
  target,
  onClose,
  openLink = navigateTo,
}: {
  target: CcSwitchImportTarget;
  onClose: () => void;
  openLink?: (link: string) => void;
}) {
  const t = useTranslations("apiManager");
  const tc = useTranslations("common");
  const baseUrl = useDisplayBaseUrl();
  const [app, setApp] = useState<CcSwitchAppId>("claude");
  const [model, setModel] = useState("");
  const [keyState, setKeyState] = useState<KeyState>({ status: "loading" });
  const [sent, setSent] = useState(false);
  const sentTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // The key is read once, when the dialog opens: the final click must open the link at once,
  // because browsers only launch an external app straight from a user click.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      let key: string | null = null;
      try {
        key = await target.loadApiKey();
      } catch {
        key = null;
      }
      if (cancelled) return;
      setKeyState(key ? { status: "ready", key } : { status: "error" });
    })();
    return () => {
      cancelled = true;
      if (sentTimer.current) clearTimeout(sentTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read the key once per dialog
  }, []);

  const spec = getCcSwitchApp(app) ?? CC_SWITCH_APPS[0];
  const root = normalizeCcSwitchBaseUrl(baseUrl);
  const endpoint = root ? (spec.endpoint === "v1" ? `${root}/v1` : root) : "";
  const usageOverHttps = canShowCcSwitchUsage(baseUrl);
  const withUsage = usageOverHttps && target.hasSelfUsageScope;
  const modelMissing = spec.modelRequired && !model.trim();
  const canOpen = keyState.status === "ready" && !!root && !modelMissing && !sent;

  const handleOpen = () => {
    if (keyState.status !== "ready") return;
    const link = buildCcSwitchImportLink({
      app,
      baseUrl,
      apiKey: keyState.key,
      keyName: target.name,
      model,
      withUsage,
    });
    openLink(link);
    setSent(true);
    sentTimer.current = setTimeout(() => setSent(false), SENT_RESET_MS);
  };

  const usageNote = withUsage
    ? t("ccSwitchUsageIncluded")
    : usageOverHttps
      ? t("ccSwitchUsageNeedsScope")
      : t("ccSwitchUsageNeedsHttps");

  return (
    <Modal
      isOpen
      title={t("ccSwitchImportTitle")}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {tc("cancel")}
          </Button>
          <Button
            icon={sent ? "check" : "ios_share"}
            onClick={handleOpen}
            disabled={!canOpen}
            data-testid="cc-switch-open"
          >
            {sent ? t("ccSwitchSent") : t("ccSwitchOpen")}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm text-text-muted">
          {t("ccSwitchImportDescription", { name: target.name })}
        </p>

        {keyState.status === "loading" && (
          <div className="flex items-center gap-2 text-sm text-text-muted" role="status">
            <Spinner size="sm" />
            {t("ccSwitchLoadingKey")}
          </div>
        )}
        {keyState.status === "error" && (
          <Alert
            variant="warning"
            icon={<Icon name="error" />}
            title={t("ccSwitchKeyUnavailable")}
            description={t("ccSwitchKeyUnavailableHint")}
            dismissLabel={tc("close")}
          />
        )}

        <Select
          label={t("ccSwitchApp")}
          value={app}
          onChange={(event) => setApp(event.target.value as CcSwitchAppId)}
          options={CC_SWITCH_APPS.map((option) => ({ value: option.id, label: option.label }))}
          data-testid="cc-switch-app"
        />

        <div className="flex flex-col gap-1">
          <ModelSelectField
            label={t("ccSwitchModel")}
            value={model}
            onChange={setModel}
            allowEmpty={!spec.modelRequired}
            placeholder={spec.modelRequired ? undefined : t("ccSwitchModelOptional")}
          />
          <p className="text-xs text-text-muted">
            {spec.modelRequired ? t("ccSwitchModelRequiredHint") : t("ccSwitchClaudeModelHint")}
          </p>
        </div>

        {endpoint && (
          <p className="text-xs text-text-muted">
            {t("ccSwitchEndpoint")} <code className="font-mono break-all">{endpoint}</code>
          </p>
        )}
        <p className="text-xs text-text-muted">{usageNote}</p>
        <p className="text-xs text-text-muted">
          {t("ccSwitchBrowserHint")}{" "}
          <a
            href={CC_SWITCH_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline"
          >
            {t("ccSwitchDownload")}
          </a>
        </p>
      </div>
    </Modal>
  );
}
