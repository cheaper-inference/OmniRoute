"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Field } from "@omniroute/ui-kit/field";
import Select from "@/shared/components/Select";
import Textarea from "@/shared/components/Textarea";
import { useServiceModel } from "./useServiceModel";
import { useMediaExample } from "./useMediaExample";
import { PlaygroundCard } from "./PlaygroundCard";

interface Props {
  providerId: string;
}

const ENDPOINT_PATH = "/api/v1/videos/generations";

function VideoResultRenderer(data: unknown, unsupportedText: string) {
  if (!data || typeof data !== "object") {
    return <pre className="text-xs p-3 text-text-main">{JSON.stringify(data, null, 2)}</pre>;
  }
  const d = data as Record<string, unknown>;
  const items = Array.isArray(d.data) ? (d.data as Array<Record<string, unknown>>) : [];
  const videoUrl =
    items[0] && typeof items[0].url === "string"
      ? items[0].url
      : typeof d.url === "string"
        ? d.url
        : null;
  if (videoUrl) {
    return (
      <div className="p-3">
        <video controls src={videoUrl} className="max-w-full rounded-lg border border-border">
          {unsupportedText}
        </video>
      </div>
    );
  }
  return <pre className="text-xs p-3 text-text-main">{JSON.stringify(data, null, 2)}</pre>;
}

export function VideoExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");
  const textareaId = useId();
  const { options, effectiveModel, setModel, message } = useServiceModel(providerId, "video");
  const [prompt, setPrompt] = useState<string>(() => t("videoSample"));

  const buildBody = () => ({ model: effectiveModel, prompt });

  const { running, result, error, curlSnippet, handleRun } = useMediaExample(
    ENDPOINT_PATH,
    providerId,
    buildBody
  );

  if (message) return <p className="text-sm text-text-muted">{message}</p>;

  return (
    <PlaygroundCard
      kindLabel={t("video")}
      apiEndpoint={ENDPOINT_PATH}
      onRun={handleRun}
      curlSnippet={curlSnippet}
      running={running}
      result={result}
      error={error}
      resultRenderer={(data) => VideoResultRenderer(data, t("browserVideoUnsupported"))}
    >
      {/* Model */}
      <Select
        label={t("model")}
        value={effectiveModel}
        onChange={(e) => setModel(e.target.value)}
        options={options}
      />
      {/* Prompt */}
      <Field label={t("prompt")} htmlFor={textareaId}>
        <Textarea
          id={textareaId}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={2}
          placeholder={t("videoSample")}
          className="resize-none"
        />
      </Field>
    </PlaygroundCard>
  );
}
