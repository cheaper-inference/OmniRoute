"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Input from "@/shared/components/Input";
import { isCustomSpeechModel, SPEECH_ENDPOINT } from "@omniroute/open-sse/config/customSpeechModel";
import { hasUnsafeModelIdSyntax } from "@omniroute/open-sse/utils/modelIdSafety";

interface Props {
  providerId: string;
  onModelsChanged: () => void;
}

async function registerSpeechModel(providerId: string, id: string) {
  const response = await fetch("/api/provider-models", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      provider: providerId,
      modelId: id,
      apiFormat: SPEECH_ENDPOINT,
      supportedEndpoints: [SPEECH_ENDPOINT],
    }),
  });
  if (!response.ok) throw new Error("Failed to add speech model");
  const { model } = await response.json();
  return isCustomSpeechModel(model) ? model : null;
}

function useCustomSpeechModels({ providerId, onModelsChanged }: Props) {
  const t = useTranslations("providers");
  const tp = useTranslations("miniPlayground");
  const [models, setModels] = useState<{ id: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endpoint = `/api/provider-models?provider=${encodeURIComponent(providerId)}`;

  useEffect(() => {
    const abort = new AbortController();
    const load = async () => {
      try {
        const response = await fetch(endpoint, { signal: abort.signal });
        if (!response.ok) throw new Error("Failed to load custom models");
        const { models } = await response.json();
        if (!abort.signal.aborted) {
          setModels(Array.isArray(models) ? models.filter(isCustomSpeechModel) : []);
        }
      } catch {
        if (!abort.signal.aborted) setError(tp("requestFailed"));
      } finally {
        if (!abort.signal.aborted) setLoading(false);
      }
    };
    void load();
    return () => abort.abort();
  }, [endpoint, tp]);

  const addModel = async (id: string) => {
    if (!id || loading || saving) return false;
    if (hasUnsafeModelIdSyntax(id)) {
      setError(tp("invalidTtsModelId"));
      return false;
    }
    setSaving(true);
    setError(null);
    try {
      const model = await registerSpeechModel(providerId, id);
      if (!model) {
        setError(tp("ttsModelIdInUse"));
        return false;
      }
      setModels((current) => [...current.filter((item) => item.id !== model.id), model]);
      onModelsChanged();
      return true;
    } catch {
      setError(t("failedAddModelTryAgain"));
      return false;
    } finally {
      setSaving(false);
    }
  };

  const removeModel = async (id: string) => {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(
        `${endpoint}&model=${encodeURIComponent(id)}&resetOverride=true`,
        { method: "DELETE" }
      );
      if (!response.ok) throw new Error("Failed to remove speech model");
      setModels((current) => current.filter((item) => item.id !== id));
      onModelsChanged();
    } catch {
      setError(t("failedDeleteModelTryAgain"));
    } finally {
      setSaving(false);
    }
  };

  return { models, loading, saving, error, addModel, removeModel };
}

export function TtsCustomModels(props: Props) {
  const t = useTranslations("providers");
  const tc = useTranslations("common");
  const [modelId, setModelId] = useState("");
  const { models, loading, saving, error, addModel, removeModel } = useCustomSpeechModels(props);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (await addModel(modelId.trim())) setModelId("");
  };

  return (
    <Card padding="md" className="flex flex-col gap-3">
      <h3 className="ci-heading" data-size="sm">
        {t("customModels")}
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-2">
        <Input
          label={t("modelId")}
          name="modelId"
          value={modelId}
          onChange={(event) => setModelId(event.target.value)}
          className="min-w-44 flex-1"
          disabled={saving}
        />
        <Button type="submit" size="sm" icon="add" disabled={loading || saving || !modelId.trim()}>
          {tc("addModel")}
        </Button>
      </form>
      {error && (
        <p role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
      {models.length > 0 && (
        <ul className="divide-y divide-border">
          {models.map(({ id }) => (
            <li key={id} className="flex items-center justify-between gap-2 py-1">
              <span className="min-w-0 break-all font-mono text-sm">{id}</span>
              <Button
                size="sm"
                variant="ghost"
                disabled={saving}
                onClick={() => void removeModel(id)}
                aria-label={`${t("removeCustomModel")}: ${id}`}
              >
                {t("removeCustomModel")}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
