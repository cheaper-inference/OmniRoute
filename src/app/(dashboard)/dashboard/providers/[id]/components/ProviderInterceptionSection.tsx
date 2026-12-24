"use client";

import { Card } from "@/shared/components";

/**
 * ProviderInterceptionSection — provider-level toggles for OmniRoute web
 * search/fetch tool interception (#3384 Phases 1-2 shipped the DB schema +
 * resolvers only; #7339 wires interceptFetch into the chat pipeline and adds
 * this dashboard toggle, covering both interceptSearch and interceptFetch
 * since they share one interception-rules row per provider).
 *
 * Renders a card on the provider detail page where operators opt a provider
 * into routing its provider-native web_search / web_fetch tool calls through
 * OmniRoute's own /v1/search and /v1/web/fetch endpoints instead of letting
 * the upstream provider run them natively. With no rule stored, web_fetch is off and
 * web_search shows what the request pipeline does by default, which the GET reports in
 * `defaults`: on, off, or dependent on the client's API (#20121).
 * A change writes back the stored rule set with only the toggled key changed, so an
 * unset key stays unset and per-model rules survive. The PUT replaces the whole set, so
 * the switches stay disabled while the stored rules are not known (failed load).
 */

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useNotificationStore } from "@/store/notificationStore";
import { readFetchErrorMessage } from "@/shared/utils/fetchError";
import Toggle from "@/shared/components/Toggle";

interface ProviderInterceptionSectionProps {
  providerId: string;
}

interface InterceptionToggles {
  interceptSearch: boolean;
  interceptFetch: boolean;
}

/** The provider's stored rule set as the GET returns it (unset keys absent). */
type StoredInterceptionRules = Record<string, unknown> & {
  interceptSearch?: unknown;
  interceptFetch?: unknown;
};

/** web_search interception the pipeline applies when no rule is stored. */
type SearchDefault = "on" | "off" | "client";

interface InterceptionState {
  stored: StoredInterceptionRules;
  /** Undefined when the GET reports none this card knows. */
  defaultSearch?: SearchDefault;
}

type Translate = (key: string, values?: Record<string, string>) => string;

const SEARCH_DEFAULT_HINTS: Record<SearchDefault, string> = {
  on: "interceptSearchDefaultHint",
  off: "interceptSearchDefaultOffHint",
  client: "interceptSearchDefaultClientHint",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function toSearchDefault(value: unknown): SearchDefault | undefined {
  return value === "on" || value === "off" || value === "client" ? value : undefined;
}

/** What the switches show; `null` is a rule set that could not be loaded. */
function describeState(state: InterceptionState | null): {
  toggles: InterceptionToggles;
  searchHint: string;
} {
  const { stored, defaultSearch }: InterceptionState = state ?? { stored: {} };
  const interceptFetch = stored.interceptFetch === true;
  if (typeof stored.interceptSearch === "boolean" || !defaultSearch) {
    return {
      toggles: { interceptSearch: stored.interceptSearch === true, interceptFetch },
      searchHint: "interceptSearchHint",
    };
  }
  return {
    toggles: { interceptSearch: defaultSearch === "on", interceptFetch },
    searchHint: SEARCH_DEFAULT_HINTS[defaultSearch],
  };
}

async function throwOnErrorResponse(res: Response): Promise<void> {
  if (res.ok) return;
  throw new Error(await readFetchErrorMessage(res, `HTTP ${res.status}`));
}

async function fetchInterceptionState(providerId: string): Promise<InterceptionState> {
  const res = await fetch(`/api/providers/${providerId}/interception-rules`);
  await throwOnErrorResponse(res);
  const data: unknown = await res.json();
  if (!isRecord(data)) throw new Error("Unexpected response");
  const { defaults, ...stored } = data;
  return {
    stored,
    defaultSearch: toSearchDefault(isRecord(defaults) ? defaults.interceptSearch : undefined),
  };
}

async function putInterceptionRules(
  providerId: string,
  rules: StoredInterceptionRules
): Promise<void> {
  const res = await fetch(`/api/providers/${providerId}/interception-rules`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(rules),
  });
  await throwOnErrorResponse(res);
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

// Wraps the GET so a failure comes back as a value: the load callback then only
// sets state after the await (no synchronous setState reachable from the effect).
async function fetchInterceptionStateSafe(
  providerId: string
): Promise<{ state: InterceptionState | null; error?: string }> {
  try {
    return { state: await fetchInterceptionState(providerId) };
  } catch (err) {
    return { state: null, error: errorMessage(err) };
  }
}

function useProviderInterceptionToggles(providerId: string, t: Translate) {
  // Only the stable action: the whole state changes with every notification, and as an effect
  // dependency it would load the rules again each time.
  const notifyError = useNotificationStore((s) => s.error);
  // Null until a load succeeds: after a failed one there is nothing to show or write back.
  const [state, setState] = useState<InterceptionState | null>(null);
  // Loading is derived: true until a load attempt for the CURRENT provider
  // settles — this also re-shows the skeleton when providerId changes.
  const [loadedProviderId, setLoadedProviderId] = useState<string | null>(null);
  const loading = loadedProviderId !== providerId;
  const [savingKey, setSavingKey] = useState<keyof InterceptionToggles | null>(null);

  // The async work is defined INSIDE the effect (a component-scope loader
  // called synchronously from an effect is rejected by the compiler rules);
  // every setState here runs after the await.
  useEffect(() => {
    const run = async () => {
      const outcome = await fetchInterceptionStateSafe(providerId);
      setState(outcome.state);
      if (!outcome.state) {
        notifyError(t("interceptionLoadError", { error: outcome.error }));
      }
      setLoadedProviderId(providerId);
    };
    void run();
  }, [providerId, notifyError, t]);

  const handleToggle = useCallback(
    async (key: keyof InterceptionToggles, value: boolean) => {
      if (!state) return;
      const next = { ...state.stored, [key]: value };
      setSavingKey(key);
      try {
        await putInterceptionRules(providerId, next);
        setState({ ...state, stored: next });
      } catch (err) {
        notifyError(t("interceptionSaveError", { error: errorMessage(err) }));
      } finally {
        setSavingKey(null);
      }
    },
    [providerId, state, notifyError, t]
  );

  return {
    ...describeState(state),
    loaded: state !== null,
    loading,
    savingKey,
    handleToggle,
  };
}

function InterceptionSectionSkeleton() {
  return (
    <Card padding="sm" className="p-5">
      <div className="h-5 w-56 animate-pulse rounded bg-bg-subtle" />
      <div className="mt-4 h-16 animate-pulse rounded bg-bg-subtle" />
    </Card>
  );
}

export default function ProviderInterceptionSection({
  providerId,
}: ProviderInterceptionSectionProps) {
  const t = useTranslations("providers");
  const { toggles, searchHint, loaded, loading, savingKey, handleToggle } =
    useProviderInterceptionToggles(providerId, t);

  if (loading) {
    return <InterceptionSectionSkeleton />;
  }

  // Each PUT carries the whole rule set, so a second one sent during a save would undo the first.
  const locked = !loaded || savingKey !== null;

  return (
    <Card padding="sm" className="p-5">
      <h2 className="text-base text-text-main mb-1">{t("interceptionSectionTitle")}</h2>
      <p className="text-xs text-text-muted mb-4 leading-relaxed">
        {t("interceptionSectionDefaultsHint")}
      </p>
      <div className="flex flex-col gap-4">
        <Toggle
          size="sm"
          checked={toggles.interceptSearch}
          disabled={locked}
          onChange={(value) => handleToggle("interceptSearch", value)}
          label={t("interceptSearchLabel")}
          description={t(searchHint)}
        />
        <Toggle
          size="sm"
          checked={toggles.interceptFetch}
          disabled={locked}
          onChange={(value) => handleToggle("interceptFetch", value)}
          label={t("interceptFetchLabel")}
          description={t("interceptFetchHint")}
        />
      </div>
    </Card>
  );
}
