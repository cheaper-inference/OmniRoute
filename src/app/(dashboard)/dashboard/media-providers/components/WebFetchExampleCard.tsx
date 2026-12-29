"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Input from "@/shared/components/Input";
import Select from "@/shared/components/Select";
import { useMediaExample } from "./useMediaExample";
import { PlaygroundCard } from "./PlaygroundCard";

interface Props {
  providerId: string;
}

/**
 * NOTE: /api/v1/web/fetch does not exist in the current codebase.
 * This card is included for forward compatibility with Phase 3 (webFetch
 * providers). The Run button will return a 404 error until the endpoint is
 * implemented.
 */
const ENDPOINT_PATH = "/api/v1/web/fetch";

const FORMAT_OPTIONS = ["markdown", "html", "links", "screenshot"] as const;
type FetchFormat = (typeof FORMAT_OPTIONS)[number];

const DEPTH_OPTIONS = [0, 1, 2, 3];

export function WebFetchExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");

  const [url, setUrl] = useState<string>("https://example.com");
  const [format, setFormat] = useState<FetchFormat>("markdown");
  const [depth, setDepth] = useState<number>(0);

  const buildBody = () => ({ url, provider: providerId, format, depth });

  const { running, result, error, curlSnippet, handleRun } = useMediaExample(
    ENDPOINT_PATH,
    providerId,
    buildBody
  );

  return (
    <PlaygroundCard
      kindLabel={t("webFetch")}
      apiEndpoint={ENDPOINT_PATH}
      onRun={handleRun}
      curlSnippet={curlSnippet}
      running={running}
      result={result}
      error={error}
    >
      {/* URL */}
      <Input
        label={t("url")}
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com/article"
      />
      {/* Format + Depth row */}
      <div className="grid grid-cols-2 gap-2">
        <Select
          label={t("format")}
          value={format}
          onChange={(e) => setFormat(e.target.value as FetchFormat)}
          options={FORMAT_OPTIONS.map((f) => ({ value: f, label: f }))}
        />
        <Select
          label={t("depth")}
          value={depth}
          onChange={(e) => setDepth(Number(e.target.value))}
          options={DEPTH_OPTIONS.map((d) => ({ value: String(d), label: String(d) }))}
        />
      </div>
    </PlaygroundCard>
  );
}
