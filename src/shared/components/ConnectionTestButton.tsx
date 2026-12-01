"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Button from "./Button";
import Modal, { TALL_MODAL_PROPS } from "./Modal";
import Select from "./Select";
import { DiscoveryDegradedNotice } from "./DiscoveryDegradedNotice";
import { readDiscoveryDegradation } from "@/shared/discovery/degradedCause";

type Model = { id: string; name?: string };
/** Whether the proposed list comes from the built-in catalog, and why. */
type CatalogDegradation = { degraded: boolean; cause?: string };
type Props = {
  connectionId: string;
  disabled?: boolean;
  compact?: boolean;
  onSent?: () => void;
};

async function readResponse(response: Response) {
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || data.error || response.statusText);
  return data;
}

export default function ConnectionTestButton({ connectionId, disabled, compact, onSent }: Props) {
  const t = useTranslations("connectionTest");
  const inputId = useId();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [models, setModels] = useState<Model[]>([]);
  const [modelId, setModelId] = useState("");
  const [savedModelId, setSavedModelId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [creditCheck, setCreditCheck] = useState(false);
  const [degradation, setDegradation] = useState<CatalogDegradation>({ degraded: false });
  const inFlight = useRef(false);
  const endpoint = `/api/providers/${encodeURIComponent(connectionId)}/test-message`;

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    // Credit-check accounts (Higgsfield) have no chat catalog — models?chatOnly=true
    // returns 400 for higgsfield-oauth and would abort Promise.all before the probe UI loads.
    (async () => {
      try {
        const config = await readResponse(await fetch(endpoint, { signal: controller.signal }));
        if (controller.signal.aborted) return;
        const creditMode = config.creditCheck === true;
        setCreditCheck(creditMode);
        setModelId(config.modelId || "");
        setSavedModelId(config.modelId || "");
        setPrompt(config.prompt);
        if (creditMode && typeof config.modelId === "string" && config.modelId) {
          setModels([
            {
              id: config.modelId,
              name:
                typeof config.modelLabel === "string" && config.modelLabel
                  ? config.modelLabel
                  : config.modelId,
            },
          ]);
          setDegradation({ degraded: false });
          return;
        }
        const catalog = await readResponse(
          await fetch(
            `/api/providers/${encodeURIComponent(connectionId)}/models?chatOnly=true&refresh=false`,
            { signal: controller.signal }
          )
        );
        if (controller.signal.aborted) return;
        setModels((catalog.models || []).filter((model: Model) => typeof model.id === "string"));
        setDegradation(readDiscoveryDegradation(catalog));
      } catch (failure) {
        if (!controller.signal.aborted) {
          setError(failure instanceof Error ? failure.message : t("failed"));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [open, connectionId, endpoint, t]);

  async function act(send: boolean) {
    if (inFlight.current || !modelId || loading || (send && disabled)) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    setSaved(false);
    if (send) setAnswer("");
    try {
      await readResponse(
        await fetch(endpoint, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ modelId }),
        })
      );
      setSavedModelId(modelId);
      setSaved(true);
      if (send) {
        const result = await readResponse(await fetch(endpoint, { method: "POST" }));
        setPrompt(result.prompt);
        setAnswer(result.responseText);
        onSent?.();
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t("failed"));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  const available = models.some((model) => model.id === modelId);
  return (
    <>
      <Button
        size="sm"
        variant="ghost"
        icon="send"
        className={compact ? "!px-1" : "!px-2"}
        onClick={(event) => {
          event.stopPropagation();
          // Reset the per-open state in the handler, not in the loading effect
          // (react-hooks/set-state-in-effect).
          setLoading(true);
          setError("");
          setAnswer("");
          setSaved(false);
          setCreditCheck(false);
          setOpen(true);
        }}
      >
        {!compact && t("title")}
      </Button>
      {open && (
        <Modal
          {...TALL_MODAL_PROPS}
          isOpen
          onClose={() => {
            if (!busy) setOpen(false);
          }}
          title={t("title")}
          closeOnOverlay={!busy}
          showCloseButton={!busy}
        >
          <div className="space-y-4">
            <p className="text-sm text-text-muted">
              {creditCheck ? t("creditCheckDescription") : t("description")}
            </p>
            {loading ? (
              <p role="status">{t("loading")}</p>
            ) : (
              <>
                <Select
                  id={inputId}
                  label={creditCheck ? t("creditCheckModel") : t("model")}
                  value={modelId}
                  disabled={busy || creditCheck}
                  onChange={(event) => {
                    setModelId(event.target.value);
                    setSaved(false);
                    setAnswer("");
                  }}
                >
                  <option value="">{t("chooseModel")}</option>
                  {modelId && !available && (
                    <option value={modelId} disabled>
                      {modelId} — {t("unavailable")}
                    </option>
                  )}
                  {models.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name || model.id}
                    </option>
                  ))}
                </Select>
                {!models.length && <p className="text-sm text-text-muted">{t("noModels")}</p>}
                <DiscoveryDegradedNotice
                  degraded={degradation.degraded}
                  cause={degradation.cause}
                />
                <div>
                  <p className="text-sm font-medium">{t("message")}</p>
                  <p className="mt-1 whitespace-pre-wrap break-words rounded-lg bg-bg-subtle p-3 text-sm">
                    {prompt}
                  </p>
                  {!creditCheck && (
                    <a
                      href="/dashboard/settings/ai"
                      className="text-xs text-primary hover:underline"
                    >
                      {t("settingsLink")}
                    </a>
                  )}
                </div>
                {disabled && <p className="text-sm text-warning">{t("activateFirst")}</p>}
                <div className="flex flex-wrap gap-2">
                  {!creditCheck && (
                    <Button
                      variant="secondary"
                      disabled={busy || !available || modelId === savedModelId}
                      onClick={() => act(false)}
                    >
                      {t("saveModel")}
                    </Button>
                  )}
                  <Button
                    icon="send"
                    loading={busy}
                    disabled={disabled || !available}
                    onClick={() => act(true)}
                  >
                    {creditCheck ? t("creditCheckSend") : t("send")}
                  </Button>
                  {saved && !busy && (
                    <p className="self-center text-sm text-success">{t("saved")}</p>
                  )}
                </div>
              </>
            )}
            {error && <p className="text-sm text-danger">{error}</p>}
            {answer && (
              <div>
                <p className="text-sm font-medium">
                  {creditCheck ? t("creditCheckAnswer") : t("answer")}
                </p>
                <pre className="mt-1 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-bg-subtle p-3 text-sm">
                  {answer}
                </pre>
              </div>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
