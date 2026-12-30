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

const ENDPOINT_PATH = "/api/v1/ocr";
const SAMPLE_DOCUMENT_URL = "https://arxiv.org/pdf/2201.04234";

export function OcrExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");
  const { options, effectiveModel, setModel, message } = useServiceModel(providerId, "ocr");
  const [documentUrl, setDocumentUrl] = useState<string>(SAMPLE_DOCUMENT_URL);

  const buildBody = () => ({
    model: effectiveModel,
    document: { type: "document_url", document_url: documentUrl },
  });

  const { running, result, error, curlSnippet, handleRun } = useMediaExample(
    ENDPOINT_PATH,
    providerId,
    buildBody
  );

  if (message) return <p className="text-sm text-text-muted">{message}</p>;

  return (
    <PlaygroundCard
      kindLabel="OCR"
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
      {/* Document URL */}
      <Input
        label={t("documentUrl")}
        type="text"
        value={documentUrl}
        onChange={(e) => setDocumentUrl(e.target.value)}
        placeholder={SAMPLE_DOCUMENT_URL}
      />
    </PlaygroundCard>
  );
}
