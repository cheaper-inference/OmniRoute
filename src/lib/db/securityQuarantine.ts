import { randomUUID } from "node:crypto";
import { z } from "zod";
import {
  quarantineActorSchema,
  quarantineIdSchema,
  QuarantineInputError,
  SecurityQuarantineError,
  type QuarantineActor,
  type QuarantineResult,
  type SecurityQuarantineLock,
  type UnlockResult,
} from "@omniroute/open-sse/services/securityQuarantine.ts";
import { isNextBuildPhase } from "../buildPhase";
import { invalidateDbCache } from "./readCache";
import { bumpProxyConfigGeneration } from "./settings";
import {
  quarantineDb,
  withQuarantineStorage,
  rawQuarantineConnection,
  rawQuarantineConnections,
  quarantineNodes,
  storedQuarantineSource,
  findOriginLock,
  findStickyLock,
  outstandingMembers,
  memberSchema,
} from "./securityQuarantineStorage";
import { normalizeQuarantineOrigin } from "./securityQuarantineOrigin";
import { connectionCircuitBreakerName } from "@omniroute/open-sse/services/connectionCircuitBreaker.ts";

const reasonSchema = z.string().trim().min(1).max(500);
const quarantineInputSchema = z
  .object({
    connectionId: quarantineIdSchema,
    reason: reasonSchema,
    actor: quarantineActorSchema,
  })
  .strict();

function parseAction<T>(schema: z.ZodType<T>, input: unknown): T {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new QuarantineInputError("invalid_input");
  return parsed.data;
}

function invalidateQuarantineConnections() {
  invalidateDbCache("connections");
  bumpProxyConfigGeneration();
}

export function readConnectionQuarantine(
  connectionId: string,
  executionBaseUrl?: unknown
): SecurityQuarantineLock | null {
  if (isNextBuildPhase()) return null;
  return withQuarantineStorage(() => {
    const db = quarantineDb();
    return db.transaction(function readQuarantineSnapshot() {
      const id = quarantineIdSchema.parse(connectionId);
      const sticky = findStickyLock(db, id);
      if (sticky) return sticky;
      let executionOrigin: string | null = null;
      if (executionBaseUrl !== undefined && executionBaseUrl !== null && executionBaseUrl !== "") {
        executionOrigin = normalizeQuarantineOrigin(executionBaseUrl);
        if (!executionOrigin) throw new SecurityQuarantineError("invalid_base_url");
      }
      const row = rawQuarantineConnection(db, id);
      if (!row) throw new SecurityQuarantineError("target_missing");
      const origin = storedQuarantineSource(row, quarantineNodes(db));
      return (
        (origin ? findOriginLock(db, origin) : null) ??
        (executionOrigin ? findOriginLock(db, executionOrigin) : null)
      );
    })();
  });
}

export function quarantineConnection(input: {
  connectionId: string;
  reason: string;
  actor: QuarantineActor;
}): QuarantineResult {
  const action = parseAction(quarantineInputSchema, input);
  const result = withQuarantineStorage(() => {
    const db = quarantineDb();
    let committed: QuarantineResult | undefined;
    db.immediate(function quarantineWrite() {
      const observed = rawQuarantineConnection(db, action.connectionId);
      if (!observed) throw new QuarantineInputError("target_missing");
      const nodes = quarantineNodes(db);
      let origin: string | null;
      try {
        origin = storedQuarantineSource(observed, nodes);
      } catch (error) {
        if (error instanceof SecurityQuarantineError && error.code === "target_missing") {
          throw new QuarantineInputError("invalid_input");
        }
        throw error;
      }
      if (!origin) throw new QuarantineInputError("invalid_input");
      const previous = findOriginLock(db, origin);
      const lock = previous ?? { origin, incidentId: randomUUID(), lockedAtMs: Date.now() };
      if (!previous) {
        db.prepare(
          "INSERT INTO security_quarantine_incidents (id, origin, observed_connection_id, reason, created_at_ms) VALUES (?, ?, ?, ?, ?)"
        ).run(lock.incidentId, origin, observed.id, action.reason, lock.lockedAtMs);
        db.prepare(
          "INSERT INTO security_origin_locks (origin, incident_id, locked_at_ms) VALUES (?, ?, ?)"
        ).run(origin, lock.incidentId, lock.lockedAtMs);
      }
      const added: { connectionId: string; provider: string; wasActive: number }[] = [];
      for (const row of rawQuarantineConnections(db)) {
        let candidateOrigin: string | null;
        try {
          candidateOrigin = storedQuarantineSource(row, nodes);
        } catch (error) {
          if (
            error instanceof SecurityQuarantineError &&
            (error.code === "invalid_base_url" || error.code === "target_missing")
          )
            continue;
          throw error;
        }
        if (candidateOrigin !== origin) continue;
        const memberships = outstandingMembers(db, row.id);
        if (memberships.some((member) => member.origin === origin)) continue;
        const wasActive = memberships[0]?.was_active ?? (row.is_active === 0 ? 0 : 1);
        db.prepare(
          "INSERT INTO security_connection_locks (connection_id, origin, provider_at_lock, was_active) VALUES (?, ?, ?, ?)"
        ).run(row.id, origin, row.provider, wasActive);
        db.prepare("UPDATE provider_connections SET is_active = 0 WHERE id = ?").run(row.id);
        added.push({ connectionId: row.id, provider: row.provider, wasActive });
      }
      const auditId = !previous || added.length > 0 ? randomUUID() : null;
      if (auditId) {
        db.prepare(
          "INSERT INTO security_quarantine_audit (id, action, incident_id, origin, reason, actor_kind, actor_id, reactivate, at_ms) VALUES (?, 'quarantine', ?, ?, ?, ?, ?, 0, ?)"
        ).run(
          auditId,
          lock.incidentId,
          origin,
          action.reason,
          action.actor.kind,
          action.actor.id,
          Date.now()
        );
        for (const member of added) {
          db.prepare(
            "INSERT INTO security_quarantine_audit_members (audit_id, connection_id, provider_at_lock, was_active, outcome) VALUES (?, ?, ?, ?, 'disabled')"
          ).run(auditId, member.connectionId, member.provider, member.wasActive);
        }
      }
      const count = z
        .object({ n: z.number().int().nonnegative() })
        .parse(
          db
            .prepare("SELECT COUNT(*) AS n FROM security_connection_locks WHERE origin = ?")
            .get(origin)
        );
      committed = {
        ...lock,
        created: previous === null,
        auditId,
        addedConnectionIds: added.map((member) => member.connectionId),
        memberCount: count.n,
      };
    });
    if (!committed) throw new SecurityQuarantineError("storage_unavailable");
    return committed;
  });
  if (result.auditId) invalidateQuarantineConnections();
  return result;
}

export function unlockQuarantine(input: {
  origin: string;
  incidentId: string;
  reason: string;
  reactivate?: boolean;
  actor: QuarantineActor;
}): UnlockResult {
  const action = parseAction(
    z
      .object({
        origin: z.string().min(1).max(2048),
        incidentId: quarantineIdSchema,
        reason: reasonSchema,
        reactivate: z.boolean().default(false),
        actor: quarantineActorSchema,
      })
      .strict(),
    input
  );
  const origin = normalizeQuarantineOrigin(action.origin);
  if (!origin) throw new QuarantineInputError("invalid_input");
  const result = withQuarantineStorage(() => {
    const db = quarantineDb();
    let committed: UnlockResult | undefined;
    db.immediate(function unlockWrite() {
      const lock = findOriginLock(db, origin);
      if (!lock) throw new QuarantineInputError("origin_missing");
      if (lock.incidentId !== action.incidentId)
        throw new QuarantineInputError("incident_conflict");
      const members = z
        .array(memberSchema)
        .parse(
          db
            .prepare(
              "SELECT connection_id, origin, provider_at_lock, was_active FROM security_connection_locks WHERE origin = ? ORDER BY connection_id"
            )
            .all(origin)
        );
      const nodes = quarantineNodes(db);
      const clearExact = db.prepare("DELETE FROM domain_circuit_breakers WHERE name = ?");
      const legacyPresent = db.prepare(
        "SELECT 1 AS present FROM domain_circuit_breakers WHERE name = ?"
      );
      const legacyCounts = new Map<string, number>();
      for (const member of members) {
        clearExact.run(connectionCircuitBreakerName(member.provider_at_lock, member.connection_id));
        const legacy = `${member.provider_at_lock}::conn::${member.connection_id}`;
        legacyCounts.set(legacy, (legacyCounts.get(legacy) ?? 0) + 1);
      }
      let retainedLegacyRows = 0;
      for (const [legacy, count] of legacyCounts) {
        if (count === 1) clearExact.run(legacy);
        else if (legacyPresent.get(legacy)) retainedLegacyRows += 1;
      }
      db.prepare("DELETE FROM security_connection_locks WHERE origin = ?").run(origin);
      db.prepare("DELETE FROM security_origin_locks WHERE origin = ?").run(origin);
      const outcomes: UnlockResult["members"] = [];
      for (const member of members) {
        const row = rawQuarantineConnection(db, member.connection_id);
        let outcome: UnlockResult["members"][number]["outcome"] = "left_inactive";
        if (!row) outcome = "missing";
        else if (action.reactivate) {
          if (member.was_active === 0) outcome = "originally_inactive";
          else if (outstandingMembers(db, row.id).length > 0) outcome = "still_locked";
          else {
            let currentOrigin: string | null = null;
            try {
              currentOrigin = storedQuarantineSource(row, nodes);
            } catch (error) {
              if (
                !(error instanceof SecurityQuarantineError) ||
                (error.code !== "invalid_base_url" && error.code !== "target_missing")
              )
                throw error;
            }
            if (row.provider !== member.provider_at_lock || currentOrigin !== origin)
              outcome = "binding_changed";
            else {
              db.prepare("UPDATE provider_connections SET is_active = 1 WHERE id = ?").run(row.id);
              outcome = "reactivated";
            }
          }
        }
        outcomes.push({ connectionId: member.connection_id, outcome });
      }
      const auditId = randomUUID();
      db.prepare(
        "INSERT INTO security_quarantine_audit (id, action, incident_id, origin, reason, actor_kind, actor_id, reactivate, retained_legacy_rows, at_ms) VALUES (?, 'unlock', ?, ?, ?, ?, ?, ?, ?, ?)"
      ).run(
        auditId,
        action.incidentId,
        origin,
        action.reason,
        action.actor.kind,
        action.actor.id,
        action.reactivate ? 1 : 0,
        retainedLegacyRows,
        Date.now()
      );
      for (let i = 0; i < members.length; i++) {
        const member = members[i];
        db.prepare(
          "INSERT INTO security_quarantine_audit_members (audit_id, connection_id, provider_at_lock, was_active, outcome) VALUES (?, ?, ?, ?, ?)"
        ).run(
          auditId,
          member.connection_id,
          member.provider_at_lock,
          member.was_active,
          outcomes[i].outcome
        );
      }
      committed = {
        origin,
        incidentId: action.incidentId,
        auditId,
        retainedLegacyRows,
        members: outcomes,
      };
    });
    if (!committed) throw new SecurityQuarantineError("storage_unavailable");
    return committed;
  });
  invalidateQuarantineConnections();
  return result;
}
