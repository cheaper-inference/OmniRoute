"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { EmptyState } from "@omniroute/ui-kit/empty-state";
import { Badge, Card, Button, Input, Select } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import Notice from "@/shared/components/Notice";
import { useResetTimeout } from "@/shared/hooks/useResetTimeout";
import {
  filterModelOverrideTargets,
  toModelOverrideTargets,
  type PricingCatalogProvider,
} from "@/lib/modelCapabilityOverrideTargets";

type ModelOverrideKey =
  "context_length" | "max_input_tokens" | "max_output_tokens" | "reasoning_efforts";
type ModelOverrideValue = number | string[];
type StatusTone = "success" | "error" | "info";

type ModelOverrideTarget = import("@/lib/modelCapabilityOverrideTargets").ModelOverrideTarget;

interface ModelCapabilityOverride {
  target: string;
  key: ModelOverrideKey;
  value: ModelOverrideValue;
}

interface StatusMessage {
  tone: StatusTone;
  message: string;
}

function statusVariant(tone: StatusTone) {
  if (tone === "success") return "success";
  if (tone === "error") return "critical";
  return "info";
}

function useTimedStatusMessage() {
  const [statusMessage, setStatusMessage] = useState<StatusMessage | null>(null);
  const { schedule } = useResetTimeout();

  const showStatus = useCallback(
    (tone: StatusTone, message: string) => {
      setStatusMessage({ tone, message });
      schedule(() => setStatusMessage(null), 4000);
    },
    [schedule]
  );

  return { statusMessage, showStatus };
}

function useModelCapabilityOverridesData() {
  const t = useTranslations("settings");
  const [catalog, setCatalog] = useState<Record<string, PricingCatalogProvider>>({});
  const [overrides, setOverrides] = useState<ModelCapabilityOverride[]>([]);
  const [loading, setLoading] = useState(true);
  const { statusMessage, showStatus } = useTimedStatusMessage();

  const saveOverride = useCallback(
    async (target: string, key: ModelOverrideKey, value: number | string) => {
      try {
        const response = await fetch("/api/model-capability-overrides", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ target, key, value }),
        });
        if (!response.ok) throw new Error(t("modelOverrideSaveFailed"));
        const payload = (await response.json()) as { overrides?: ModelCapabilityOverride[] };
        setOverrides(payload.overrides || []);
        showStatus("success", t("modelOverrideSaved"));
      } catch (error: any) {
        showStatus("error", error?.message || t("modelOverrideSaveFailed"));
      }
    },
    [showStatus, t]
  );

  const removeOverride = useCallback(
    async (target: string, key: ModelOverrideKey) => {
      try {
        const params = new URLSearchParams({ target, key });
        const response = await fetch(`/api/model-capability-overrides?${params.toString()}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error(t("modelOverrideRemoveFailed"));
        const payload = (await response.json()) as { overrides?: ModelCapabilityOverride[] };
        setOverrides(payload.overrides || []);
        showStatus("info", t("modelOverrideRemoved"));
      } catch (error: any) {
        showStatus("error", error?.message || t("modelOverrideRemoveFailed"));
      }
    },
    [showStatus, t]
  );

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [catalogRes, overridesRes] = await Promise.all([
          fetch("/api/pricing/models"),
          fetch("/api/model-capability-overrides"),
        ]);
        if (catalogRes.ok) {
          const catalogPayload = (await catalogRes.json()) as Record<
            string,
            PricingCatalogProvider
          >;
          if (!cancelled) setCatalog(catalogPayload);
        }
        if (overridesRes.ok) {
          const payload = (await overridesRes.json()) as { overrides?: ModelCapabilityOverride[] };
          if (!cancelled) setOverrides(payload.overrides || []);
        }
      } catch (error) {
        console.error("Failed to load model capability overrides:", error);
        if (!cancelled) showStatus("error", t("modelOverrideLoadFailed"));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [showStatus, t]);

  return { catalog, overrides, loading, statusMessage, saveOverride, removeOverride };
}

export default function ModelCapabilityOverridesTab() {
  const t = useTranslations("settings");
  const { catalog, overrides, loading, statusMessage, saveOverride, removeOverride } =
    useModelCapabilityOverridesData();
  const targets = useMemo(() => toModelOverrideTargets(catalog), [catalog]);

  if (loading) return <div className="text-sm text-text-muted animate-pulse">{t("loading")}</div>;

  return (
    <div className="space-y-3">
      <ModelCapabilityOverridesPanel
        targets={targets}
        overrides={overrides}
        onSave={(target, key, value) => void saveOverride(target, key, value)}
        onRemove={(target, key) => void removeOverride(target, key)}
      />
      {statusMessage && <StatusMessageBanner status={statusMessage} />}
    </div>
  );
}

function StatusMessageBanner({ status }: { status: StatusMessage }) {
  return <Notice variant={statusVariant(status.tone)}>{status.message}</Notice>;
}

function ModelCapabilityOverridesPanel({
  targets,
  overrides,
  onSave,
  onRemove,
}: {
  targets: ModelOverrideTarget[];
  overrides: ModelCapabilityOverride[];
  onSave: (target: string, key: ModelOverrideKey, value: number | string) => void;
  onRemove: (target: string, key: ModelOverrideKey) => void;
}) {
  const [selectedTarget, setSelectedTarget] = useState("");
  const [search, setSearch] = useState("");
  const filteredTargets = useFilteredTargets(targets, search);
  const activeTarget = selectedTarget || filteredTargets[0]?.target || "";
  const activeOverrides = overrides.filter((entry) => entry.target === activeTarget);

  return (
    <Card className="p-4">
      <ModelOverridesHeader count={overrides.length} />
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(260px,0.9fr)_minmax(360px,1.1fr)] gap-4">
        <ModelOverrideTargetList
          activeTarget={activeTarget}
          filteredTargets={filteredTargets}
          overrides={overrides}
          search={search}
          setSearch={setSearch}
          setSelectedTarget={setSelectedTarget}
        />
        <ModelOverrideEditor
          activeOverrides={activeOverrides}
          activeTarget={activeTarget}
          onRemove={onRemove}
          onSave={onSave}
        />
      </div>
    </Card>
  );
}

function useFilteredTargets(targets: ModelOverrideTarget[], search: string) {
  // Filter + relevance ranking live in the lib (pure, unit-tested); see
  // filterModelOverrideTargets for the scoring contract.
  return useMemo(() => filterModelOverrideTargets(targets, search), [search, targets]);
}

function ModelOverridesHeader({ count }: { count: number }) {
  const t = useTranslations("settings");
  return (
    <div className="flex items-start justify-between gap-3 mb-3">
      <div>
        <h3 className="ci-heading flex items-center gap-2" data-size="sm">
          <Icon name="tune" size={18} className="text-primary" />
          {t("modelOverridesTitle")}
        </h3>
        <p className="text-xs text-text-muted mt-1">{t("modelOverridesDesc")}</p>
      </div>
      <Badge size="sm">
        {count} {t("configured")}
      </Badge>
    </div>
  );
}

function ModelOverrideTargetList({
  activeTarget,
  filteredTargets,
  overrides,
  search,
  setSearch,
  setSelectedTarget,
}: {
  activeTarget: string;
  filteredTargets: ModelOverrideTarget[];
  overrides: ModelCapabilityOverride[];
  search: string;
  setSearch: (value: string) => void;
  setSelectedTarget: (value: string) => void;
}) {
  const t = useTranslations("settings");
  return (
    <div className="rounded-lg border border-border/50 overflow-hidden">
      <div className="p-2 border-b border-border/50 bg-bg-subtle/40">
        <Input
          type="search"
          icon="search"
          aria-label={t("searchModelOverrideTargets")}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t("searchModelOverrideTargets")}
        />
      </div>
      <div className="max-h-56 overflow-y-auto divide-y divide-border/40">
        {filteredTargets.map((entry) => (
          <ModelOverrideTargetButton
            key={entry.target}
            active={entry.target === activeTarget}
            count={overrides.filter((override) => override.target === entry.target).length}
            entry={entry}
            onSelect={setSelectedTarget}
          />
        ))}
      </div>
    </div>
  );
}

function ModelOverrideTargetButton({
  active,
  count,
  entry,
  onSelect,
}: {
  active: boolean;
  count: number;
  entry: ModelOverrideTarget;
  onSelect: (target: string) => void;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-pressed={active}
      onClick={() => onSelect(entry.target)}
      className={`h-auto w-full justify-between gap-2 rounded-none px-3 py-2 text-left text-xs ${
        active ? "bg-primary/10 text-primary" : "text-text-main"
      }`}
    >
      <span className="truncate font-mono">{entry.label}</span>
      {count > 0 && (
        <Badge size="sm" variant="warning" className="shrink-0">
          {count}
        </Badge>
      )}
    </Button>
  );
}

function ModelOverrideEditor({
  activeOverrides,
  activeTarget,
  onRemove,
  onSave,
}: {
  activeOverrides: ModelCapabilityOverride[];
  activeTarget: string;
  onRemove: (target: string, key: ModelOverrideKey) => void;
  onSave: (target: string, key: ModelOverrideKey, value: number | string) => void;
}) {
  const t = useTranslations("settings");
  return (
    <Card.Section className="flex flex-col gap-3">
      <div>
        <p className="ci-eyebrow mb-1" data-size="3xs" data-weight="medium">
          {t("selectedModel")}
        </p>
        <p className="text-xs font-mono break-all">{activeTarget || t("none")}</p>
      </div>
      <ModelOverrideForm activeTarget={activeTarget} onSave={onSave} />
      <ModelOverrideRows activeOverrides={activeOverrides} onRemove={onRemove} />
    </Card.Section>
  );
}

function ModelOverrideForm({
  activeTarget,
  onSave,
}: {
  activeTarget: string;
  onSave: (target: string, key: ModelOverrideKey, value: number | string) => void;
}) {
  const t = useTranslations("settings");
  const [key, setKey] = useState<ModelOverrideKey>("context_length");
  const [value, setValue] = useState("");
  const isReasoningEfforts = key === "reasoning_efforts";
  const numericValue = Number(value);
  const saveDisabled =
    !activeTarget ||
    (isReasoningEfforts
      ? value.length === 0
      : !Number.isInteger(numericValue) || numericValue <= 0);

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <Select
        aria-label={t("modelOverrideKey")}
        value={key}
        onChange={(event) => setKey(event.target.value as ModelOverrideKey)}
        className="sm:w-44"
      >
        <option value="context_length">context_length</option>
        <option value="max_input_tokens">max_input_tokens</option>
        <option value="max_output_tokens">max_output_tokens</option>
        <option value="reasoning_efforts">reasoning_efforts</option>
      </Select>
      <Input
        aria-label={t(
          isReasoningEfforts
            ? "modelOverrideReasoningEffortsPlaceholder"
            : "modelOverrideValuePlaceholder"
        )}
        type={isReasoningEfforts ? "text" : "number"}
        min={isReasoningEfforts ? undefined : "1"}
        step={isReasoningEfforts ? undefined : "1"}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={t(
          isReasoningEfforts
            ? "modelOverrideReasoningEffortsPlaceholder"
            : "modelOverrideValuePlaceholder"
        )}
        className="flex-1"
      />
      <Button
        variant="primary"
        size="sm"
        disabled={saveDisabled}
        onClick={() => {
          onSave(activeTarget, key, isReasoningEfforts ? value : numericValue);
          setValue("");
        }}
      >
        {t("addKeyValue")}
      </Button>
    </div>
  );
}

function ModelOverrideRows({
  activeOverrides,
  onRemove,
}: {
  activeOverrides: ModelCapabilityOverride[];
  onRemove: (target: string, key: ModelOverrideKey) => void;
}) {
  const t = useTranslations("settings");
  return (
    <div className="rounded-md border border-border/40 overflow-hidden">
      {activeOverrides.length === 0 ? (
        <EmptyState compact icon={<Icon name="tune" size={20} />} title={t("noModelOverrides")} />
      ) : (
        <div className="divide-y divide-border/40">
          {activeOverrides.map((override) => (
            <ModelOverrideRow
              key={`${override.target}:${override.key}`}
              override={override}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ModelOverrideRow({
  override,
  onRemove,
}: {
  override: ModelCapabilityOverride;
  onRemove: (target: string, key: ModelOverrideKey) => void;
}) {
  const t = useTranslations("settings");
  return (
    <div className="px-3 py-2 flex items-center justify-between gap-2 text-xs">
      <div className="flex items-center gap-2 min-w-0">
        <span className="font-mono px-1.5 py-0.5 rounded bg-bg-subtle">{override.key}</span>
        <span className="font-semibold tabular-nums">
          {Array.isArray(override.value) ? override.value.join(", ") : override.value}
        </span>
      </div>
      <Button
        variant="destructive-ghost"
        size="sm"
        onClick={() => onRemove(override.target, override.key)}
      >
        {t("remove")}
      </Button>
    </div>
  );
}
