import { useMemo, useState, type SetStateAction } from "react";
import Card from "@/shared/components/Card";
import Icon from "@/shared/components/Icon";
import Button from "@/shared/components/Button";
import Checkbox from "@/shared/components/Checkbox";
import Input from "@/shared/components/Input";
import SegmentedControl from "@/shared/components/SegmentedControl";
import {
  getExactModelStepSignature,
  type ComboBuilderGlobalModelEntry,
} from "@/lib/combos/builderDraft";

type TranslationFn = {
  (key: string, values?: Record<string, unknown>): string;
  has?: (key: string) => boolean;
};

const QUICK_PRESETS = ["Opus", "Sonnet", "DeepSeek", "Kimi", "Qwen", "Gemini Pro", "Flash"];

type Props = {
  builderSelectionMode: "step" | "global";
  onSelectionModeChange: (mode: "step" | "global") => void;
  globalSearchQuery: string;
  onGlobalSearchQueryChange: (query: string) => void;
  allGlobalModels: ComboBuilderGlobalModelEntry[];
  filteredGlobalModels: ComboBuilderGlobalModelEntry[];
  selection: ReturnType<typeof useGlobalModelSearchSelection>;
  onAddOne: (step: unknown) => void;
  onAddMatches: (matches: ComboBuilderGlobalModelEntry[]) => void;
  t: TranslationFn;
};

function globalModelKey({ providerId, modelId }: ComboBuilderGlobalModelEntry): string {
  return JSON.stringify([providerId, modelId]);
}

// Keep the exact step signature with each key so a model is consumed even if
// its catalog entry temporarily disappears. Map iteration preserves click order.
type SelectedModels = Map<string, string>;

export function useGlobalModelSearchSelection(scope: string, models: unknown[]) {
  const [stored, setStored] = useState(() => ({ scope, models: new Map<string, string>() }));
  const addedSignatures = useMemo(() => new Set(models.map(getExactModelStepSignature)), [models]);
  let selectedModels = stored.scope === scope ? stored.models : new Map<string, string>();
  if ([...selectedModels.values()].some((signature) => addedSignatures.has(signature))) {
    selectedModels = new Map(
      [...selectedModels].filter(([, signature]) => !addedSignatures.has(signature))
    );
  }
  // Reconcile before rendering children. A consumed key must not reappear if
  // the user removes that step later, even when the global search is unmounted.
  if (stored.scope !== scope || stored.models !== selectedModels) {
    setStored({ scope, models: selectedModels });
  }
  const setSelectedModels = (update: SetStateAction<SelectedModels>) => {
    setStored((prev) =>
      prev.scope === scope
        ? { scope, models: typeof update === "function" ? update(prev.models) : update }
        : prev
    );
  };
  return { addedSignatures, selectedModels, setSelectedModels };
}

function getI18nOrFallback(
  t: TranslationFn,
  key: string,
  fallback: string,
  values?: Record<string, unknown>
): string {
  try {
    if (typeof t.has === "function" && t.has(key)) return t(key, values);
  } catch {}
  return fallback;
}

/**
 * The combo builder's "Step by step" / "Global model search" mode toggle plus
 * the global-search panel itself (search box, quick presets, add-all, result
 * list). Extracted from ComboFormModal (#8285) to keep the mode toggle and
 * search UI cohesive and out of the already-frozen page.tsx.
 */
export default function GlobalModelSearchPanel({
  builderSelectionMode,
  onSelectionModeChange,
  globalSearchQuery,
  onGlobalSearchQueryChange,
  allGlobalModels,
  filteredGlobalModels,
  selection,
  onAddOne,
  onAddMatches,
  t,
}: Props) {
  const { addedSignatures, selectedModels, setSelectedModels } = selection;
  const modelsByKey = useMemo(
    () => new Map(allGlobalModels.map((item) => [globalModelKey(item), item])),
    [allGlobalModels]
  );
  const isAdded = (item: ComboBuilderGlobalModelEntry) => {
    const signature = getExactModelStepSignature(item.step);
    return signature !== null && addedSignatures.has(signature);
  };
  const selected = [...selectedModels.keys()].flatMap((key) => {
    const item = modelsByKey.get(key);
    return item && !isAdded(item) ? [item] : [];
  });
  const visibleKeys = useMemo(
    () => new Set(filteredGlobalModels.map(globalModelKey)),
    [filteredGlobalModels]
  );
  const hiddenSelectionCount = selected.filter(
    (item) => !visibleKeys.has(globalModelKey(item))
  ).length;

  const toggleSelection = (item: ComboBuilderGlobalModelEntry, checked: boolean) => {
    const key = globalModelKey(item);
    const signature = getExactModelStepSignature(item.step);
    setSelectedModels((prev) => {
      const next = new Map(prev);
      if (checked && signature !== null) next.set(key, signature);
      else next.delete(key);
      return next;
    });
  };

  return (
    <>
      <SegmentedControl
        semantics="radio"
        aria-label={getI18nOrFallback(t, "builderModel", "Model")}
        size="sm"
        className="mt-2.5 mb-2 w-full [&_[role=radiogroup]]:w-full [&_[role=radio]]:flex-1"
        value={builderSelectionMode}
        onChange={(mode) => onSelectionModeChange(mode as "step" | "global")}
        options={[
          {
            value: "step",
            icon: "schema",
            label: getI18nOrFallback(t, "builderModeStep", "Step by step (Provider → Model)"),
          },
          {
            value: "global",
            icon: "search",
            label: getI18nOrFallback(t, "builderModeGlobal", "Global model search (Custom combo)"),
          },
        ]}
      />

      {builderSelectionMode === "global" && (
        <Card.Section className="mt-3 space-y-2.5">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Input
                type="text"
                icon="search"
                value={globalSearchQuery}
                onChange={(e) => onGlobalSearchQueryChange(e.target.value)}
                aria-label={getI18nOrFallback(
                  t,
                  "builderModeGlobal",
                  "Global model search (Custom combo)"
                )}
                placeholder={getI18nOrFallback(
                  t,
                  "builderGlobalSearchPlaceholder",
                  "Search models across all providers (e.g. opus, sonnet, deepseek, kimi, qwen)..."
                )}
                inputClassName="pe-8"
              />
              {globalSearchQuery && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onGlobalSearchQueryChange("")}
                  aria-label={getI18nOrFallback(t, "clearSearch", "Clear search")}
                  className="absolute end-1 top-1/2 -translate-y-1/2"
                  tone="muted"
                >
                  <Icon name="close" size={14} />
                </Button>
              )}
            </div>
            {filteredGlobalModels.length > 0 && (
              <Button
                type="button"
                onClick={() => {
                  onAddMatches(filteredGlobalModels);
                  setSelectedModels(
                    (prev) => new Map([...prev].filter(([key]) => !visibleKeys.has(key)))
                  );
                }}
                variant="secondary"
                size="sm"
                icon="playlist_add"
                className="shrink-0"
              >
                {getI18nOrFallback(t, "builderGlobalAddAll", "Add all")} (
                {filteredGlobalModels.length})
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => {
                onAddMatches(selected);
                setSelectedModels(new Map());
              }}
              disabled={selected.length === 0}
            >
              {t("builderGlobalAddSelected", { count: selected.length })}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setSelectedModels(new Map())}
              disabled={selected.length === 0}
            >
              {t("builderGlobalClearSelection")}
            </Button>
            <span role="status" className="text-xs text-text-muted">
              {hiddenSelectionCount > 0 &&
                t("builderGlobalHiddenSelections", { count: hiddenSelectionCount })}
            </span>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-1">
            <span className="ci-eyebrow me-1" data-weight="medium">
              {getI18nOrFallback(t, "builderGlobalShortcuts", "Shortcuts:")}
            </span>
            {QUICK_PRESETS.map((preset) => (
              <Button
                key={preset}
                size="sm"
                variant={
                  globalSearchQuery.toLowerCase() === preset.toLowerCase() ? "secondary" : "ghost"
                }
                aria-pressed={globalSearchQuery.toLowerCase() === preset.toLowerCase()}
                onClick={() => onGlobalSearchQueryChange(preset.toLowerCase())}
                className="rounded-full"
              >
                {preset}
              </Button>
            ))}
          </div>

          {/* Results List */}
          <div className="max-h-[220px] overflow-y-auto rounded border border-border bg-surface divide-y divide-border">
            {filteredGlobalModels.length === 0 ? (
              <div className="p-4 text-center text-xs text-text-muted">
                {getI18nOrFallback(
                  t,
                  "builderGlobalNoResults",
                  `No model found for "${globalSearchQuery}".`,
                  {
                    query: globalSearchQuery,
                  }
                )}
              </div>
            ) : (
              filteredGlobalModels.map((item) => {
                const key = globalModelKey(item);
                const added = isAdded(item);
                const addLabel = added
                  ? getI18nOrFallback(t, "builderGlobalAddAgain", "Add again")
                  : getI18nOrFallback(t, "builderGlobalAdd", "Add");
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-xs hover:bg-bg-subtle"
                  >
                    <Checkbox
                      className="min-w-0 flex-1"
                      aria-label={t("builderGlobalSelectModel", {
                        model: item.modelName,
                        provider: item.providerName,
                      })}
                      checked={!added && selectedModels.has(key)}
                      disabled={added}
                      onChange={(event) => toggleSelection(item, event.currentTarget.checked)}
                      label={
                        <span className="flex min-w-0 flex-col">
                          <span className="font-semibold text-text-main truncate">
                            {item.modelName}
                          </span>
                          <span className="text-xs text-text-muted truncate">
                            {getI18nOrFallback(t, "builderGlobalProviderLabel", "Provider:")}{" "}
                            <strong className="text-text-main">{item.providerName}</strong> (
                            {getI18nOrFallback(
                              t,
                              "builderGlobalAccountCount",
                              `${item.connectionCount} account${item.connectionCount === 1 ? "" : "s"}`,
                              { count: item.connectionCount }
                            )}
                            )
                          </span>
                        </span>
                      }
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      aria-label={`${addLabel}: ${item.modelName} (${item.providerName})`}
                      onClick={() => {
                        onAddOne(item.step);
                        toggleSelection(item, false);
                      }}
                      icon="add"
                      className="shrink-0"
                    >
                      {addLabel}
                    </Button>
                  </div>
                );
              })
            )}
          </div>
        </Card.Section>
      )}
    </>
  );
}
