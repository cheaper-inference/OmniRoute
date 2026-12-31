import type { Sample } from "@/lib/db/rolloverReport";

export function contextBar(s: Sample) {
  const limit = s.limit && s.limit > 0 ? s.limit : null;
  const measured = s.prompt != null && s.prompt > 0;
  const used = measured ? s.prompt! : s.input;
  const free = limit === null ? null : Math.max(0, limit - used);
  const known = !!s.rolloverGroups || !s.blocks;
  const groups = s.rolloverGroups ?? [];
  const total = groups.reduce((a, b) => a + b, 0);
  const rollover = known ? Math.min(used, total) : null;
  const active = rollover == null ? null : used - rollover;
  const scale = limit ? 100 / Math.max(used, limit) : 0;
  return {
    free,
    used,
    measured,
    rollover,
    active,
    groups: groups.map((n) => ({
      tokens: n,
      width: n * scale * (total > used ? used / total : 1),
    })),
    activePct: (active ?? used) * scale,
    triggerPct: limit && s.trigger > 0 ? Math.min(100, s.trigger * scale) : null,
  };
}

export function reuse(s: Sample) {
  // A rewrite replaces the comparison window. Only the replacement prompt is
  // charged, never the discarded history. Its fresh input isn't separately metered.
  const rebuilt =
    (s.newReferences ?? 0) > 0 ||
    (!!s.priorWindow && (s.compacted || (s.prompt != null && s.prompt < s.priorWindow)));
  const prior = rebuilt ? s.prompt : s.priorWindow;
  if (
    !prior ||
    prior < 0 ||
    s.prompt == null ||
    s.cache == null ||
    s.cache < 0 ||
    s.cache > s.prompt ||
    s.outcome === "failed"
  )
    return null;
  const reused = Math.min(s.cache, prior);
  const reread = prior - reused;
  return {
    prior,
    reused,
    reread,
    added: rebuilt ? null : s.prompt - prior,
    processed: s.prompt - s.cache,
    rate: (100 * reused) / prior,
  };
}

export function totals(rows: Sample[]) {
  let prior = 0,
    reused = 0,
    count = 0;
  for (const row of rows) {
    const turn = reuse(row);
    if (!turn) continue;
    prior += turn.prior;
    reused += turn.reused;
    count++;
  }
  return {
    prior,
    reused,
    reread: prior - reused,
    count,
    rate: prior ? (100 * reused) / prior : null,
  };
}
