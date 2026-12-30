"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { getOcrTransformation, parseOcrModel } from "@omniroute/open-sse/config/ocrRegistry.ts";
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

function hasDocumentData(source: string) {
  const comma = source.indexOf(",");
  return source.startsWith("data:") && comma > "data:".length && comma < source.length - 1;
}

export function OcrExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");
  const { options, effectiveModel, setModel, message } = useServiceModel(providerId, "ocr");
  const provider = parseOcrModel(effectiveModel).provider ?? providerId;
  const { documentInputs, validateDocument } = getOcrTransformation(provider);
  const dataOnly = documentInputs?.includes("url") === false;
  const imageOnly = provider === "evren";
  const example = imageOnly ? "data:image/png;base64,…" : "data:application/pdf;base64,…";
  const [input, setInput] = useState<{ provider: string; url: string }>();
  const defaultUrl = dataOnly ? "" : SAMPLE_DOCUMENT_URL;
  const documentUrl = input?.provider === provider ? input.url : defaultUrl;
  const source = documentUrl.trim();
  const documentInput = { type: "document_url", document_url: source };
  const disabled =
    !source ||
    (dataOnly && !hasDocumentData(source)) ||
    validateDocument?.(documentInput) === false;

  const buildBody = () => ({ model: effectiveModel, document: documentInput });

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
      disabled={disabled}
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
        onChange={(e) => setInput({ provider, url: e.target.value })}
        placeholder={dataOnly ? example : SAMPLE_DOCUMENT_URL}
        hint={dataOnly ? t(imageOnly ? "ocrImageDataUrlHint" : "ocrDataUrlHint") : undefined}
      />
    </PlaygroundCard>
  );
}
