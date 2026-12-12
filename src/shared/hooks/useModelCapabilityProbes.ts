"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { isModelExcludedByConnection } from "@/domain/connectionModelRules";
import {
  MODEL_PROBE_BATCH_SIZE,
  isFreshProbe,
  modelProbeKey,
  needsModelCapabilityProbe,
  shouldPauseCapabilityProbes,
  type ModelProbeCapabilities,
  type ModelProbeFilter,
  type ModelProbeResult,
  type ModelProbeTarget,
} from "@/shared/contracts/modelCapabilityProbes";

type ProbeResults = Map<string, ModelProbeResult>;
type Progress = { done: number; total: number };

async function readResults(init: RequestInit): Promise<ModelProbeResult[]> {
  const response = await fetch("/api/models/probe", init);
  if (!response.ok) throw new Error("Model capability probe request failed");
  const body: { results?: ModelProbeResult[] } = await response.json();
  return Array.isArray(body.results) ? body.results : [];
}

function postTargets(targets: ModelProbeTarget[], probeAudio: boolean, signal: AbortSignal) {
  if (targets.length === 0) return Promise.resolve([]);
  return readResults({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ targets, probeAudio }),
    signal,
  });
}

function mergeProbeResults(current: ProbeResults, stored: ModelProbeResult[]): ProbeResults {
  return new Map([...current, ...stored.map((result) => [modelProbeKey(result), result] as const)]);
}

function useStoredCapabilityProbes(enabled: boolean) {
  const [results, setResults] = useState<ProbeResults>(() => new Map());
  const [progress, setProgress] = useState<Progress | null>(null);
  const [error, setError] = useState(false);
  const [readySignal, setReadySignal] = useState<AbortSignal | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const session = useRef<AbortSignal | null>(null);
  const running = useRef<AbortSignal | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    const { signal } = controller;
    session.current = signal;
    void readResults({ signal })
      .then((stored) => {
        if (signal.aborted) return;
        setResults(new Map(stored.map((result) => [modelProbeKey(result), result])));
        setError(false);
      })
      .catch(() => {
        if (signal.aborted) return;
        setResults(new Map());
        setError(true);
      })
      .finally(() => {
        if (!signal.aborted) {
          setNow(Date.now());
          setProgress(null);
          setReadySignal(signal);
        }
      });
    return () => controller.abort();
  }, [enabled]);

  const hasEvidence = results.size > 0;
  useEffect(() => {
    if (!enabled || !hasEvidence) return;
    const clock = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(clock);
  }, [enabled, hasEvidence]);

  async function detect(targets: ModelProbeTarget[], probeAudio: boolean) {
    const signal = session.current;
    if (!signal || signal.aborted || running.current === signal) return;
    running.current = signal;
    setError(false);
    setProgress({ done: 0, total: targets.length });
    const parked = new Set<string>();
    try {
      for (let start = 0; start < targets.length; start += MODEL_PROBE_BATCH_SIZE) {
        signal.throwIfAborted();
        const batch = targets
          .slice(start, start + MODEL_PROBE_BATCH_SIZE)
          .filter(({ connectionId }) => !parked.has(connectionId));
        const stored = await postTargets(batch, probeAudio, signal);
        signal.throwIfAborted();
        stored
          .filter(({ capabilities }) => shouldPauseCapabilityProbes(capabilities))
          .forEach(({ connectionId }) => parked.add(connectionId));
        if (stored.length > 0) {
          setNow(Date.now());
          setResults((current) => mergeProbeResults(current, stored));
        }
        setProgress({
          done: Math.min(start + MODEL_PROBE_BATCH_SIZE, targets.length),
          total: targets.length,
        });
      }
    } catch {
      if (!signal.aborted) setError(true);
    } finally {
      if (running.current === signal) running.current = null;
      if (!signal.aborted) setProgress(null);
    }
  }

  const ready = enabled && readySignal !== null && !readySignal.aborted;
  return { results, detect, ready, now, progress: ready ? progress : null, error: ready && error };
}

type ProbeGroup = { models: Array<{ id: string; value: string }>; isWebOperation?: boolean };
type ProbeConnection = { provider: string; id?: string | number; providerSpecificData?: unknown };

function mapProbeTargets(groups: Record<string, ProbeGroup>, activeProviders: ProbeConnection[]) {
  const targets = new Map<string, Map<string, ModelProbeTarget>>();
  for (const [providerId, group] of Object.entries(groups)) {
    if (group.isWebOperation) continue;
    const connections = activeProviders.filter(({ provider, id }) => provider === providerId && id);
    const providerTargets = new Map<string, ModelProbeTarget>();
    for (const { id, value } of group.models) {
      const connection = connections.find(
        ({ providerSpecificData }) => !isModelExcludedByConnection(id, providerSpecificData)
      );
      if (connection)
        providerTargets.set(value, { connectionId: String(connection.id), model: value });
    }
    if (providerTargets.size) targets.set(providerId, providerTargets);
  }
  return targets;
}

function matchesMeasuredCapabilities(
  capabilities: ModelProbeCapabilities | undefined,
  filters: ReadonlySet<ModelProbeFilter>,
  now: number
): boolean {
  return [...filters].every((filter) => {
    if (filter === "rateLimited") {
      return Object.values(capabilities ?? {}).some(
        (result) => result.verdict === "rate_limited" && isFreshProbe(result, now)
      );
    }
    const evidence = capabilities?.[filter === "failed" ? "chat" : filter];
    if (!evidence || !isFreshProbe(evidence, now)) return false;
    if (filter === "failed") return ["error", "not_found"].includes(evidence.verdict);
    return evidence.verdict === "answered";
  });
}

export function useModelCapabilityProbes<G extends ProbeGroup>(
  isOpen: boolean,
  groups: Record<string, G>,
  activeProviders: ProbeConnection[]
) {
  const targets = useMemo(
    () => mapProbeTargets(groups, activeProviders),
    [groups, activeProviders]
  );
  const [filters, setFilters] = useState<Set<ModelProbeFilter>>(() => new Set());
  const enabled = isOpen && activeProviders.some(({ id }) => Boolean(id));
  const [wasEnabled, setWasEnabled] = useState(enabled);
  if (wasEnabled !== enabled) {
    setWasEnabled(enabled);
    if (!enabled) setFilters(new Set());
  }
  const { results, now, ...status } = useStoredCapabilityProbes(enabled);

  function evidenceFor(providerId: string, model: string) {
    const target = targets.get(providerId)?.get(model);
    return target && status.ready ? results.get(modelProbeKey(target))?.capabilities : undefined;
  }

  const filteredGroups =
    filters.size === 0
      ? groups
      : Object.fromEntries(
          Object.entries(groups)
            .map(([providerId, group]) => {
              const models = group.models.filter(({ value }) =>
                matchesMeasuredCapabilities(evidenceFor(providerId, value), filters, now)
              );
              return [providerId, { ...group, models }] as const;
            })
            .filter(([, group]) => group.models.length > 0)
        );

  function getPendingTargets(probeAudio: boolean) {
    return Object.entries(filteredGroups).flatMap(([providerId, group]) =>
      group.models.flatMap(({ value }) => {
        const target = targets.get(providerId)?.get(value);
        if (!target || !needsModelCapabilityProbe(evidenceFor(providerId, value), probeAudio, now))
          return [];
        return [target];
      })
    );
  }

  function onToggleFilter(filter: ModelProbeFilter) {
    setFilters((previous) => {
      const next = new Set(previous);
      if (next.has(filter)) next.delete(filter);
      else next.add(filter);
      return next;
    });
  }

  return {
    ...status,
    groups: filteredGroups,
    filters,
    evidenceFor,
    now,
    showControls: targets.size > 0 || filters.size > 0,
    hasResults: [...targets].some(([providerId, models]) =>
      [...models.keys()].some((model) => Boolean(evidenceFor(providerId, model)))
    ),
    getPendingTargets,
    onToggleFilter,
  };
}
