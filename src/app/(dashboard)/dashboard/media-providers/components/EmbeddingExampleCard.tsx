"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";
import { useServiceModel } from "./useServiceModel";
import { useMediaExample } from "./useMediaExample";
import { PlaygroundCard } from "./PlaygroundCard";

interface Props {
  providerId: string;
}

const ENDPOINT_PATH = "/api/v1/embeddings";

export function EmbeddingExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");
  const { options, effectiveModel, setModel, message } = useServiceModel(providerId, "embedding");
  const [inputText, setInputText] = useState<string>(() => t("embeddingSample"));

  const buildBody = () => ({ model: effectiveModel, input: inputText });

  const { running, result, error, curlSnippet, handleRun } = useMediaExample(
    ENDPOINT_PATH,
    providerId,
    buildBody
  );

  if (message) return <p className="text-sm text-text-muted">{message}</p>;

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
        value={effectiveModel}
        onChange={(e) => setModel(e.target.value)}
        options={options}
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
