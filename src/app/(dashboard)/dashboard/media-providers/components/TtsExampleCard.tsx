"use client";

import { useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { getSpeechProvider } from "@omniroute/open-sse/config/audioRegistry.ts";
import Button from "@/shared/components/Button";
import { Slider } from "@omniroute/ui-kit/slider";
import { Field } from "@omniroute/ui-kit/field";
import Notice from "@/shared/components/Notice";
import Select from "@/shared/components/Select";
import Textarea from "@/shared/components/Textarea";
import { useApiKey } from "../../providers/hooks/useApiKey";
import { useProviderModels, type ProviderModel } from "../../providers/hooks/useProviderModels";
import { buildCurl } from "../../providers/utils/buildCurl";
import {
  PLAYGROUND_KEY_ID_HEADER,
  resolvePlaygroundKeyId,
} from "../../providers/utils/playgroundAuth";
import { extractAudioError } from "./extractAudioError";
import { PlaygroundCard } from "./PlaygroundCard";
import { TtsCustomModels } from "./TtsCustomModels";

interface Props {
  providerId: string;
}

const ENDPOINT_PATH = "/api/v1/audio/speech";

const VOICES = ["alloy", "echo", "fable", "onyx", "nova", "shimmer", "rachel", "bella", "adam"];
const GEMINI_VOICES = ["Kore", "Puck", "Charon", "Aoede", "Fenrir"];

type SpeechProvider = ReturnType<typeof getSpeechProvider>;

function resolveSpeechModel(
  speechProvider: SpeechProvider,
  models: ProviderModel[],
  selected: string
) {
  // The speech-only response already applies visibility and credential-owner
  // checks. A static fallback would reintroduce models the operator hid.
  const modelOptions = models.map((item) => ({
    value: item.qualifiedId ?? item.id,
    label: item.id,
  }));
  const effectiveModel =
    modelOptions.find((option) => option.value === selected)?.value ?? modelOptions[0]?.value ?? "";
  const modelPrefix = speechProvider ? `${speechProvider.id}/` : "";
  // With no model to offer, the cURL shows a placeholder and Run asks for a model.
  const shownModel = effectiveModel || "<tts-model>";
  const requestModel = shownModel.startsWith(modelPrefix)
    ? shownModel
    : `${modelPrefix}${shownModel}`;
  return { modelOptions, effectiveModel, requestModel };
}

function resolveSpeechVoice(
  providerId: string,
  speechProvider: SpeechProvider,
  selected: string | undefined
) {
  const defaultVoice = speechProvider?.defaultVoice;
  const providerVoices =
    providerId === "gemini" || providerId === "vertex" ? GEMINI_VOICES : VOICES;
  const voices = defaultVoice ? [defaultVoice] : providerVoices;
  const effectiveVoice =
    selected !== undefined && (selected === "" || voices.includes(selected))
      ? selected
      : (defaultVoice ?? "");
  return { voices, effectiveVoice };
}

async function requestSpeech(headers: HeadersInit, body: string) {
  const startedAt = performance.now();
  const response = await fetch(ENDPOINT_PATH, {
    method: "POST",
    credentials: "same-origin",
    headers,
    body,
  });
  return { response, elapsed: performance.now() - startedAt };
}

function downloadSpeech(blob: Blob) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `tts-${Date.now()}.mp3`;
  link.click();
}

function SpeechCatalogError({ retry }: { retry: () => void }) {
  const t = useTranslations("miniPlayground");
  const tProviders = useTranslations("providers");
  return (
    <Notice
      variant="critical"
      layout="inline"
      icon="error"
      actions={
        <Button variant="ghost" size="sm" onClick={retry}>
          {t("retry")}
        </Button>
      }
    >
      {tProviders("failedFetchModels")}
    </Notice>
  );
}

export function TtsExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");
  const textareaId = useId();
  const { apiKey, keys } = useApiKey();
  const { models, loading, error: catalogError, retry } = useProviderModels(providerId, "speech");

  const speechProvider = getSpeechProvider(providerId);
  const [model, setModel] = useState<string>("");
  const [voice, setVoice] = useState<string>();
  const [speed, setSpeed] = useState<string>("1.0");
  const [inputText, setInputText] = useState<string>(() => t("ttsSample"));
  const [running, setRunning] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioSize, setAudioSize] = useState<number | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const audioBlobRef = useRef<Blob | null>(null);

  const selection = resolveSpeechModel(speechProvider, models, model);
  const disabled = loading || catalogError !== null || !selection.effectiveModel;
  const { voices, effectiveVoice } = resolveSpeechVoice(providerId, speechProvider, voice);
  const buildBody = () => ({
    model: selection.requestModel,
    ...(effectiveVoice ? { voice: effectiveVoice } : {}),
    input: inputText,
    speed: parseFloat(speed) || 1.0,
  });

  const curlSnippet = buildCurl({
    endpoint:
      (typeof window !== "undefined" ? window.location.origin : "http://localhost:20128") +
      ENDPOINT_PATH,
    headers: {
      Authorization: "Bearer <your-api-key>",
      "Content-Type": "application/json",
    },
    body: buildBody(),
  });

  const handleRun = async () => {
    if (disabled) {
      setError(t("selectTtsModel"));
      return;
    }
    setRunning(true);
    setError(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    try {
      // Authenticate via the dashboard session cookie — never send the masked
      // apiKey as a Bearer token (it is not a real credential; see #9935).
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "x-connection-id": providerId,
      };
      const playgroundKeyId = resolvePlaygroundKeyId(apiKey, keys);
      if (playgroundKeyId) headers[PLAYGROUND_KEY_ID_HEADER] = playgroundKeyId;
      const { response: res, elapsed } = await requestSpeech(headers, JSON.stringify(buildBody()));

      if (!res.ok) {
        const data: unknown = await res.json().catch(() => null);
        setError(extractAudioError(data) ?? `HTTP ${res.status}`);
        return;
      }

      const blob = await res.blob();
      audioBlobRef.current = blob;
      setAudioUrl(URL.createObjectURL(blob));
      setAudioSize(blob.size);
      setLatencyMs(elapsed);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("requestFailed"));
    } finally {
      setRunning(false);
    }
  };

  const handleDownload = () => {
    if (audioBlobRef.current) downloadSpeech(audioBlobRef.current);
  };

  const audioResult = audioUrl
    ? { data: { audioUrl, sizeBytes: audioSize }, latencyMs: latencyMs ?? 0 }
    : undefined;

  const renderAudio = () => (
    <div className="p-3 flex flex-col gap-2">
      <audio controls src={audioUrl!} className="w-full">
        {t("browserAudioUnsupported")}
      </audio>
      <div className="flex items-center gap-2">
        {audioSize !== null && (
          <span className="text-xs text-text-muted">{Math.round(audioSize / 1024)}KB</span>
        )}
        <Button variant="ghost" size="sm" icon="download" onClick={handleDownload}>
          {t("download")} .mp3
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <TtsCustomModels key={providerId} providerId={providerId} onModelsChanged={retry} />
      <PlaygroundCard
        kindLabel={t("textToSpeech")}
        apiEndpoint={ENDPOINT_PATH}
        onRun={handleRun}
        curlSnippet={curlSnippet}
        running={running}
        disabled={disabled}
        result={audioResult}
        error={error}
        resultRenderer={renderAudio}
      >
        {catalogError !== null && <SpeechCatalogError retry={retry} />}
        {/* Model + Voice row */}
        <div className="grid grid-cols-2 gap-2">
          <Select
            label={t("model")}
            aria-label={t("model")}
            value={selection.effectiveModel}
            onChange={(e) => setModel(e.target.value)}
            options={selection.modelOptions}
          />
          <Select
            label={t("voice")}
            value={effectiveVoice}
            onChange={(e) => setVoice(e.target.value)}
            options={[
              { value: "", label: t("defaultTtsVoice") },
              ...voices.map((v) => ({ value: v, label: v })),
            ]}
          />
        </div>
        {/* Speed */}
        <Slider
          label={t("speed")}
          min={0.25}
          max={4.0}
          step={0.25}
          value={Number(speed)}
          onValueChange={(next) => setSpeed(String(next))}
          formatValue={(next) => `${next}×`}
        />
        {/* Input */}
        <Field label={t("input")} htmlFor={textareaId}>
          <Textarea
            id={textareaId}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={2}
            placeholder={t("ttsSample")}
            className="resize-none"
          />
        </Field>
      </PlaygroundCard>
    </>
  );
}
