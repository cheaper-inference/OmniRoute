"use client";
import { useState, useEffect } from "react";
import {
  Layers,
  Database,
  Cpu,
  ChevronRight,
  ChartColumn,
  History as HistoryIcon,
} from "lucide-react";
import type { Sample } from "@/lib/db/rolloverReport";
import { contextBar, reuse, totals } from "./rolloverMetrics";
import styles from "./rollover.module.css";

type Settings = {
  grevCachingEnabled?: boolean;
  enabled: boolean;
  contextRollover?: {
    enabled: boolean;
    triggerPercent: number;
    preserveRecentPercent: number;
    minRetainedMessages: number;
    minArchiveChars?: number;
    maxArchiveSectionChars?: number;
    excludedModelKeys?: string[];
  };
};
const fmt = (x: number | null) => (x == null ? "—" : Math.round(x).toLocaleString());
const percent = (x: number | null) => {
  if (x == null) return "—";
  if (x > 99.95 && x < 100) return ">99.9%";
  if (x > 0 && x < 0.05) return "<0.1%";
  return x.toFixed(1) + "%";
};
const keyOf = (s: Sample) => s.provider + "/" + s.model;
const reason: Record<string, string> = {
  archived: "History archived",
  "no-tool": "Rollover skipped · no compatible retrieval route",
  "gateway-ready": "Gateway retrieval ready · no archive needed",
  inactive: "Rollover off",
  "no-limit": "Window unknown",
  "no-input-budget": "Rollover skipped · output reservation leaves no input space",
  "opt-out": "Request opted out",
  excluded: "Model excluded",
  "prompt-only": "Prompt cleanup only",
  "no-change": "History unchanged",
};
function reuseTone(rate: number | null) {
  return rate == null
    ? undefined
    : rate >= 80
      ? styles.good
      : rate >= 50
        ? styles.mixed
        : styles.poor;
}
function Status({ title }: { title: "Measured" | "Baseline" | "Unmeasured" }) {
  const measured = title === "Measured",
    baseline = title === "Baseline";
  return (
    <svg
      role="img"
      aria-label={title}
      width="15"
      height="15"
      viewBox="0 0 20 20"
      fill="none"
      stroke={measured ? "#12ad94" : baseline ? "#6496ef" : "#929aaa"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>{title}</title>
      <circle cx="10" cy="10" r="8" />
      <path d={measured ? "M6 10l3 3 5-6" : baseline ? "M10 6v8M6 10h8" : "M7 10h6"} />
    </svg>
  );
}

const clock = (at: number) =>
  new Date(at).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
const columns = ["Time", "Active", "Reused", "Reread", "New", "Processed", "First token"];
function processed(s: Sample) {
  return s.prompt != null && s.cache != null && s.prompt >= s.cache ? s.prompt - s.cache : null;
}
function historyCells(s: Sample, t: ReturnType<typeof reuse>) {
  const bar = contextBar(s);
  const counts = processed(s);
  const prior = t
    ? (t.added == null ? "Rebuilt window · " : "Previous window · ") + fmt(t.prior) + " tokens"
    : undefined;
  return [
    bar.rollover ? (
      <span
        key="active"
        className={styles.activeSplit}
        title={"Rollover + active context · " + fmt(bar.used) + " tokens total"}
      >
        {fmt(bar.rollover) + " + " + fmt(bar.active)}
      </span>
    ) : (
      fmt(bar.active)
    ),
    <b title={prior} key="reuse">
      {fmt(t?.reused ?? null)}
      {t && <span className={reuseTone(t.rate)}>{percent(t.rate)}</span>}
    </b>,
    <b title={prior} key="read">
      {fmt(t?.reread ?? null)}
      {t && <span className={reuseTone(t.rate)}>{percent(100 - t.rate)}</span>}
    </b>,
    fmt(t?.added ?? null),
    fmt(counts),
    s.ttft == null ? "—" : s.ttft >= 1000 ? (s.ttft / 1000).toFixed(2) + " s" : fmt(s.ttft) + " ms",
  ];
}
function History({ rows }: { rows: Sample[] }) {
  const groups = new Map<string, Sample[]>();
  for (const s of rows.slice(0, 20)) {
    const key = keyOf(s);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(s);
  }
  if (!rows.length) return null;
  return (
    <>
      {Array.from(groups, ([key, group]) => {
        return (
          <section key={key} className={styles.history} aria-label={key}>
            <div className={styles.model}>
              <h4>{group[0].model}</h4>
              <small>
                {group[0].provider} · {group.length} {group.length === 1 ? "turn" : "turns"}
              </small>
            </div>
            <table>
              <thead>
                <tr>
                  {columns.map((c) => (
                    <th scope="col" key={c}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {group.map((s, i) => {
                  const t = reuse(s);
                  const cells = historyCells(s, t);
                  return (
                    <tr key={s.at + "-" + i}>
                      <th scope="row" title={new Date(s.at).toLocaleString()}>
                        <div>
                          <Status
                            title={
                              t
                                ? "Measured"
                                : s.prompt && !s.priorWindow
                                  ? "Baseline"
                                  : "Unmeasured"
                            }
                          />
                          <time>{clock(s.at)}</time>
                        </div>
                      </th>
                      {cells.map((cell, n) => (
                        <td key={columns[n + 1]} data-label={columns[n + 1]}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        );
      })}
      <div className={styles.legend}>
        {(["Measured", "Baseline", "Unmeasured"] as const).map((label) => (
          <small key={label}>
            <Status title={label} />
            {label}
          </small>
        ))}
      </div>
    </>
  );
}
const segmentColors = ["#36c6b3", "#65d8e4", "#5ad59c", "#a1e5cf"];
function segmentColor(index: number) {
  return segmentColors[index % segmentColors.length];
}

function sameArchive(s: Sample, previous: Sample) {
  return !(
    previous.originalChars !== s.originalChars ||
    previous.referenceChars !== s.referenceChars ||
    previous.blocks !== s.blocks ||
    previous.limit !== s.limit
  );
}
function stableSavings(s: Sample, rows: Sample[]) {
  for (const previous of rows) {
    if (previous.at > s.at || previous.chatKey !== s.chatKey) continue;
    if (!sameArchive(s, previous)) break;
    if (
      previous.newReferences &&
      previous.reason === "archived" &&
      !previous.compacted &&
      Math.abs(previous.reclaimed - s.reclaimed) <= 1
    )
      return previous.reclaimed;
  }
  return s.reclaimed;
}
// The engine measures the whole transcript before and after archival. This is
// already cumulative, so adding successive samples would count old turns again.
function archiveSavings(s: Sample, rows: Sample[]) {
  if (!s.blocks && !s.rolloverGroups?.length) return 0;
  if (s.compacted || s.reason !== "archived" || !Number.isFinite(s.reclaimed)) return null;
  // Keep the estimate stable between cuts despite whole-prompt token rounding.
  if (s.chatKey && s.newReferences === 0 && s.originalChars) {
    return stableSavings(s, rows);
  }
  return s.reclaimed;
}

// The API is newest first. Each window already represents its entire archive.
// Only additive events (deliveries and KV work) are summed across turns.
function groupChats(rows: Sample[], allChats: boolean) {
  const chats = new Map<string, Sample[]>();
  for (const row of rows) {
    if (row.followup || (allChats && !row.chatKey)) continue;
    const id = row.chatKey ?? "";
    const group = chats.get(id);
    if (group) group.push(row);
    else chats.set(id, [row]);
  }
  return chats;
}
function archiveTotals(rows: Sample[], allChats: boolean) {
  const chats = groupChats(rows, allChats);
  let tags = 0,
    footprint = 0,
    saved = 0,
    kept: number | null = null;
  let known = chats.size > 0;
  for (const group of chats.values()) {
    const latest = group[0];
    tags += latest.blocks;
    if (!latest.blocks && !latest.rolloverGroups?.length) continue;
    const size = contextBar(latest).rollover;
    const gain = archiveSavings(latest, group);
    if (!size || gain == null) known = false;
    else {
      footprint += size;
      saved += gain;
    }
    if (!allChats) kept = latest.retainedAtCut ?? null;
  }
  const stored = known ? footprint + saved : null;
  return {
    tags: chats.size ? tags : null,
    stored,
    ratio: stored && footprint ? stored / footprint : null,
    reduction: stored ? (100 * saved) / stored : null,
    footprint: known ? footprint : null,
    kept,
  };
}

type Archive = ReturnType<typeof archiveTotals>;
function RetrievalStats({
  rows,
  archive,
  allChats,
}: {
  rows: Sample[];
  archive: Archive;
  allChats: boolean;
}) {
  let attempts = 0,
    delivered = 0;
  for (const s of rows) {
    attempts += s.gatewayAttempts ?? 0;
    delivered += s.gatewayDelivered ?? 0;
  }
  const rate = attempts ? (100 * delivered) / attempts : null;
  return (
    <section aria-label="CCR retrieval">
      <h4>
        <Layers aria-hidden="true" />
        CCR retrieval
      </h4>
      <div
        className={styles.hero}
        title="Delivery confirms that archive text reached the model. Answer accuracy is measured separately."
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 52 52"
          role="img"
          aria-label={rate == null ? "No CCR lookups yet" : percent(rate) + " CCR delivery rate"}
        >
          <circle
            cx="26"
            cy="26"
            r="21"
            fill="none"
            stroke="currentColor"
            opacity=".14"
            strokeWidth="6"
          />
          {delivered > 0 && (
            <circle
              cx="26"
              cy="26"
              r="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              pathLength="100"
              strokeDasharray={String(rate) + " 100"}
              transform="rotate(-90 26 26)"
            />
          )}
        </svg>
        <div>
          <strong>{percent(rate)}</strong>
          <small>Delivery rate</small>
        </div>
      </div>
      <dl>
        <div>
          <dt>{allChats ? "Latest tags" : "Live tags"}</dt>
          <dd>{fmt(archive.tags)}</dd>
        </div>
        <div>
          <dt>Lookups</dt>
          <dd>{fmt(attempts)}</dd>
        </div>
        <div title={fmt(attempts - delivered) + " missed lookups"}>
          <dt>Delivered</dt>
          <dd>{fmt(delivered)}</dd>
        </div>
      </dl>
    </section>
  );
}
function ArchiveStats({ archive, allChats }: { archive: Archive; allChats: boolean }) {
  const estimate = (value: number | null) =>
    value == null ? "—" : (value ? "≈" : "") + fmt(value);
  return (
    <section aria-label="Archive compression">
      <h4>
        <Database aria-hidden="true" />
        Archive compression
      </h4>
      <div
        className={styles.hero}
        title="Estimated original tokens represented by the current rollover references"
      >
        <div>
          <strong>{estimate(archive.stored)}</strong>
          <small>Original tokens stored</small>
        </div>
      </div>
      <dl>
        <div>
          <dt>Compression</dt>
          <dd>{archive.ratio == null ? "—" : archive.ratio.toFixed(1) + "×"}</dd>
        </div>
        <div>
          <dt>Space saved</dt>
          <dd>{percent(archive.reduction)}</dd>
        </div>
        <div
          title={
            allChats
              ? "Tokens occupied by rollover references across identified chats"
              : "Active tokens retained at the most recent rollover"
          }
        >
          <dt>{allChats ? "Rollover footprint" : "Kept at last rollover"}</dt>
          <dd>{estimate(allChats ? archive.footprint : archive.kept)}</dd>
        </div>
      </dl>
    </section>
  );
}
function RunningStats({
  rows,
  stats,
  allChats,
}: {
  rows: Sample[];
  stats: ReturnType<typeof totals>;
  allChats: boolean;
}) {
  const archive = archiveTotals(rows, allChats);
  return (
    <div className={styles.metrics}>
      <RetrievalStats rows={rows} archive={archive} allChats={allChats} />
      <ArchiveStats archive={archive} allChats={allChats} />
      <section aria-label="KV cache">
        <h4>
          <Cpu aria-hidden="true" />
          KV cache
        </h4>
        <div className={styles.hero}>
          <div>
            <strong className={reuseTone(stats.rate)}>{percent(stats.rate)}</strong>
            <small>Weighted reuse</small>
          </div>
        </div>
        <dl>
          <div>
            <dt>Measured tokens</dt>
            <dd>{fmt(stats.count ? stats.prior : null)}</dd>
          </div>
          <div>
            <dt>Tokens saved</dt>
            <dd>{fmt(stats.count ? stats.reused : null)}</dd>
          </div>
          <div>
            <dt>Tokens reread</dt>
            <dd>{fmt(stats.count ? stats.reread : null)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

type Bar = ReturnType<typeof contextBar>;
function GaugeTrack({ s, bar }: { s: Sample; bar: Bar }) {
  const packed = s.packedGroups ?? (s.packedReferences ? 1 : 0);
  return (
    <>
      {s.limit ? (
        <div
          role="img"
          aria-label={
            fmt(bar.rollover) +
            " rollover, " +
            fmt(bar.active) +
            " active, " +
            fmt(bar.free) +
            " free"
          }
          className={styles.track}
          data-segmented={bar.groups.length > 1 || undefined}
        >
          {bar.groups.map((g, i) => (
            <div
              key={i}
              className={styles.segment}
              style={{ width: g.width + "%", backgroundColor: segmentColor(i) }}
              title={
                (i < packed ? "Packed rollover " : "Rollover ") +
                (i + 1) +
                " · ≈" +
                fmt(g.tokens) +
                " tokens · " +
                percent(g.width) +
                " of the window"
              }
            >
              <b aria-hidden="true">R{i + 1}</b>
            </div>
          ))}
          <div className={styles.used} style={{ width: bar.activePct + "%" }} />
          {bar.triggerPct != null && (
            <i
              style={{ left: bar.triggerPct + "%" }}
              title={"Trigger at " + fmt(s.trigger) + " tokens"}
            />
          )}
        </div>
      ) : (
        <p>Window unavailable. Set a model context limit to measure headroom.</p>
      )}
      {bar.groups.length > 1 && (
        <ol
          className={styles.segmentKey}
          aria-label="Rollover footprints in tokens"
          title={fmt(bar.groups.length) + " rollover segments"}
        >
          {bar.groups.map((g, i) => (
            <li key={i}>
              <b style={{ backgroundColor: segmentColor(i) }}>
                {i < packed ? "P" + (i + 1) : "R" + (i + 1)}
              </b>
              ≈{fmt(g.tokens)}
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
function WindowBreakdown({
  s,
  bar,
  limit,
  saved,
}: {
  s: Sample;
  bar: Bar;
  limit: number | null;
  saved: number | null;
}) {
  const effective = limit != null && saved != null ? limit + saved : null;
  const share = (tokens: number | null) =>
    limit && tokens != null ? <span>{percent((100 * tokens) / limit)}</span> : null;
  const effectiveHint = capacityHint(effective, saved, bar);
  return (
    <div className={styles.grid}>
      <div title={reason[s.reason] ?? "Rollover"}>
        <small>
          <b className={styles.saved} />
          Rollover space
        </small>
        <strong>
          {bar.rollover ? "≈" : ""}
          {fmt(bar.rollover)}
          {share(bar.rollover)}
        </strong>
      </div>
      <div>
        <small>
          <b className={styles.used} />
          Active context
        </small>
        <strong>
          {bar.rollover ? "≈" : ""}
          {fmt(bar.active)}
          {share(bar.active)}
        </strong>
      </div>
      <div>
        <small>
          <b className={styles.free} />
          Remaining free
        </small>
        <strong>
          {fmt(bar.free)}
          {share(bar.free)}
        </strong>
      </div>
      <div className={styles.effective} title={effectiveHint}>
        <small>Effective window</small>
        <strong>
          {saved && effective != null ? "≈" : ""}
          {fmt(effective)}
          {effective != null && limit && <span>{(effective / limit).toFixed(2)}×</span>}
        </strong>
      </div>
    </div>
  );
}
function capacityHint(effective: number | null, saved: number | null, bar: Bar) {
  return effective != null && saved != null && bar.rollover != null
    ? fmt(saved + bar.rollover) +
        " original archived tokens + " +
        fmt(bar.active) +
        " active + " +
        fmt(bar.free) +
        " free. Estimated capacity including referenced history."
    : "Effective capacity unavailable for this sample";
}
function Gauge({
  sample: s,
  label = "Latest request",
  rows,
}: {
  sample: Sample;
  label?: string;
  rows: Sample[];
}) {
  const bar = contextBar(s);
  const saved = archiveSavings(s, rows);
  const limit = s.limit && s.limit > 0 ? s.limit : null;
  return (
    <div>
      <div className={styles.top}>
        <div>
          <small>{label}</small>
          <h3 className={styles.modelName}>
            {s.model}
            {s.goalCount != null && limit != null && (
              <span>
                Goals: {s.goalCount} / {limit >= 128000 ? "≈" : ""}
                {fmt(s.goalMax ?? 1)}
              </span>
            )}
          </h3>
          <span>
            {s.provider} · {new Date(s.at).toLocaleString()}
          </span>
        </div>
        <div className={styles.right}>
          <strong>
            {fmt(bar.used)} <span>/ {fmt(s.limit)}</span>
          </strong>
          <span>{bar.measured ? "provider-reported prompt tokens" : "estimated input tokens"}</span>
        </div>
      </div>
      <GaugeTrack s={s} bar={bar} />
      <WindowBreakdown s={s} bar={bar} limit={limit} saved={saved} />
      {s.compacted && <p className={styles.note}>Last-resort compaction attempted</p>}
    </div>
  );
}
const ACTIVE_MS = 15 * 60 * 1000;

export function ActiveChats({ samples, now }: { samples: Sample[]; now: number }) {
  const groups = new Map<string, Sample[]>();
  // The API returns newest first. Include earlier turns only for a currently active chat.
  for (const s of samples) {
    if (!s.chatKey || s.outcome === "failed") continue;
    const chat = groups.get(s.chatKey);
    if (chat) chat.push(s);
    else if (s.at >= now - ACTIVE_MS) groups.set(s.chatKey, [s]);
  }
  // Stable ordering keeps alternating requests from swapping the bars.
  const chats = [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
  return (
    <>
      <div className={styles.top}>
        <h3>Active chats · {chats.length}</h3>
        <small>Activity in the last 15 minutes</small>
      </div>
      {!chats.length && <div className={styles.blank}>No active chats with a session ID.</div>}
      {chats.map(([id, rows]) => {
        const pending = rows[0].outcome === "unknown" && rows[0].prompt == null;
        const latest = rows.find((r) => r.outcome !== "unknown" || r.prompt != null) ?? rows[0];
        const label = "Chat " + id.slice(0, 8) + (pending ? " · In progress" : "");
        return (
          <section className={styles.section} key={id} aria-label={label}>
            <Gauge sample={latest} label={label} rows={rows} />
            <ReportBody samples={rows} detailsOnly />
          </section>
        );
      })}
      <section className={styles.section} aria-label="All chats">
        <div className={styles.top}>
          <h3>All chats</h3>
          <small>
            Includes older and unidentified turns. Archive totals use the latest window per
            identified chat.
          </small>
        </div>
        <ReportBody samples={samples} detailsOnly allChats />
      </section>
    </>
  );
}

export function ReportBody({
  samples,
  detailsOnly = false,
  allChats = false,
}: {
  samples: Sample[];
  detailsOnly?: boolean;
  allChats?: boolean;
}) {
  const [filter, setFilter] = useState("");
  const turns = samples.filter(
    (s) => s.outcome !== "failed" && (s.outcome !== "unknown" || s.prompt != null)
  );
  const options = [...new Set(turns.map(keyOf))];
  const rows = filter ? turns.filter((s) => keyOf(s) === filter) : turns;
  const stats = totals(rows);
  return (
    <>
      {(options.length > 1 || filter) && (
        <select aria-label="Model" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All models</option>
          {options.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      )}
      {!detailsOnly && (
        <>
          <h3 className={styles.section}>Context window</h3>
          {rows.length ? (
            <Gauge sample={rows[0]} rows={rows.filter((r) => r.chatKey === rows[0].chatKey)} />
          ) : (
            <div className={styles.blank}>
              <h3>Waiting for a request</h3>
              <p>Send a chat through this gateway. KV tracking requires GrevCaching to be on.</p>
            </div>
          )}
        </>
      )}
      <div className={styles.reports}>
        <details>
          <summary>
            <ChevronRight size={18} aria-hidden="true" />
            <ChartColumn size={19} aria-hidden="true" />
            Running stats
            <small>
              {fmt(stats.count)} of {fmt(rows.length)} turns measured
            </small>
          </summary>
          <RunningStats rows={rows} stats={stats} allChats={allChats} />
        </details>
        <details>
          <summary>
            <ChevronRight size={18} aria-hidden="true" />
            <HistoryIcon size={19} aria-hidden="true" />
            {allChats ? "All turn history" : "Turn history"}
            <small>
              {rows.length > 20 ? "Latest 20 of " : ""}
              {fmt(rows.length)} {rows.length === 1 ? "turn" : "turns"}
            </small>
          </summary>
          {rows.length ? (
            <History rows={rows} />
          ) : (
            <div className={styles.blank}>No completed turns yet.</div>
          )}
        </details>
      </div>
    </>
  );
}
function useReport(since: string) {
  const [samples, setSamples] = useState<Sample[]>([]);
  const [config, setConfig] = useState<Settings>();
  const [error, setError] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [auto, setAuto] = useState(true);
  const [stamp, setStamp] = useState(0);
  const [loadedSince, setLoadedSince] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    let fetching = false;
    async function load() {
      if (fetching) return;
      fetching = true;
      try {
        const [r, c] = await Promise.all(
          [
            "/api/analytics/compression?view=rollover&since=" + since,
            "/api/settings/compression",
          ].map((url) => fetch(url, { signal: controller.signal, cache: "no-store" }))
        );
        if (!r.ok) throw Error();
        const data = await r.json(),
          settings = c.ok ? await c.json() : undefined;
        if (controller.signal.aborted) return;
        setConfig(settings);
        setSamples(data.samples ?? []);

        setLoadedSince(since);
        setStamp(Date.now());
        setError(false);
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        fetching = false;
      }
    }
    void load();
    const id = auto
      ? setInterval(() => {
          if (!document.hidden) void load();
        }, 10000)
      : undefined;
    return () => {
      clearInterval(id);
      controller.abort();
    };
  }, [since, refresh, auto]);
  return { samples, config, setConfig, error, setRefresh, auto, setAuto, stamp, loadedSince };
}
type Report = ReturnType<typeof useReport>;
function useSaveSettings(manage: boolean, { config, setConfig, setRefresh }: Report) {
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false),
    [failed, setFailed] = useState(false);
  const cfg = config?.contextRollover;
  async function save(form: HTMLFormElement) {
    const values = new FormData(form);
    setSaved(false);
    setBusy(true);
    setFailed(false);
    try {
      const r = await fetch("/api/settings/compression", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contextRollover: {
            ...cfg,
            ...(manage
              ? {
                  minArchiveChars: Number(values.get("archive")),
                  maxArchiveSectionChars: Number(values.get("section")),
                  excludedModelKeys: Array.from(
                    new Set(
                      String(values.get("exclude") ?? "")
                        .split(/[\n,]/)
                        .map((x) => x.trim())
                        .filter(Boolean)
                    )
                  ),
                }
              : {}),
            enabled: values.has("enabled"),
            triggerPercent: Number(values.get("trigger")),
            preserveRecentPercent: Number(values.get("keep")),
            minRetainedMessages: Number(values.get("min")),
          },
        }),
      });
      if (!r.ok) throw Error();
      setConfig(await r.json());
      setRefresh((v) => v + 1);
      setSaved(true);
      if (!manage) form.closest("details")?.removeAttribute("open");
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return { saved, setSaved, busy, failed, save };
}
function BasicFields({ cfg }: { cfg: Settings["contextRollover"] }) {
  return (
    <>
      <label>
        <input type="checkbox" name="enabled" defaultChecked={cfg?.enabled} /> Enable rollover
      </label>
      <label>
        Trigger %
        <input
          type="number"
          name="trigger"
          min={1}
          max={100}
          defaultValue={cfg?.triggerPercent ?? 90}
          required
        />
      </label>
      <label>
        Keep recent %
        <input
          type="number"
          name="keep"
          min={1}
          max={90}
          defaultValue={cfg?.preserveRecentPercent ?? 10}
          required
        />
      </label>
      <label>
        Minimum prior messages
        <input
          type="number"
          name="min"
          min={1}
          max={100}
          defaultValue={cfg?.minRetainedMessages ?? 2}
          required
        />
      </label>
    </>
  );
}
function ArchiveFields({ cfg }: { cfg: Settings["contextRollover"] }) {
  return (
    <details className={styles.advanced}>
      <summary>Archive size and model exclusions</summary>
      <div>
        <label>
          Minimum archive (characters)
          <input
            type="number"
            name="archive"
            required
            min={1}
            max={1000000}
            defaultValue={cfg?.minArchiveChars ?? 600}
          />
        </label>
        <label>
          Section limit (characters)
          <input
            type="number"
            name="section"
            required
            min={1000}
            max={1000000}
            defaultValue={cfg?.maxArchiveSectionChars ?? 32000}
          />
        </label>
        <label>
          Excluded models
          <textarea
            name="exclude"
            rows={2}
            defaultValue={cfg?.excludedModelKeys?.join("\n") ?? ""}
            placeholder="provider/model, one per line"
          />
        </label>
      </div>
    </details>
  );
}
function RolloverSettings({ report, manage }: { report: Report; manage: boolean }) {
  const { saved, setSaved, busy, failed, save } = useSaveSettings(manage, report);
  const { config } = report;
  if (!config) return null;
  const cfg = config.contextRollover;
  return (
    <details open={manage || undefined} className={manage ? styles.manage : undefined}>
      <summary>
        Settings · Trigger {cfg?.triggerPercent ?? 90}% · Keep recent{" "}
        {cfg?.preserveRecentPercent ?? 10}%
      </summary>
      <form
        key={JSON.stringify(cfg)}
        onChange={() => setSaved(false)}
        onSubmit={(e) => {
          e.preventDefault();
          void save(e.currentTarget);
        }}
      >
        <BasicFields cfg={cfg} />
        {manage && <ArchiveFields cfg={cfg} />}
        <button disabled={busy}>{busy ? "Saving…" : "Apply settings"}</button>
        {manage && saved && <span role="status">Settings saved</span>}
      </form>
      {manage && (
        <p className={styles.note}>
          Trigger sets when older turns can be archived. Keep recent reserves a share of the
          previous active conversation, rounded up to whole turns. The incoming turn is separate. On
          compatible authenticated chat requests the gateway supplies retrieval when history rolls
          over.
        </p>
      )}
      {!config.enabled && (
        <p>
          Global compression is disabled.{" "}
          <a className="underline" href="/dashboard/context/settings">
            Open compression settings
          </a>{" "}
          to enable it.
        </p>
      )}
      {failed && (
        <p role="alert">
          Settings could not be saved. Check the values and your session, then try again.
        </p>
      )}
    </details>
  );
}
function ReportHeading({ report, manage }: { report: Report; manage: boolean }) {
  const { auto, setAuto, setRefresh, config } = report;
  const cfg = config?.contextRollover;
  const off = !!config && !(config.grevCachingEnabled ?? cfg?.enabled);
  return (
    <>
      <div className={styles.top}>
        <h2>
          Context rollover{" "}
          <span className={styles.badge}>
            {config
              ? off
                ? "GrevCaching off"
                : config.enabled
                  ? cfg?.enabled
                    ? "Enabled"
                    : "Off"
                  : "Compression off"
              : "Connecting"}
          </span>
        </h2>
        <div className={styles.controls}>
          <label>
            <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />{" "}
            Live · 10s
          </label>
          {!manage && (
            <a className="underline text-sm" href="/dashboard/grevcaching">
              Manage GrevCaching
            </a>
          )}
          <button onClick={() => setRefresh((n) => n + 1)}>Refresh</button>
        </div>
      </div>
      {off && (
        <p role="status">
          KV tracking and rollover are off. Previous reports and settings are retained.{" "}
          <a className="underline" href="/dashboard/context/settings">
            Enable GrevCaching in Compression Settings
          </a>
        </p>
      )}
    </>
  );
}
export default function RolloverReport({
  since,
  manage = false,
}: {
  since: string;
  manage?: boolean;
}) {
  const report = useReport(since);
  const { error, samples, stamp, loadedSince } = report;
  return (
    <section className={styles.panel} aria-label="Context rollover">
      <ReportHeading manage={manage} report={report} />
      <RolloverSettings manage={manage} report={report} />
      {error && (
        <p role="alert">Couldn’t refresh the report. Check your dashboard session and retry.</p>
      )}
      {loadedSince === since && stamp > 0 && (
        <>
          <ActiveChats samples={samples} now={stamp} />
          <span>
            Updated {new Date(stamp).toLocaleTimeString()} · Latest 4,096 records retained locally
          </span>
        </>
      )}
    </section>
  );
}
