"use client";

import { useState } from "react";
import { Button, Checkbox, Input, Modal } from "@/shared/components";
import { extractApiErrorMessage } from "@/shared/http/apiErrorMessage";
import { matchesModelCatalogQuery } from "@/shared/utils/modelCatalogSearch";
import type { SyncedAvailableModel } from "@/lib/db/models/synced";
import { providerText, type ProviderMessageTranslator } from "../providerCredentialText";

interface PreviewResponse {
  models: SyncedAvailableModel[];
  source?: string;
  warning?: string;
  freeFilterEmpty?: boolean;
}

interface Props {
  connectionId: string;
  provider: string;
  registeredIds: ReadonlySet<string>;
  onClose: () => void;
  onModelsChanged?: () => void | Promise<void>;
  t: ProviderMessageTranslator;
}

async function fetchModelPreview(connectionId: string, fallback: string): Promise<PreviewResponse> {
  const url = `/api/providers/${encodeURIComponent(connectionId)}/models?preview=true`;
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(30_000) });
  const data: PreviewResponse | null = await response.json().catch(() => null);
  if (!response.ok || data?.source !== "api" || !Array.isArray(data.models)) {
    throw new Error(extractApiErrorMessage(data, data?.warning || fallback));
  }
  return data;
}

async function registerModel(provider: string, model: SyncedAvailableModel, fallback: string) {
  const response = await fetch("/api/provider-models", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(30_000),
    body: JSON.stringify({
      provider,
      modelId: model.id,
      modelName: model.name.slice(0, 240),
      // A confirmed selection is an operator-owned registration, like Add.
      source: "manual",
      apiFormat: model.apiFormat,
      supportedEndpoints: model.supportedEndpoints,
      endpointCapabilitySource: model.endpointCapabilitySource,
      targetFormat: model.targetFormat,
      supportsVision: model.supportsVision,
      isFree: model.isFree,
      dimensions: model.dimensions,
      supportedInputTypes: model.supportedInputTypes,
      modelType: model.modelType,
      max_input_tokens: model.inputTokenLimit,
      max_output_tokens: model.outputTokenLimit,
    }),
  });
  if (!response.ok) {
    const error = extractApiErrorMessage(await response.json().catch(() => null), fallback);
    throw new Error(`${model.id}: ${error}`);
  }
}

function useImportPreview({ connectionId, provider, onClose, onModelsChanged, t }: Props) {
  const [models, setModels] = useState<SyncedAvailableModel[]>([]);
  const [action, setAction] = useState<"fetch" | "import" | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const fetchModels = async () => {
    setAction("fetch");
    setModels([]);
    setStatus("");
    setError("");
    try {
      const data = await fetchModelPreview(connectionId, t("failedFetchModels"));
      setModels(data.models);
      if (data.models.length === 0) {
        setStatus(t(data.freeFilterEmpty ? "noFreeModelsFound" : "noModelsFound"));
      }
      return data.models;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("failedFetchModels"));
      return [];
    } finally {
      setAction(null);
    }
  };

  const importModels = async (selection: SyncedAvailableModel[]) => {
    setAction("import");
    setError("");
    const imported = new Set<string>();
    try {
      for (const model of selection) {
        await registerModel(provider, model, t("failedImportModels"));
        imported.add(model.id);
      }
      onClose();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("failedImportModels"));
    } finally {
      if (imported.size > 0) {
        setModels((previous) => previous.filter((model) => !imported.has(model.id)));
        void (async () => onModelsChanged?.())().catch((cause: unknown) => {
          console.error(
            "Failed to refresh imported models",
            cause instanceof Error ? cause.name : "UnknownError"
          );
        });
      }
      setAction(null);
    }
  };

  return { models, action, status, error, fetchModels, importModels };
}

interface PickerProps {
  models: SyncedAvailableModel[];
  registeredIds: ReadonlySet<string>;
  selected: ReadonlySet<string>;
  disabled: boolean;
  onSelect: (ids: string[], checked: boolean) => void;
  t: ProviderMessageTranslator;
}

function ModelPicker({ models, registeredIds, selected, disabled, onSelect, t }: PickerProps) {
  const [query, setQuery] = useState("");
  const filtered = models.filter((model) =>
    matchesModelCatalogQuery(query, { modelId: model.id, modelName: model.name })
  );
  const visibleIds = filtered.map((model) => model.id).filter((id) => !registeredIds.has(id));
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selected.has(id));
  const hasImportableModels = models.some((model) => !registeredIds.has(model.id));

  return (
    <>
      <div className="flex flex-wrap items-end gap-2">
        <Input
          label={t("filterModels")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="flex-1"
        />
        <Button
          variant="secondary"
          disabled={disabled || visibleIds.length === 0}
          onClick={() => onSelect(visibleIds, !allVisibleSelected)}
        >
          {t(allVisibleSelected ? "deselectAllModels" : "selectAllModels")}
        </Button>
      </div>
      {!hasImportableModels && (
        <p className="text-sm text-text-muted">{t("allModelsAlreadyImported")}</p>
      )}
      <ul className="max-h-[40vh] space-y-2 overflow-y-auto">
        {filtered.map((model) => {
          const registered = registeredIds.has(model.id);
          return (
            <li key={model.id}>
              <Checkbox
                checked={!registered && selected.has(model.id)}
                disabled={registered || disabled}
                onChange={(event) => onSelect([model.id], event.target.checked)}
                label={
                  <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 break-all">
                    <span>{model.name}</span>
                    {model.name !== model.id && (
                      <span className="text-xs text-text-muted">{model.id}</span>
                    )}
                    {registered && (
                      <span className="text-xs text-text-muted">
                        {providerText(t, "alreadyRegisteredModel", "Already registered")}
                      </span>
                    )}
                  </span>
                }
              />
            </li>
          );
        })}
      </ul>
      {filtered.length === 0 && (
        <p className="text-sm text-text-muted">{t("noModelsMatch", { filter: query })}</p>
      )}
    </>
  );
}

function updateModelSelection(previous: ReadonlySet<string>, ids: string[], checked: boolean) {
  const next = new Set(previous);
  for (const id of ids) {
    if (checked) next.add(id);
    else next.delete(id);
  }
  return next;
}

export default function CompatibleModelImportModal(props: Props) {
  const { onClose, registeredIds, t } = props;
  const { models, action, status, error, fetchModels, importModels } = useImportPreview(props);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const title = providerText(t, "fetchModelsForImport", "Fetch models");
  const toImport = models.filter((model) => selected.has(model.id) && !registeredIds.has(model.id));
  const importing = action === "import";
  const busy = action !== null;
  const close = () => {
    if (!importing) onClose();
  };

  const updateSelection = (ids: string[], checked: boolean) => {
    setSelected((previous) => updateModelSelection(previous, ids, checked));
  };

  const loadModels = async () => {
    const result = await fetchModels();
    setSelected(new Set(result.map((model) => model.id).filter((id) => !registeredIds.has(id))));
  };

  return (
    <Modal
      isOpen
      title={title}
      onClose={close}
      showCloseButton={!importing}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={close} disabled={importing}>
            {t("cancel")}
          </Button>
          <Button
            onClick={() => importModels(toImport)}
            loading={importing}
            disabled={busy || toImport.length === 0}
          >
            {providerText(t, "importSelectedModels", "Import selected ({count})", {
              count: toImport.length,
            })}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <div>
          <Button
            variant="secondary"
            icon="download"
            onClick={loadModels}
            loading={action === "fetch"}
            disabled={busy}
          >
            {title}
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-error">
            {error}
          </p>
        )}
        {status && (
          <p role="status" className="text-sm text-text-muted">
            {status}
          </p>
        )}
        {models.length > 0 && (
          <ModelPicker
            models={models}
            registeredIds={registeredIds}
            selected={selected}
            disabled={busy}
            onSelect={updateSelection}
            t={t}
          />
        )}
      </div>
    </Modal>
  );
}
