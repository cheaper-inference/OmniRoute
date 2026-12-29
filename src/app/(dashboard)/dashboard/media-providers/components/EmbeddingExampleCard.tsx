"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";
import { useProviderModels } from "../../providers/hooks/useProviderModels";
import { useMediaExample } from "./useMediaExample";
import { PlaygroundCard } from "./PlaygroundCard";

interface Props {
  providerId: string;
}

const ENDPOINT_PATH = "/api/v1/embeddings";

export function EmbeddingExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");
  const { models } = useProviderModels(providerId);

  const firstModel = models[0]?.id ?? "";
  const [model, setModel] = useState<string>("");
  const [inputText, setInputText] = useState<string>(() => t("embeddingSample"));

  const effectiveModel = model || firstModel;

  const buildBody = () => ({ model: effectiveModel, input: inputText });

  const { running, result, error, curlSnippet, handleRun } = useMediaExample(
    ENDPOINT_PATH,
    providerId,
    buildBody
  );

  const modelOptions = models.length > 0 ? models : [{ id: "text-embedding-3-small" }];

  return (
    <PlaygroundCard
      kindLabel={t("embedding")}
      apiEndpoint={ENDPOINT_PATH}
      onRun={handleRun}
      curlSnippet={curlSnippet}
      running={running}
      result={result}
      error={error}
    >
      {/* Model select */}
      <Select
        label={t("model")}
        value={model || firstModel}
        onChange={(e) => setModel(e.target.value)}
        options={modelOptions.map((m) => ({ value: m.id, label: m.id }))}
      />
      {/* Input text */}
      <Input
        label={t("input")}
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder={t("embeddingSample")}
      />
    </PlaygroundCard>
  );
}
