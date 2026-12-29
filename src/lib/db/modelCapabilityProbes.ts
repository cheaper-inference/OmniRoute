import {
  MODEL_PROBE_TTL_MS,
  modelProbeKey,
  type ModelProbeCapability,
  type ModelProbeResult,
  type ModelProbeTarget,
  type ModelProbeVerdict,
} from "@/shared/contracts/modelCapabilityProbes";
import { getDbInstance } from "./core";

type ProbeRow = ModelProbeTarget & {
  capability: ModelProbeCapability;
  verdict: ModelProbeVerdict;
  probedAt: number;
};

const SELECT_PROBES = `
  SELECT probe.connection_id AS connectionId, probe.model, probe.capability,
         probe.verdict, probe.probed_at AS probedAt
  FROM model_capability_probes probe
  JOIN provider_connections connection ON connection.id = probe.connection_id
  WHERE probe.probed_at > ? AND connection.is_active = 1`;

function groupProbeRows(rows: ProbeRow[]): ModelProbeResult[] {
  const results = new Map<string, ModelProbeResult>();
  for (const { connectionId, model, capability, verdict, probedAt } of rows) {
    const key = modelProbeKey({ connectionId, model });
    const entry = results.get(key) ?? { connectionId, model, capabilities: {} };
    entry.capabilities[capability] = { verdict, probedAt };
    results.set(key, entry);
  }
  return [...results.values()];
}

export function listModelCapabilityProbes(now = Date.now()): ModelProbeResult[] {
  const rows = getDbInstance()
    .prepare(SELECT_PROBES)
    .all(now - MODEL_PROBE_TTL_MS) as ProbeRow[];
  return groupProbeRows(rows);
}

export function getModelCapabilityProbes(target: ModelProbeTarget, now = Date.now()) {
  const rows = getDbInstance()
    .prepare(`${SELECT_PROBES} AND probe.connection_id = ? AND probe.model = ?`)
    .all(now - MODEL_PROBE_TTL_MS, target.connectionId, target.model) as ProbeRow[];
  return groupProbeRows(rows)[0] ?? { ...target, capabilities: {} };
}

export function saveModelCapabilityProbes(
  target: ModelProbeTarget,
  verdicts: Partial<Record<ModelProbeCapability, ModelProbeVerdict>>,
  probedAt: number
): void {
  const db = getDbInstance();
  const write = db.prepare(`
    INSERT INTO model_capability_probes (connection_id, model, capability, verdict, probed_at)
    SELECT id, ?, ?, ?, ? FROM provider_connections WHERE id = ? AND is_active = 1
    ON CONFLICT (connection_id, model, capability) DO UPDATE
    SET verdict = excluded.verdict, probed_at = excluded.probed_at
    WHERE excluded.probed_at >= model_capability_probes.probed_at`);
  db.transaction(() => {
    db.prepare("DELETE FROM model_capability_probes WHERE probed_at <= ?").run(
      probedAt - MODEL_PROBE_TTL_MS
    );
    for (const [capability, verdict] of Object.entries(verdicts)) {
      write.run(target.model, capability, verdict, probedAt, target.connectionId);
    }
  })();
}

export function deleteModelCapabilityProbes(targets?: ModelProbeTarget[]): void {
  const db = getDbInstance();
  if (!targets) {
    db.prepare("DELETE FROM model_capability_probes").run();
    return;
  }
  const remove = db.prepare(
    "DELETE FROM model_capability_probes WHERE connection_id = ? AND model = ?"
  );
  db.transaction(() => {
    for (const { connectionId, model } of targets) remove.run(connectionId, model);
  })();
}
