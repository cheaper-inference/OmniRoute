"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Field } from "@omniroute/ui-kit/field";
import Button from "@/shared/components/Button";
import { FileTrigger, type FileRejection } from "@/shared/components/FileInput";
import Select from "@/shared/components/Select";
import { useApiKey } from "../../providers/hooks/useApiKey";
import { useServiceModel } from "./useServiceModel";
import { extractAudioError } from "./extractAudioError";
import { PlaygroundCard } from "./PlaygroundCard";
import { buildCurl } from "../../providers/utils/buildCurl";
import {
  PLAYGROUND_KEY_ID_HEADER,
  resolvePlaygroundKeyId,
} from "../../providers/utils/playgroundAuth";

interface Props {
  providerId: string;
}

const ENDPOINT_PATH = "/api/v1/audio/transcriptions";
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

function SttResultRenderer(data: unknown) {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  const text = typeof d.text === "string" ? d.text : null;
  if (text !== null) {
    return (
      <div className="p-3">
        <p className="text-sm text-text-main whitespace-pre-wrap">{text}</p>
      </div>
    );
  }
  return <pre className="text-xs p-3 text-text-main">{JSON.stringify(data, null, 2)}</pre>;
}

export function SttExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");
  const fileInputId = useId();
  const { apiKey, keys } = useApiKey();
  const { options, effectiveModel, setModel, message } = useServiceModel(providerId, "stt");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [running, setRunning] = useState<boolean>(false);
  const [result, setResult] = useState<{ data: unknown; latencyMs: number } | undefined>();
  const [error, setError] = useState<string | null>(null);

  if (message) return <p className="text-sm text-text-muted">{message}</p>;

  // cURL is multipart — show a representative snippet
  const curlSnippet = buildCurl({
    endpoint:
      (typeof window !== "undefined" ? window.location.origin : "http://localhost:20128") +
      ENDPOINT_PATH,
    headers: {
      Authorization: "Bearer <your-api-key>",
    },
    body: {
      model: effectiveModel,
      file: "<path/to/audio.mp3>",
    },
  });

  const handleFilesChange = (files: File[]) => {
    setFileError(null);
    setFile(files[0] ?? null);
  };

  // The kit FileTrigger filters by `accept` and `maxSize` and reports what it left out.
  const handleFilesRejected = (rejections: FileRejection[]) => {
    const tooLarge = rejections.some((rejection) => rejection.reason === "size");
    setFileError(tooLarge ? t("fileTooLarge25Mb") : t("audioFormats25Mb"));
    setFile(null);
  };

  const handleRun = async () => {
    if (!file) {
      setError(t("selectAudioFirst"));
      return;
    }
    setRunning(true);
    setError(null);
    setResult(undefined);
    const t0 = performance.now();
    try {
      const formData = new FormData();
      formData.append("model", effectiveModel);
      formData.append("file", file);

      // Authenticate via the dashboard session cookie — never send the masked
      // apiKey as a Bearer token (it is not a real credential; see #9935).
      const headers: Record<string, string> = { "x-connection-id": providerId };
      const playgroundKeyId = resolvePlaygroundKeyId(apiKey, keys);
      if (playgroundKeyId) headers[PLAYGROUND_KEY_ID_HEADER] = playgroundKeyId;
      const res = await fetch(ENDPOINT_PATH, {
        method: "POST",
        credentials: "same-origin",
        headers,
        body: formData,
      });
      const data: unknown = await res.json();
      const latencyMs = performance.now() - t0;
      const errMsg = extractAudioError(data);
      if (!res.ok || errMsg) {
        setError(errMsg ?? `HTTP ${res.status}`);
      } else {
        setResult({ data, latencyMs });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("requestFailed"));
    } finally {
      setRunning(false);
    }
  };

  return (
    <PlaygroundCard
      kindLabel={t("speechToText")}
      apiEndpoint={ENDPOINT_PATH}
      onRun={handleRun}
      curlSnippet={curlSnippet}
      running={running}
      result={result}
      error={error}
      resultRenderer={SttResultRenderer}
    >
      {/* Model */}
      <Select
        label={t("model")}
        value={effectiveModel}
        onChange={(e) => setModel(e.target.value)}
        options={options}
      />
      {/* File upload */}
      <Field
        label={t("audioFile")}
        htmlFor={fileInputId}
        hint={t("audioFormats25Mb")}
        error={fileError || undefined}
      >
        <div className="flex items-center gap-2">
          <FileTrigger
            id={fileInputId}
            accept="audio/mp3,audio/wav,audio/m4a,audio/ogg,audio/flac,audio/*"
            maxSize={MAX_FILE_SIZE_BYTES}
            onFilesChange={handleFilesChange}
            onFilesRejected={handleFilesRejected}
          >
            <Button variant="outline" size="sm" icon="upload_file">
              {file ? file.name : t("chooseFile")}
            </Button>
          </FileTrigger>
          {file && (
            <span className="text-xs text-text-muted">{Math.round(file.size / 1024)}KB</span>
          )}
        </div>
      </Field>
    </PlaygroundCard>
  );
}
