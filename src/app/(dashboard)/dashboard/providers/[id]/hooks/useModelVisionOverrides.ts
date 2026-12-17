"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNotificationStore } from "@/store/notificationStore";
import { formatProviderModelsErrorResponse, providerText } from "../providerPageHelpers";

function parseVisionOverrides(body: unknown): Record<string, boolean> {
  const values: Record<string, boolean> = Object.create(null);
  if (!body || typeof body !== "object") return values;
  const data = body as Record<string, unknown>;
  // Custom model values override legacy compatibility values, matching runtime policy.
  for (const rows of [data.modelCompatOverrides, data.models]) {
    if (!Array.isArray(rows)) continue;
    for (const row of rows) {
      if (typeof row?.id === "string" && typeof row.supportsVision === "boolean") {
        values[row.id] = row.supportsVision;
      }
    }
  }
  return values;
}

async function readVisionOverrides(provider: string): Promise<Record<string, boolean> | null> {
  try {
    const response = await fetch(`/api/provider-models?provider=${encodeURIComponent(provider)}`, {
      cache: "no-store",
    });
    if (!response.ok) return null;
    return parseVisionOverrides(await response.json());
  } catch {
    return null;
  }
}

type OverrideState = {
  provider: string;
  values: Record<string, boolean>;
  unconfirmedByRead: ReadonlySet<string>;
};
type VisionChange = { modelId: string; value: boolean | null };
const listeners = new Set<(provider: string, change: VisionChange | null) => void>();

// A successful edit in a sibling panel supersedes older reads. Null means Clear All.
export function notifyVisionChange(provider: string, change: VisionChange | null) {
  for (const listener of listeners) listener(provider, change);
}

function applyVisionOverride(values: Record<string, boolean>, { modelId, value }: VisionChange) {
  if (value === null) delete values[modelId];
  else values[modelId] = value;
}

function mergeVisionRead(current: OverrideState, provider: string, read: Record<string, boolean>) {
  const values: Record<string, boolean> = Object.assign(Object.create(null), read);
  const unconfirmedByRead = new Set<string>();
  // A refresh after saving another model can still predate this model's write or reset.
  if (current.provider === provider) {
    for (const modelId of current.unconfirmedByRead) {
      const value = current.values[modelId];
      if (value === read[modelId]) continue;
      unconfirmedByRead.add(modelId);
      applyVisionOverride(values, { modelId, value: value ?? null });
    }
  }
  return { provider, values, unconfirmedByRead };
}

function useVisionValues(provider: string) {
  const [state, setState] = useState<OverrideState>({
    provider,
    values: Object.create(null),
    unconfirmedByRead: new Set(),
  });
  const pendingRead = useRef<symbol | null>(null);
  const refresh = useCallback(async () => {
    const request = Symbol();
    pendingRead.current = request;
    const values = await readVisionOverrides(provider);
    if (pendingRead.current !== request) return;
    pendingRead.current = null;
    if (values) setState((current) => mergeVisionRead(current, provider, values));
  }, [provider]);
  useEffect(() => {
    const onChange = (changedProvider: string, change: VisionChange | null) => {
      if (changedProvider !== provider) return;
      if (!change) pendingRead.current = null;
      setState((current) => {
        const sameProvider = current.provider === provider;
        const previous = sameProvider ? current.values : {};
        const unconfirmedByRead = new Set(sameProvider ? current.unconfirmedByRead : []);
        const values: Record<string, boolean> = Object.create(null);
        if (change) {
          Object.assign(values, previous);
          applyVisionOverride(values, change);
          unconfirmedByRead.add(change.modelId);
        } else {
          for (const id of Object.keys(previous)) unconfirmedByRead.add(id);
        }
        return { provider, values, unconfirmedByRead };
      });
    };
    listeners.add(onChange);
    const load = async () => {
      await refresh();
    };
    void load();
    return () => {
      pendingRead.current = null;
      listeners.delete(onChange);
    };
  }, [provider, refresh]);
  return { overrides: state.provider === provider ? state.values : {}, refresh };
}

export function useModelVisionOverrides(
  provider: string,
  t: (key: string, values?: Record<string, unknown>) => string,
  onModelsChanged?: () => void
) {
  const { overrides, refresh } = useVisionValues(provider);
  const [saving, setSaving] = useState<{ scope: { provider: string }; modelId: string } | null>(
    null
  );
  const providerScope = useMemo(() => ({ provider }), [provider]);
  const scopeRef = useRef(providerScope);
  const pendingScopeRef = useRef<{ provider: string } | null>(null);
  const notify = useNotificationStore();
  useEffect(() => {
    scopeRef.current = providerScope;
    return () => {
      scopeRef.current = { provider: "" };
    };
  }, [providerScope]);
  const save = useCallback(
    async (modelId: string, value: boolean | null): Promise<boolean> => {
      const scope = scopeRef.current;
      // One write per provider scope prevents stale overlapping refreshes from winning.
      if (pendingScopeRef.current === scope) return false;
      pendingScopeRef.current = scope;
      const isCurrent = () => scopeRef.current === scope && scope.provider === provider;
      const request = { scope, modelId };
      setSaving(request);
      try {
        const response = await fetch("/api/provider-models", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ provider, modelId, supportsVision: value }),
        });
        if (!isCurrent()) return false;
        if (!response.ok) throw new Error(await formatProviderModelsErrorResponse(response));
        notifyVisionChange(provider, { modelId, value });
        await refresh();
        if (!isCurrent()) return false;
        notify.success(
          providerText(t, "savedModelEndpointSettings", "Saved model endpoint settings")
        );
        onModelsChanged?.();
        return true;
      } catch (error) {
        if (!isCurrent()) return false;
        notify.error(
          error instanceof Error && error.message
            ? error.message
            : providerText(
                t,
                "failedSaveModelEndpointSettings",
                "Failed to save model endpoint settings"
              )
        );
        return false;
      } finally {
        if (isCurrent()) {
          pendingScopeRef.current = null;
          setSaving((current) => (current === request ? null : current));
        }
      }
    },
    [provider, notify, t, onModelsChanged, refresh]
  );
  return {
    overrides,
    savingModelId: saving?.scope === providerScope ? saving.modelId : null,
    save,
  };
}
