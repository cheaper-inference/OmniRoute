"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Slider } from "@omniroute/ui-kit/slider";
import Input from "@/shared/components/Input";
import { useMediaExample } from "./useMediaExample";
import { PlaygroundCard } from "./PlaygroundCard";

interface Props {
  providerId: string;
}

const ENDPOINT_PATH = "/api/v1/search";

function SearchResultRenderer(data: unknown, fallbackTitle: (number: number) => string) {
  if (!data || typeof data !== "object") {
    return <pre className="text-xs p-3 text-text-main">{JSON.stringify(data, null, 2)}</pre>;
  }
  const d = data as Record<string, unknown>;
  const results = Array.isArray(d.results) ? d.results : Array.isArray(d.data) ? d.data : null;
  if (!results) {
    return <pre className="text-xs p-3 text-text-main">{JSON.stringify(data, null, 2)}</pre>;
  }
  return (
    <div className="flex flex-col divide-y divide-border">
      {(results as Array<Record<string, unknown>>).map((item, i) => {
        const title = typeof item.title === "string" ? item.title : fallbackTitle(i + 1);
        const url = typeof item.url === "string" ? item.url : null;
        const snippet =
          typeof item.snippet === "string"
            ? item.snippet
            : typeof item.description === "string"
              ? item.description
              : null;
        return (
          <div key={i} className="p-3">
            <p className="text-xs font-medium text-text-main">{title}</p>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xs text-primary hover:underline truncate block"
              >
                {url}
              </a>
            )}
            {snippet && <p className="text-xs text-text-muted mt-0.5">{snippet}</p>}
          </div>
        );
      })}
    </div>
  );
}

export function WebSearchExampleCard({ providerId }: Props) {
  const t = useTranslations("miniPlayground");

  const [query, setQuery] = useState<string>(() => t("webSearchSample"));
  const [numResults, setNumResults] = useState<number>(5);

  // #13245 — The /api/v1/search route selects providers from body.provider,
  // not the x-connection-id header.  Send both: the body field drives the
  // backend; the header is kept for call-log attribution.
  const buildBody = () => ({ query, max_results: numResults, provider: providerId });

  const { running, result, error, curlSnippet, handleRun } = useMediaExample(
    ENDPOINT_PATH,
    providerId,
    buildBody
  );

  return (
    <PlaygroundCard
      kindLabel={t("webSearch")}
      apiEndpoint={ENDPOINT_PATH}
      onRun={handleRun}
      curlSnippet={curlSnippet}
      running={running}
      result={result}
      error={error}
      resultRenderer={(data) =>
        SearchResultRenderer(data, (number) => t("searchResultFallback", { number }))
      }
    >
      {/* Query */}
      <Input
        label={t("query")}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("webSearchSample")}
      />
      {/* Max results */}
      <Slider
        label={t("numResults")}
        min={1}
        max={20}
        step={1}
        value={numResults}
        onValueChange={setNumResults}
      />
    </PlaygroundCard>
  );
}
