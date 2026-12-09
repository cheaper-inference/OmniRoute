"use client";

import { useContext, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { CircleHelp, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "./lib/utils";
import { MetricMotionContext } from "./metric-motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

export interface MetricChartFrameProps extends ComponentProps<"figure"> {
  /** Set false for static charts. OS reduced-motion preferences always win. */
  animate?: boolean;
}
export function MetricChartFrame({ className, animate = true, ...props }: MetricChartFrameProps) {
  return <figure {...props} className={cn("ci-metric-chart", className)} data-animate={animate || undefined} />;
}

export interface MetricFunnelDatum {
  label: string;
  /** Decorative mark before the label, hidden from assistive technology; the label stays the step's name. */
  icon?: ReactNode;
  /** null is unavailable, distinct from a measured zero. Counts must be finite and nonnegative. */
  value: number | null;
  color?: string;
  opacity?: number;
}
export interface MetricFunnelProps extends Omit<MetricChartFrameProps, "children"> {
  label: string;
  data: MetricFunnelDatum[];
  note?: ReactNode;
  unavailableLabel?: string;
}

function measured(value: number | null): value is number {
  return value !== null && Number.isFinite(value) && value >= 0;
}

export function MetricFunnel({ data, label, note, unavailableLabel = "unavailable", className, ...props }: MetricFunnelProps) {
  const replay = useContext(MetricMotionContext);
  const baseline = data[0]?.value ?? 0;
  return <MetricChartFrame {...props} className={cn("ci-metric-funnel", className)}
    aria-label={`${label}: ${data.map((item) => `${item.label}: ${measured(item.value) ? item.value : unavailableLabel}`).join(", ")}`}>
    {data.map((item, index) => <div className="ci-metric-funnel__step" key={item.label}>
      <div className="ci-metric-funnel__label">
        {/* `show && <Icon />` passes false, and "" renders nothing: neither is an icon, so neither
            reserves an empty slot. 0 is a renderable value and keeps one. */}
        {item.icon != null && typeof item.icon !== "boolean" && item.icon !== ""
          ? <span className="ci-metric-funnel__name"><span className="ci-metric-funnel__icon" aria-hidden="true">{item.icon}</span>{item.label}</span>
          : <span>{item.label}</span>}
        <strong>{measured(item.value) ? item.value : "—"}</strong></div>
      {!measured(item.value) ? <div className="ci-metric-funnel__unavailable" aria-hidden /> :
        <div className="ci-metric-funnel__track" aria-hidden>
          <span key={replay} style={{
            width: `${measured(baseline) && baseline > 0 ? Math.min(100, item.value / baseline * 100) : 0}%`,
            "--ci-metric-bar-color": item.color ?? "var(--ci-chart-1)",
            animationDelay: `${index * 100}ms`,
            opacity: item.opacity === undefined ? 1 : Math.max(0, Math.min(1, item.opacity)),
          } as CSSProperties} />
        </div>}
    </div>)}
    {note && <figcaption className="ci-metric-chart__note">{note}</figcaption>}
  </MetricChartFrame>;
}

export interface MetricDonutDatum {
  key: string;
  label: string;
  value: number;
  color: string;
}
export interface MetricDonutProps extends Omit<MetricChartFrameProps, "children"> {
  label: string;
  data: MetricDonutDatum[];
  totalLabel?: string;
  /** Formats the total, the legend values and the values in the accessible name, such as currency or a compact count. Defaults to the raw number. */
  valueFormatter?: (value: number) => string;
  /** Read in the accessible name for a value that is not measured. Defaults to "unavailable". */
  unavailableLabel?: string;
}
export function MetricDonut({ data, label, totalLabel = "total", unavailableLabel = "unavailable", valueFormatter = String, className, ...props }: MetricDonutProps) {
  const replay = useContext(MetricMotionContext);
  const sum = data.reduce((value, item) => value + item.value, 0);
  const total = data.every((item) => measured(item.value)) && Number.isFinite(sum) ? sum : null;
  let offset = 0;
  return <MetricChartFrame {...props} className={cn("ci-metric-donut", className)}
    aria-label={`${label}: ${data.map((item) => `${item.label} ${measured(item.value) ? valueFormatter(item.value) : unavailableLabel}`).join(", ")}`}>
    <div className="ci-metric-donut__summary">
      <div className="ci-metric-donut__chart">
        <svg key={replay} viewBox="0 0 160 160" aria-hidden>
          <circle cx="80" cy="80" r="60" fill="none" stroke="var(--ci-color-border-subtle)" strokeWidth="19" />
          {total !== null && total > 0 && data.filter((item) => item.value > 0).map((item) => {
            const sweep = item.value / total * 360;
            const gap = Math.min(2.4, sweep * 0.12);
            const start = offset + gap / 2;
            const end = offset + sweep - gap / 2;
            const style = { "--ci-segment-duration": `${sweep / 360 * 900}ms`, "--ci-segment-delay": `${offset / 360 * 900}ms` } as CSSProperties;
            offset += sweep;
            if (item.value === total) return <circle key={item.key} className="ci-metric-donut__segment" style={style}
              pathLength={1} strokeDasharray="1 1" transform="rotate(-90 80 80)"
              cx="80" cy="80" r="60" fill="none" stroke={item.color} strokeWidth="19" />;
            const point = (angle: number) => {
              const radians = (angle - 90) * Math.PI / 180;
              return `${(80 + 60 * Math.cos(radians)).toFixed(3)} ${(80 + 60 * Math.sin(radians)).toFixed(3)}`;
            };
            return <path key={item.key} className="ci-metric-donut__segment" style={style} pathLength={1} strokeDasharray="1 1"
              d={`M ${point(start)} A 60 60 0 ${end - start > 180 ? 1 : 0} 1 ${point(end)}`}
              fill="none" stroke={item.color} strokeWidth="19" strokeLinecap="butt" />;
          })}
        </svg>
      </div>
      <div className="ci-metric-donut__total"><strong>{total === null ? "—" : valueFormatter(total)}</strong><span>{totalLabel}</span></div>
    </div>
    <figcaption className="ci-metric-donut__legend">
      {data.map((item) => <div key={item.key}><i aria-hidden style={{ background: item.color }} /><span>{item.label}</span><strong>{measured(item.value) ? valueFormatter(item.value) : "—"}</strong></div>)}
    </figcaption>
  </MetricChartFrame>;
}

export type StatusMatrixTone = "success" | "warning" | "danger" | "info" | "neutral";
export const statusMatrixToneOrder: readonly StatusMatrixTone[] = ["success", "warning", "danger", "info", "neutral"];
export const defaultStatusMatrixToneLabels: Readonly<Record<StatusMatrixTone, string>> = {
  success: "Healthy",
  warning: "Degraded",
  danger: "Down",
  info: "Informational",
  neutral: "Unknown",
};

export interface StatusMatrixItem {
  id: string;
  label: string;
  /** Two-state matrices (Enabled/Off). Ignored when `tone` is set. */
  enabled?: boolean;
  /** Multi-state matrices: one of five semantic tones. */
  tone?: StatusMatrixTone;
  /** Per-item status text, e.g. "Degraded · 3 failures". Defaults to the tone label. */
  statusLabel?: string;
}
export interface StatusMatrixProps extends Omit<MetricChartFrameProps, "children"> {
  label: string;
  items: StatusMatrixItem[];
  note?: ReactNode;
  enabledLabel?: string;
  disabledLabel?: string;
  /** Labels for the tones (legend, accessible names). Defaults to English. */
  toneLabels?: Partial<Record<StatusMatrixTone, string>>;
  /** Drill-down: a click/Enter/tap opens the caller's detail view. Never use it to change a setting. */
  onItemSelect?: (item: StatusMatrixItem) => void;
}

// Every tone except success carries an icon, so status is never conveyed by color alone.
const toneGlyph: Partial<Record<StatusMatrixTone, ReactNode>> = {
  warning: <TriangleAlert />,
  danger: <X />,
  info: <Info />,
  neutral: <CircleHelp />,
};

function StatusBlock({ item, index, label, tone, onSelect }: { item: StatusMatrixItem; index: number; label: string; tone?: StatusMatrixTone; onSelect?: (item: StatusMatrixItem) => void }) {
  const [open, setOpen] = useState(false);
  // Touch focus can open the tooltip between pointerup and click. Toggle
  // from the state before the gesture so the first tap still reveals it.
  const openBeforePointer = useRef<boolean | null>(null);
  const replay = useContext(MetricMotionContext);
  const filled = tone ? tone !== "neutral" : item.enabled;
  // Inside the fill, a filled tone's icon is revealed by the same clip-path sweep as its color.
  const glyph = tone && toneGlyph[tone] ? <span aria-hidden className="ci-status-matrix__glyph">{toneGlyph[tone]}</span> : null;
  return <Tooltip className="ci-status-matrix__tooltip" open={open} onOpenChange={setOpen} delayDuration={150}>
    <TooltipTrigger type="button" className="ci-status-matrix__cell" data-enabled={(!tone && item.enabled) || undefined} data-tone={tone} data-selectable={onSelect ? true : undefined} aria-label={label}
      onPointerDown={(event) => { openBeforePointer.current = event.pointerType === "touch" ? open : null; }}
      onPointerCancel={() => { openBeforePointer.current = null; }}
      onKeyDown={() => { openBeforePointer.current = null; }}
      onClick={(event) => {
        event.preventDefault();
        const previous = openBeforePointer.current;
        openBeforePointer.current = null;
        if (onSelect) { setOpen(false); onSelect(item); return; }
        setOpen((value) => !(previous ?? value));
      }}>
      {filled && <span key={replay} aria-hidden className="ci-status-matrix__fill" style={{ animationDelay: `${index * 45}ms` }}>{glyph}</span>}
      {!filled && glyph}
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>;
}

/** Read-only status overview; blocks reveal labels and, with onItemSelect, open a detail view. Never toggle settings. */
export function StatusMatrix({ label, items, note, enabledLabel = "Enabled", disabledLabel = "Off", toneLabels, onItemSelect, className, ...props }: StatusMatrixProps) {
  const labels = { ...defaultStatusMatrixToneLabels, ...toneLabels };
  // Any toned item switches the whole matrix to tone mode; untoned items map enabled -> success, else neutral.
  const toned = items.some((item) => item.tone);
  const toneOf = (item: StatusMatrixItem): StatusMatrixTone | undefined => toned ? item.tone ?? (item.enabled ? "success" : "neutral") : undefined;
  const statusOf = (item: StatusMatrixItem) => {
    const tone = toneOf(item);
    return tone ? item.statusLabel ?? labels[tone] : item.enabled ? enabledLabel : disabledLabel;
  };
  const legendTones = statusMatrixToneOrder.filter((tone) => items.some((item) => toneOf(item) === tone));
  return <MetricChartFrame {...props} className={cn("ci-status-matrix", className)} aria-label={label}>
    <ul className="ci-status-matrix__grid">
      {items.map((item, index) => <li key={item.id}>
        <StatusBlock item={item} index={index} label={`${item.label}: ${statusOf(item)}`} tone={toneOf(item)} onSelect={onItemSelect} />
      </li>)}
    </ul>
    <figcaption className="ci-status-matrix__legend">
      {toned
        ? legendTones.map((tone) => <span key={tone}><i data-tone={tone} aria-hidden /> {labels[tone]}</span>)
        : <><span><i data-enabled aria-hidden /> {enabledLabel}</span><span><i aria-hidden /> {disabledLabel}</span></>}
    </figcaption>
    {note && <p className="ci-metric-chart__note">{note}</p>}
  </MetricChartFrame>;
}
