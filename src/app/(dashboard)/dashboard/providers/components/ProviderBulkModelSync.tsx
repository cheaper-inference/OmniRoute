"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { canBulkSyncProvider, type BulkModelSyncResult } from "@/lib/providerModels/bulkModelSync";
import { Button, Checkbox, Modal } from "@/shared/components";
import { getProviderById } from "@/shared/constants/providers";

export type ProviderBulkModelSyncProps = {
  connections: readonly { provider: string; isActive?: boolean }[];
  providerNodes: readonly { id: string; name?: string | null }[];
  onSynced: () => void;
};

type ProviderOption = { id: string; name: string };

function getProviderOptions({
  connections,
  providerNodes,
}: Pick<ProviderBulkModelSyncProps, "connections" | "providerNodes">): ProviderOption[] {
  const ids = new Set(
    connections.filter(({ isActive }) => isActive !== false).map((c) => c.provider)
  );
  const names = new Map(providerNodes.map(({ id, name }) => [id, name]));
  return [...ids]
    .filter(canBulkSyncProvider)
    .map((id) => {
      const name = names.get(id) || getProviderById(id)?.name;
      return { id, name: typeof name === "string" && name ? name : id };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function requestBulkSync(providers: string[]): Promise<BulkModelSyncResult[]> {
  const response = await fetch("/api/providers/sync-models", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ providers }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = (await response.json()) as { results: BulkModelSyncResult[] };
  if (!Array.isArray(data.results)) throw new Error("Invalid sync results");
  return data.results;
}

function BulkSyncSelection({
  options,
  selected,
  disabled,
  onToggle,
}: {
  options: readonly ProviderOption[];
  selected: readonly string[];
  disabled: boolean;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const t = useTranslations("providers");
  return (
    <fieldset disabled={disabled} className="space-y-2">
      <legend className="mb-2 text-sm text-text-muted">{t("bulkSyncSelectProviders")}</legend>
      {options.map(({ id, name }) => (
        <Checkbox
          key={id}
          label={name}
          checked={selected.includes(id)}
          onChange={(event) => onToggle(id, event.currentTarget.checked)}
        />
      ))}
    </fieldset>
  );
}

function BulkSyncResults({
  results,
  options,
}: {
  results: readonly BulkModelSyncResult[];
  options: readonly ProviderOption[];
}) {
  const t = useTranslations("providers");
  const message = ({ synced, failed }: BulkModelSyncResult) => {
    if (!synced && !failed) return t("bulkSyncProviderUnavailable");
    if (!synced) return t("bulkSyncProviderFailed", { failed });
    if (failed) return t("bulkSyncProviderPartial", { synced, failed });
    return t("bulkSyncProviderSucceeded", { synced });
  };

  return (
    <ul className="space-y-2 text-sm" aria-live="polite">
      {results.map((result) => (
        <li key={result.provider} className="flex flex-wrap justify-between gap-x-3">
          <span className="font-medium">
            {options.find(({ id }) => id === result.provider)?.name ?? result.provider}
          </span>
          <span className={result.failed ? "text-warning" : "text-text-muted"}>
            {message(result)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function ProviderBulkModelSync({
  connections,
  providerNodes,
  onSynced,
}: ProviderBulkModelSyncProps) {
  const t = useTranslations("providers");
  const options = useMemo(
    () => getProviderOptions({ connections, providerNodes }),
    [connections, providerNodes]
  );
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [results, setResults] = useState<BulkModelSyncResult[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(false);

  const openDialog = () => {
    setSelected([]);
    setResults([]);
    setError(false);
    setOpen(true);
  };

  const syncSelected = async () => {
    setSyncing(true);
    setResults([]);
    setError(false);
    try {
      const results = await requestBulkSync(selected);
      setResults(results);
      if (results.some(({ synced }) => synced > 0)) onSynced();
    } catch {
      setError(true);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <>
      <Button
        size="sm"
        variant="secondary"
        icon="sync"
        onClick={openDialog}
        disabled={!options.length}
      >
        {t("bulkSyncModels")}
      </Button>
      <Modal
        isOpen={open}
        onClose={() => {
          if (!syncing) setOpen(false);
        }}
        title={t("bulkSyncModels")}
        showCloseButton={!syncing}
        bodyClassName="space-y-4"
        footer={
          <Button loading={syncing} disabled={syncing || !selected.length} onClick={syncSelected}>
            {syncing ? t("bulkSyncInProgress") : t("bulkSyncModels")}
          </Button>
        }
      >
        <BulkSyncSelection
          options={options}
          selected={selected}
          disabled={syncing}
          onToggle={(id, checked) => {
            setSelected((current) =>
              checked ? [...current, id] : current.filter((item) => item !== id)
            );
          }}
        />
        {error && (
          <p role="alert" className="text-sm text-error">
            {t("bulkSyncFailed")}
          </p>
        )}
        <BulkSyncResults results={results} options={options} />
      </Modal>
    </>
  );
}
