"use client";

// Phase 1t.7 extraction — Issue #3501
import { useState } from "react";
import { Card, Input, Notice } from "@/shared/components";
import { isNoAuthProviderKey } from "@/shared/utils/noAuthProviders";
import { useProviderModels } from "../../hooks/useProviderModels";
import {
  buildServiceCatalog,
  filterServices,
  type ServiceConnection,
} from "../../providerServiceCatalog";
import type { ProviderMessageTranslator } from "../providerPageHelpers";
import ServiceModelGroups from "./ServiceModelGroups";

interface SearchProviderCardProps {
  providerId: string;
  connections?: ServiceConnection[];
  copied?: string | null;
  onCopy?: (value: string, key: string) => void;
  t: ProviderMessageTranslator;
}

export default function SearchProviderCard({
  providerId,
  connections = [],
  copied,
  onCopy,
  t,
}: SearchProviderCardProps) {
  const [query, setQuery] = useState("");
  const active = connections.filter((c) => c.isActive !== false && c.provider === providerId);
  const enabled = active.length > 0 || (!connections.length && isNoAuthProviderKey(providerId));
  const { models, error, loading } = useProviderModels(
    onCopy && enabled ? providerId : "",
    "services",
    active
  );
  const services = buildServiceCatalog(
    providerId,
    providerId,
    providerId,
    connections,
    error || loading ? [] : models,
    false
  );
  const rows = filterServices(services, query, "all", "all", false);
  return (
    <Card>
      <h2 className="text-lg mb-4">{t("searchProvider")}</h2>
      {onCopy && services.rows.length ? (
        <div className="flex min-w-0 flex-col gap-3">
          <Input
            type="search"
            aria-label={t("filterModels")}
            placeholder={t("filterModels")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ServiceModelGroups
            provider={providerId}
            rows={rows}
            chatCount={0}
            copied={copied}
            onCopy={onCopy}
            t={t}
          />
          {!rows.length && (
            <p className="text-sm text-text-muted">{t("noModelsMatch", { filter: query })}</p>
          )}
        </div>
      ) : (
        <p className="text-sm text-text-muted">{t("searchProviderDesc")}</p>
      )}
      {providerId === "perplexity-search" && (
        <Notice variant="info" icon="link" className="mt-3">
          {t("perplexitySearchSharedKeyInfo")}
        </Notice>
      )}
      {providerId === "google-pse-search" && (
        <Notice variant="warning" icon="tune" className="mt-3">
          {t("googlePseInfo")}
        </Notice>
      )}
      {providerId === "searxng-search" && (
        <Notice variant="success" icon="dns" className="mt-3">
          {t("searxngInfo")}
        </Notice>
      )}
    </Card>
  );
}
