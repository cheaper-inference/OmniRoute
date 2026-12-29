"use client";

import dynamic from "next/dynamic";
import type { ConfigState } from "../SearchToolsConfigPane";
import type { SearchFormData } from "../SearchForm";
import type { SearchProviderCatalogItem } from "@/shared/schemas/searchTools";
import type { SearchToolsCombo } from "../../comboRoutingOptions";

const SearchForm = dynamic(() => import("../SearchForm"), { ssr: false });
const ResultsPanel = dynamic(() => import("../ResultsPanel"), { ssr: false });
const RerankPanel = dynamic(() => import("../RerankPanel"), { ssr: false });
const SearchHistory = dynamic(() => import("../SearchHistory"), { ssr: false });

interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  score?: number;
}

interface SearchResponse {
  id: string;
  provider: string;
  query: string;
  answer?: string;
  results: SearchResult[];
  cached: boolean;
  usage: { queries_used: number; search_cost_usd: number };
  metrics: {
    response_time_ms: number;
    upstream_latency_ms: number;
    total_results_available: number | null;
  };
}

interface SearchProvider {
  id: string;
  name: string;
  status: "active" | "no_credentials";
  cost_per_query: number;
}

interface SearchTabProps {
  configState: ConfigState;
  providers: SearchProvider[];
  /** Catalog providers for metadata badges in SearchForm */
  catalogProviders?: SearchProviderCatalogItem[];
  /** Saved combos eligible for search routing */
  combos?: SearchToolsCombo[];
  /** Callback to report latency/cost to parent Studio */
  onMetrics?: (latencyMs: number | null, costUsd: number | null) => void;
}

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import { combosForCapabilityRoute } from "../../comboRoutingOptions";

export default function SearchTab({
  configState,
  providers,
  catalogProviders,
  combos,
  onMetrics,
}: SearchTabProps) {
  const t = useTranslations("search");
  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [rawJson, setRawJson] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusCode, setStatusCode] = useState(0);
  const [duration, setDuration] = useState(0);
  const [lastQuery, setLastQuery] = useState<SearchFormData | null>(null);
  const [showRerank, setShowRerank] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const handleSearch = async (formData: SearchFormData) => {
    setLoading(true);
    setError("");
    setResponse(null);
    setRawJson("");
    setStatusCode(0);
    setShowRerank(false);

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 15_000);
    const start = Date.now();

    try {
      const body: Record<string, unknown> = { ...formData };
      if (body.model) delete body.provider;
      else delete body.model;
      if (!body.provider) delete body.provider;
      // Override with configState if set
      if (configState.searchType) body.search_type = configState.searchType;

      const res = await fetch("/api/v1/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      setDuration(Date.now() - start);
      setStatusCode(res.status);

      const data = await res.json();
      setRawJson(JSON.stringify(data, null, 2));
      setLastQuery(formData);

      if (res.ok) {
        setResponse(data);
        onMetrics?.(
          data.metrics?.response_time_ms ?? duration,
          data.usage?.search_cost_usd ?? null
        );
      } else {
        setError(data.error?.message || data.error || `Error ${res.status}`);
        onMetrics?.(duration, null);
      }
    } catch (err: unknown) {
      setDuration(Date.now() - start);
      if (err instanceof Error && err.name === "AbortError") {
        setError(t("requestTimedOut", { seconds: 15 }));
      } else {
        setError(err instanceof Error ? err.message : t("networkError"));
      }
    } finally {
      setLoading(false);
      clearTimeout(timeout);
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
  };

  const handleHistoryReplay = (entry: {
    query: string;
    provider: string;
    filters: Record<string, unknown>;
  }) => {
    handleSearch({
      query: entry.query,
      provider: entry.provider || "",
      search_type: (entry.filters?.search_type as string) || "web",
      max_results: (entry.filters?.max_results as number) || 5,
    });
  };

  return (
    <div className="flex flex-col lg:flex-row h-full" data-testid="search-tab">
      {/* Left: form + history */}
      <div className="w-full lg:w-[300px] shrink-0 border-b lg:border-b-0 lg:border-r border-border lg:overflow-y-auto flex flex-col bg-bg-alt">
        <SearchForm
          onSearch={handleSearch}
          loading={loading}
          onCancel={handleCancel}
          providers={providers}
          catalogProviders={catalogProviders}
          combos={combos}
        />
        <SearchHistory onReplay={handleHistoryReplay} />
      </div>

      {/* Right: results + rerank */}
      <div className="lg:flex-1 lg:overflow-y-auto p-1">
        <ResultsPanel
          response={response}
          rawJson={rawJson}
          loading={loading}
          error={error}
          statusCode={statusCode}
          duration={duration}
          noProvidersConfigured={
            providers.filter((p) => p.status === "active").length === 0 &&
            combosForCapabilityRoute(combos, "search").length === 0
          }
        />

        {response && (
          <div className="px-4 py-2 flex gap-2">
            <Button
              variant="outline"
              fullWidth
              icon="swap_vert"
              aria-expanded={showRerank}
              onClick={() => setShowRerank(!showRerank)}
            >
              {t("rerank")}
            </Button>
          </div>
        )}

        {showRerank && response && (
          <div className="px-4 pb-3">
            <RerankPanel
              query={response.query}
              results={response.results}
              onClose={() => setShowRerank(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
