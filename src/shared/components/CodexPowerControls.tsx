"use client";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { parseApiKeyCodexServiceMode } from "@/shared/constants/codexServiceMode";
import {
  readProfile,
  composeProfile,
  dispatchPower,
  selectPower,
  creditFactor,
  type Preview,
  type codexUsage,
} from "@/shared/reasoning/codexPower";
import type { StreamMetrics } from "@/shared/schemas/playground";
import Select from "./Select";
import Toggle from "./Toggle";
import Button from "./Button";

export async function readPower(
  model: string,
  signal?: AbortSignal,
  connectionId?: string
): Promise<Preview | null> {
  const response = await fetch("/api/playground/codex-power?model=" + encodeURIComponent(model), {
    cache: "no-store",
    headers: connectionId ? { "X-OmniRoute-Connection": connectionId } : undefined,
    signal,
  });
  if (!response.ok) return null;
  const data: Preview = await response.json();
  return data.model === readProfile(model)?.model &&
    data.revision &&
    Array.isArray(data.efforts) &&
    Array.isArray(data.speeds)
    ? data
    : null;
}
interface Props {
  value: string;
  connectionId?: string;
  accountId?: string;
  keyMode?: unknown;
  reserve?: number;
  pinned: boolean;
  onPin: (value: boolean) => void;
  onChange: (value: string) => void;
  onPreview?: (value: Preview | null) => void;
  effort?: string;
  speed?: string;
  onSettings?: (effort: string, speed: string) => void;
}
function unsupportedSelection(caps: ReturnType<typeof selectPower>, effort: string, speed: string) {
  return (!!effort && !caps.efforts.includes(effort)) || (!!speed && !caps.speeds.includes(speed));
}
function selection(
  choice: NonNullable<ReturnType<typeof readProfile>>,
  caps: ReturnType<typeof selectPower>,
  data: Preview | null,
  effort: string | undefined,
  speed: string | undefined,
  keyMode: unknown
) {
  const fixed = (!data?.literal && choice.effort) || effort || "";
  const selected = choice.speed || speed || "";
  const locked = parseApiKeyCodexServiceMode(keyMode);
  const enforced = locked !== "inherit";
  const currentTier = enforced ? locked : selected || data?.policyTier;
  const level = fixed || data?.policyEffort || data?.defaultEffort;
  const invalid = unsupportedSelection(caps, fixed, selected);
  return { fixed, selected, locked, enforced, currentTier, level, invalid };
}
function usePreview(
  value: string,
  onPreview: Props["onPreview"],
  connectionId?: string,
  accountId?: string
) {
  const scope = JSON.stringify([value, connectionId, accountId]);
  const [resolved, setResolved] = useState<{ scope: string; preview: Preview | null } | null>(null);
  const preview = resolved?.scope === scope ? resolved.preview : null;
  const [at, setAt] = useState(Date.now);
  const [cycle, setCycle] = useState(0);
  const choice = readProfile(value);
  const model = choice?.model;
  useEffect(() => {
    if (!model) return;
    let pending: AbortController | undefined;
    const refresh = () => {
      pending?.abort();
      const controller = new AbortController();
      pending = controller;
      setAt(Date.now());
      readPower(value, controller.signal, connectionId)
        .catch(() => null)
        .then((result) => {
          if (controller.signal.aborted) return;
          setResolved({ scope, preview: result });
          onPreview?.(result);
        });
    };
    refresh();
    const timer = window.setInterval(() => setAt(Date.now()), 60_000);
    window.addEventListener("focus", refresh);
    return () => {
      pending?.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [model, value, scope, connectionId, cycle, onPreview]);
  return { choice, model, preview, at, setCycle };
}
export function CodexPowerControls({
  value,
  effort,
  speed,
  pinned,
  reserve,
  keyMode,
  onChange,
  onPin,
  onSettings,
  onPreview,
  connectionId,
  accountId,
}: Props) {
  const { choice, model, preview, at, setCycle } = usePreview(
    value,
    onPreview,
    connectionId,
    accountId
  );
  if (!choice || !model) return null;
  const data = preview?.model === model ? preview : null;
  const caps = data ?? selectPower(model, []);
  const { fixed, selected, locked, enforced, currentTier, level, invalid } = selection(
    choice,
    caps,
    data,
    effort,
    speed,
    keyMode
  );
  const change = (e: string, s: string) => {
    dispatchPower(caps, e, s);
    if (onSettings) {
      if (!data?.literal && (choice.effort || choice.speed)) onChange(model);
      onSettings(e, s);
    } else onChange(composeProfile(model, e, s));
  };
  const context = {
    caps,
    data,
    fixed,
    selected,
    currentTier,
    level,
    enforced,
    locked,
    change,
    reserve,
    at,
    profile: !onSettings,
    refresh: () => setCycle((c) => c + 1),
  };
  return (
    <PowerPanel context={context} pinned={pinned} onPin={onPin} value={value} invalid={!!invalid} />
  );
}
function PowerPanel({
  context,
  pinned,
  onPin,
  value,
  invalid,
}: Pick<Props, "pinned" | "onPin" | "value"> & { context: Context; invalid: boolean }) {
  const t = useTranslations("codexPower");
  const { caps, fixed, selected, change } = context;
  return (
    <section
      aria-label={t("power")}
      className="flex min-w-0 flex-col gap-2 rounded-md border border-border p-2 text-xs"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium">{t("power")}</span>
        <Toggle
          checked={pinned}
          size="sm"
          ariaLabel={t("pin")}
          onChange={() => onPin(!pinned)}
          label={t("pin")}
        />
      </div>
      <bdi className="break-all">{value}</bdi>
      <Select
        label={t("effort")}
        nativeSize="xs"
        value={fixed}
        onChange={(e) => change(e.target.value, selected)}
      >
        <option value="">{t("inherit")}</option>
        {caps.efforts.map((e) => (
          <option key={e} value={e}>
            {e}
          </option>
        ))}
        {fixed && !caps.efforts.includes(fixed) && (
          <option disabled value={fixed}>
            {t("stale")}
          </option>
        )}
      </Select>
      <Effective {...context} />
      <Advanced {...context} />
      {!caps.live && <p role="status">{t("unavailable")}</p>}
      {invalid && (
        <>
          <p role="alert">{t("stale")}</p>
          <Button variant="outline" size="sm" onClick={() => change("", "")}>
            {t("reset")}
          </Button>
        </>
      )}
    </section>
  );
}

interface Context {
  caps: ReturnType<typeof selectPower>;
  data: Preview | null;
  fixed: string;
  selected: string;
  currentTier: string | null | undefined;
  level: string | null | undefined;
  enforced: boolean;
  locked: string;
  change: (effort: string, tier: string) => void;
  reserve?: number;
  at: number;
  profile: boolean;
  refresh: () => void;
}
function usePowerLabels() {
  const t = useTranslations("codexPower");
  const unknown = t("unknown");
  const label = (v: string | null | undefined) =>
    v === "default"
      ? t("standard")
      : v === "priority"
        ? t("fast")
        : v === "ultrafast"
          ? t("ultrafast")
          : v || unknown;
  return { t, unknown, label };
}
function Effective({ level, currentTier, selected, enforced, data }: Context) {
  const { t, unknown, label } = usePowerLabels();
  return (
    <div aria-live="polite">
      {t("effective", {
        effort: level ?? unknown,
        speed: label(currentTier),
        source: enforced
          ? t("key")
          : selected
            ? t("request")
            : data?.policyTier
              ? t("connection")
              : t("inherit"),
      })}
    </div>
  );
}
function previewFactor(model: string, data: Preview | null, at: number) {
  return creditFactor(model.split("/")[1], "priority", data?.plan ?? null, at);
}
function showCount(value: number | null, unknown: string) {
  return value ?? unknown;
}
function Advanced({
  caps,
  selected,
  fixed,
  profile,
  locked,
  enforced,
  change,
  refresh,
  data,
  reserve,
  at,
}: Context) {
  const { t, unknown, label } = usePowerLabels();
  const multiplier = previewFactor(caps.model, data, at);
  return (
    <details>
      <summary className="cursor-pointer">{t("advanced")}</summary>
      <div className="flex flex-col gap-2 pt-2">
        <p>{t("cost", { factor: multiplier ? multiplier + "×" : unknown })}</p>
        <Select
          label={t("speed")}
          nativeSize="xs"
          disabled={enforced}
          value={enforced ? locked : selected}
          onChange={(e) => change(fixed, e.target.value)}
        >
          <option value="">{t("inherit")}</option>
          {["default", "priority", "ultrafast", ...(locked === "flex" ? ["flex"] : [])].map(
            (tier) => (
              <option
                key={tier}
                value={tier}
                disabled={!caps.speeds.includes(tier) || (tier === "ultrafast" && profile)}
              >
                {label(tier)}
              </option>
            )
          )}
        </Select>
        <p>
          {t("context", {
            configured: showCount(caps.configured, unknown),
            ceiling: showCount(caps.ceiling, unknown),
            effective: caps.effective ?? unknown,
            reserve: String(reserve || unknown),
          })}
        </p>
        <p>
          {t("source", {
            source: caps.live ? t("live") : unknown,
            effort: fixed
              ? t("request")
              : data?.policyEffort
                ? t("connection")
                : data?.defaultEffort
                  ? t("live")
                  : unknown,
          })}
        </p>
        <p>{t("clients")}</p>
        <Button size="sm" variant="outline" onClick={refresh}>
          {t("refresh")}
        </Button>
      </div>
    </details>
  );
}
export function CodexUsageLine({
  metrics,
}: {
  metrics: StreamMetrics & { codexUsage?: ReturnType<typeof codexUsage> };
}) {
  const usage = metrics.codexUsage;
  const t = useTranslations("codexPower");
  const unknown = t("unknown");
  if (!usage) return null;
  const dollars = (value: number | null) =>
    value === null ? unknown : "$" + Number(value.toFixed(8));
  return (
    <div role="status" className="text-xs text-text-muted">
      <p>
        {t("models", {
          requested: usage.requestedModel,
          resolved: usage.resolvedModel ?? unknown,
          sent: usage.sentModel,
          reported: usage.reportedModel ?? unknown,
        })}
      </p>
      {usage.mismatch && <p>{t("mismatch")}</p>}
      <p>
        {t("tiers", {
          requested: usage.requested ?? unknown,
          sent: usage.sent ?? unknown,
          reported: usage.reported ?? unknown,
        })}
      </p>
      <p>
        {t("totals", {
          observed: dollars(usage.observed),
          credits: usage.credits ?? unknown,
          usd: dollars(usage.apiEquivalent),
        })}
      </p>
      {usage.observedSource && <p>{t("chargeSource", { source: usage.observedSource })}</p>}
      {usage.rateVersion && <p>{t("rates", { version: usage.rateVersion })}</p>}
    </div>
  );
}
