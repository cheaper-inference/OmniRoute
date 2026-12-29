"use client";

import { Disclosure, DisclosureContent, DisclosureTrigger } from "@omniroute/ui-kit/disclosure";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Checkbox, Select } from "@/shared/components";
import type { SearchProviderCatalogItem } from "@/shared/schemas/searchTools";
import type { ActiveTab } from "./SearchToolsTopBar";
import {
  comboSelectValue,
  combosForCapabilityRoute,
  type SearchToolsCombo,
} from "../comboRoutingOptions";

export interface ConfigState {
  provider: string;
  searchType: "web" | "news";
  fetchFormat: "markdown" | "html" | "text";
  fullPage: boolean;
  rerankModel: string;
}

interface SearchToolsConfigPaneProps {
  config: ConfigState;
  onConfigChange: (patch: Partial<ConfigState>) => void;
  providers: SearchProviderCatalogItem[];
  activeTab: ActiveTab;
  rerankModels?: { value: string; label: string }[];
  combos?: SearchToolsCombo[];
}

interface RoutingOption {
  value: string;
  label: string;
}

function buildRoutingOptions(
  providers: SearchProviderCatalogItem[],
  combos: SearchToolsCombo[] | undefined,
  activeTab: ActiveTab,
  labels: { auto: string; combo: (name: string) => string }
): RoutingOption[] {
  const fetchCombos = activeTab === "scrape" ? combosForCapabilityRoute(combos, "web-fetch") : [];
  return [
    { value: "auto", label: labels.auto },
    ...providers.map((p) => ({ value: p.id, label: p.name })),
    ...fetchCombos.map((c) => ({
      value: comboSelectValue(c.name),
      label: labels.combo(c.name),
    })),
  ];
}

export default function SearchToolsConfigPane({
  config,
  onConfigChange,
  providers,
  activeTab,
  rerankModels = [],
  combos,
}: SearchToolsConfigPaneProps) {
  const t = useTranslations("search");
  const [historyExpanded, setHistoryExpanded] = useState(false);

  const searchProviders = providers.filter((p) => p.kind === "search" && p.status !== "missing");
  const fetchProviders = providers.filter((p) => p.kind === "fetch" && p.status !== "missing");
  const relevantProviders = activeTab === "scrape" ? fetchProviders : searchProviders;
  const providerOptions = buildRoutingOptions(relevantProviders, combos, activeTab, {
    auto: t("autoProvider"),
    combo: (name) => t("comboOption", { name }),
  });

  const selectedProvider = providers.find((p) => p.id === config.provider);

  return (
    <aside
      className="w-full lg:w-[220px] shrink-0 border-t lg:border-t-0 lg:border-l border-border bg-bg-alt lg:overflow-y-auto flex flex-col"
      data-testid="search-tools-config-pane"
      aria-label={t("configurationPane")}
    >
      <div className="p-3 border-b border-border">
        <span className="ci-eyebrow" data-size="3xs" data-weight="medium">
          {t("configuration")}
        </span>
      </div>

      {/* Provider selector */}
      <div className="p-3 border-b border-border space-y-2">
        <Select
          label={t("provider")}
          value={config.provider}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            onConfigChange({ provider: e.target.value })
          }
          options={providerOptions}
          className="w-full"
        />

        {/* Provider metadata inline */}
        {selectedProvider && (
          <div className="text-3xs text-text-muted space-y-0.5">
            <div>
              {`${t("cost")}: `}
              <span className="text-text-main font-medium">
                ${selectedProvider.costPerQuery.toFixed(4)}/query
              </span>
            </div>
            {selectedProvider.freeMonthlyQuota > 0 && (
              <div>
                {`${t("freeQuota")}: `}
                <span className="text-text-main font-medium">
                  {selectedProvider.freeMonthlyQuota >= 1000
                    ? `${(selectedProvider.freeMonthlyQuota / 1000).toFixed(0)}k`
                    : selectedProvider.freeMonthlyQuota}
                  /mo
                </span>
              </div>
            )}
            <div className="flex items-center gap-1">
              {`${t("status")}: `}
              <span
                className={
                  selectedProvider.status === "configured"
                    ? "text-success font-medium"
                    : selectedProvider.status === "rate_limited"
                      ? "text-warning font-medium"
                      : "text-text-muted font-medium"
                }
              >
                {selectedProvider.status === "configured"
                  ? t("configuredStatus")
                  : selectedProvider.status === "rate_limited"
                    ? t("rateLimitedStatus")
                    : t("noCredential")}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Search tab options */}
      {activeTab === "search" && (
        <div className="p-3 border-b border-border space-y-2">
          <Select
            label={t("searchType")}
            value={config.searchType}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onConfigChange({ searchType: e.target.value as "web" | "news" })
            }
            options={[
              { value: "web", label: t("searchTypeWeb") },
              { value: "news", label: t("searchTypeNews") },
            ]}
            className="w-full"
          />
        </div>
      )}

      {/* Scrape tab options */}
      {activeTab === "scrape" && (
        <div className="p-3 border-b border-border space-y-2">
          <Select
            label={t("scrapeFormat")}
            value={config.fetchFormat}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onConfigChange({ fetchFormat: e.target.value as ConfigState["fetchFormat"] })
            }
            options={[
              { value: "markdown", label: t("formatMarkdown") },
              { value: "html", label: "HTML" },
              { value: "text", label: t("formatText") },
            ]}
            className="w-full"
          />
          <Checkbox
            className="mt-2 text-xs"
            label={t("scrapeFullPage")}
            checked={config.fullPage}
            onChange={(e) => onConfigChange({ fullPage: e.target.checked })}
          />
        </div>
      )}

      {/* Compare tab options */}
      {activeTab === "compare" && (
        <div className="p-3 border-b border-border">
          <div className="text-xs text-text-muted">{t("compareProviderHint")}</div>
        </div>
      )}

      {/* Rerank model (only for search tab) */}
      {activeTab === "search" && rerankModels.length > 0 && (
        <div className="p-3 border-b border-border space-y-1">
          <Select
            label={t("rerankModelLabel")}
            value={config.rerankModel}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onConfigChange({ rerankModel: e.target.value })
            }
            options={[{ value: "", label: t("noneOption") }, ...rerankModels]}
            className="w-full"
          />
        </div>
      )}

      {/* History section (collapsible placeholder) */}
      <div className="p-3 flex-1">
        <Disclosure open={historyExpanded} onOpenChange={setHistoryExpanded}>
          <DisclosureTrigger>
            <span className="ci-eyebrow" data-size="3xs" data-weight="medium">
              {t("history")}
            </span>
          </DisclosureTrigger>
          <DisclosureContent className="mt-2 text-xs text-text-muted">
            {t("historyHint")}
          </DisclosureContent>
        </Disclosure>
      </div>
    </aside>
  );
}
