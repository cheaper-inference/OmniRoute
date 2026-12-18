/**
 * Durable owner-scoped lifecycle store for asynchronous Background and
 * Persistent Responses turns. Stores routing ownership metadata only — never
 * raw credentials, prompts, or model output text.
 */
import { getDbInstance } from "./core";

export interface PersistentResponseRecord {
  responseId: string;
  ownerKeyId: string;
  provider: string;
  connectionId: string | null;
  model: string;
  transport: "openai-responses" | "codex-app-server";
  persistentMode: boolean;
  deadline: string | null;
  status: string;
  threadId: string | null;
  turnId: string | null;
  noLog: boolean;
  createdAt: number;
  updatedAt: number;
  expiresAt: number;
}

type DbStatement = {
  run: (...args: unknown[]) => { changes?: number };
  get: (...args: unknown[]) => Record<string, unknown> | undefined;
};

type DbConn = {
  prepare: (sql: string) => DbStatement;
};

const DEFAULT_RETENTION_MS = 26 * 60 * 60 * 1000;

function mapRow(row: Record<string, unknown>): PersistentResponseRecord {
  return {
    responseId: String(row.response_id),
    ownerKeyId: String(row.owner_key_id),
    provider: String(row.provider),
    connectionId: typeof row.connection_id === "string" ? row.connection_id : null,
    model: String(row.model),
    transport:
      row.transport === "codex-app-server" ? "codex-app-server" : "openai-responses",
    persistentMode: Number(row.persistent_mode) === 1,
    deadline: typeof row.deadline === "string" ? row.deadline : null,
    status: String(row.status),
    threadId: typeof row.thread_id === "string" ? row.thread_id : null,
    turnId: typeof row.turn_id === "string" ? row.turn_id : null,
    noLog: Number(row.no_log) === 1,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
    expiresAt: Number(row.expires_at),
  };
}

function getDb(): DbConn {
  return getDbInstance() as unknown as DbConn;
}

/** Record or update an owner-bound asynchronous/persistent response entry. */
export function recordPersistentResponse(input: {
  responseId: string;
  ownerKeyId: string;
  provider: string;
  connectionId?: string | null;
  model: string;
  transport: "openai-responses" | "codex-app-server";
  persistentMode: boolean;
  deadline?: string | null;
  status: string;
  threadId?: string | null;
  turnId?: string | null;
  noLog?: boolean;
  nowMs?: number;
  retentionMs?: number;
}): PersistentResponseRecord {
  const now = input.nowMs ?? Date.now();
  const expiresAt = now + (input.retentionMs ?? DEFAULT_RETENTION_MS);
  const db = getDb();

  db.prepare(
    `INSERT INTO persistent_responses (
      response_id, owner_key_id, provider, connection_id, model, transport,
      persistent_mode, deadline, status, thread_id, turn_id, no_log,
      created_at, updated_at, expires_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(response_id) DO UPDATE SET
      status = excluded.status,
      turn_id = COALESCE(excluded.turn_id, persistent_responses.turn_id),
      updated_at = excluded.updated_at,
      expires_at = excluded.expires_at`
  ).run(
    input.responseId,
    input.ownerKeyId,
    input.provider,
    input.connectionId ?? null,
    input.model,
    input.transport,
    input.persistentMode ? 1 : 0,
    input.deadline ?? null,
    input.status,
    input.threadId ?? null,
    input.turnId ?? null,
    input.noLog ? 1 : 0,
    now,
    now,
    expiresAt
  );

  return {
    responseId: input.responseId,
    ownerKeyId: input.ownerKeyId,
    provider: input.provider,
    connectionId: input.connectionId ?? null,
    model: input.model,
    transport: input.transport,
    persistentMode: input.persistentMode,
    deadline: input.deadline ?? null,
    status: input.status,
    threadId: input.threadId ?? null,
    turnId: input.turnId ?? null,
    noLog: Boolean(input.noLog),
    createdAt: now,
    updatedAt: now,
    expiresAt,
  };
}

/** Retrieve a persisted response strictly scoped to its owning key/caller identity. */
export function getPersistentResponseByIdForOwner(
  responseId: string,
  ownerKeyId: string
): PersistentResponseRecord | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT * FROM persistent_responses
       WHERE response_id = ? AND owner_key_id = ?`
    )
    .get(responseId, ownerKeyId);
  return row ? mapRow(row) : null;
}

/** Update stored lifecycle status/turnId for an owned response record. */
export function updatePersistentResponseStatus(
  responseId: string,
  ownerKeyId: string,
  updates: { status: string; turnId?: string | null; nowMs?: number }
): boolean {
  const db = getDb();
  const res = db
    .prepare(
      `UPDATE persistent_responses
       SET status = ?,
           turn_id = COALESCE(?, turn_id),
           updated_at = ?
       WHERE response_id = ? AND owner_key_id = ?`
    )
    .run(
      updates.status,
      updates.turnId ?? null,
      updates.nowMs ?? Date.now(),
      responseId,
      ownerKeyId
    );
  return (res.changes ?? 0) > 0;
}

/** Delete expired persistent response metadata rows. */
export function pruneExpiredPersistentResponses(nowMs = Date.now()): number {
  const db = getDb();
  const res = db
    .prepare("DELETE FROM persistent_responses WHERE expires_at <= ?")
    .run(nowMs);
  return res.changes ?? 0;
}
