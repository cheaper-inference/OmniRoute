import { createHash, randomUUID } from "node:crypto";
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import type { OrchestrationRole } from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import type { SharedOrchestrationPolicy } from "@omniroute/open-sse/services/orchestrationTaskBudget.ts";
import { getDbInstance } from "./core";
import type { SqliteAdapter } from "./adapters/types";
import { supportsSharedOrchestrationDatabase } from "./orchestrationTasks";

export type OrchestrationPrincipal = Readonly<{ principalId: string; launchNamespace?: string }>;

export type OrchestrationProfileRole = Readonly<{
  primaryStepId: string;
  fallbackStepIds: string[];
  reasoningMode: "inherit" | "provider-default" | "explicit";
  reasoningEffort?: string;
}>;

export type OrchestrationChildRouting =
  | { mode: "inherit-requested-route" }
  | { mode: "configured-leaf"; alias: string }
  | { mode: "explicit-role-aliases" };

export type OrchestrationProfileSettings = Readonly<{
  ownerMode: "native" | "gateway";
  baseComboId: string;
  roles: Partial<Record<OrchestrationRole, OrchestrationProfileRole>>;
  nativeRoleAliases: Partial<Record<OrchestrationRole, string>>;
  childRouting: OrchestrationChildRouting;
  budget: SharedOrchestrationPolicy;
}>;

export type OrchestrationProfileRevision = OrchestrationProfileSettings &
  Readonly<{
    profileId: string;
    revision: number;
    baseComboRevision: string;
    comboSnapshot: { root: ComboLike; nested: ComboLike[] };
    comboRevisions: Record<string, string>;
  }>;

export type OrchestrationPromptBinding = Readonly<{
  bindingId: string;
  profile: OrchestrationProfileRevision;
  boundAt: string;
}>;

export type OrchestrationProfileErrorCode =
  | "profile_not_found"
  | "profile_revision_conflict"
  | "base_combo_stale"
  | "profile_storage_unavailable";

export class OrchestrationProfileError extends Error {
  constructor(
    readonly code: OrchestrationProfileErrorCode,
    message: string,
    readonly currentRevision?: number
  ) {
    super(message);
    this.name = "OrchestrationProfileError";
  }
}

type ProfileData = { profile_json: string };
type BindingRow = ProfileData & { binding_id: string; bound_at: string };
type SessionRow = { profile_id: string; observed_at: string | null };
type ComboRevisionRow = { id: string; data: string; context_cache_protection: number };

const profileColumns = `
  FROM orchestration_profiles h
  JOIN orchestration_profile_revisions r
    ON r.owner_id = h.owner_id AND r.profile_id = h.profile_id AND r.revision = h.current_revision
`;

function profileFrom(row?: ProfileData): OrchestrationProfileRevision | null {
  return row ? (JSON.parse(row.profile_json) as OrchestrationProfileRevision) : null;
}

function readProfile(db: SqliteAdapter, ownerId: string, profileId: string) {
  return profileFrom(
    db
      .prepare<ProfileData>(
        `SELECT r.profile_json ${profileColumns} WHERE h.owner_id = ? AND h.profile_id = ?`
      )
      .get(ownerId, profileId)
  );
}

function namespace(owner: OrchestrationPrincipal): string {
  return owner.launchNamespace ?? "";
}

function hash(parts: readonly unknown[]): string {
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex");
}

function sessionKey(owner: OrchestrationPrincipal, sessionId: string): string {
  return hash(["session", owner.principalId, namespace(owner), sessionId]);
}

function promptKey(session: string, promptId: string): string {
  return hash(["prompt", session, promptId]);
}

function comboRevision(row: ComboRevisionRow): string {
  return hash([row.id, row.data, row.context_cache_protection]);
}

/** Compare immutable planning inputs using only digests of the SQL rows. */
export function readOrchestrationComboRevisions(): Map<string, string> {
  const rows = getDbInstance()
    .prepare<ComboRevisionRow>("SELECT id, data, context_cache_protection FROM combos")
    .all();
  return new Map(rows.map((row) => [row.id, comboRevision(row)]));
}

function assertCurrentComboRevisions(db: SqliteAdapter, revisions: Record<string, string>): void {
  const find = db.prepare<ComboRevisionRow>(
    "SELECT id, data, context_cache_protection FROM combos WHERE id = ?"
  );
  for (const [id, revision] of Object.entries(revisions)) {
    const row = find.get(id);
    if (!row || comboRevision(row) !== revision) {
      throw new OrchestrationProfileError(
        "base_combo_stale",
        "A Combo used by this profile changed. Review the current targets and save a new revision."
      );
    }
  }
}

function requireDurableStorage(db: SqliteAdapter, policy: SharedOrchestrationPolicy): void {
  if (
    (policy.mode === "native-prompt-enforcement" || policy.mode === "observe") &&
    !supportsSharedOrchestrationDatabase(db)
  ) {
    throw new OrchestrationProfileError(
      "profile_storage_unavailable",
      "Shared orchestration observation and enforcement require a common file-backed native SQLite database."
    );
  }
}

export function getOrchestrationProfile(
  owner: OrchestrationPrincipal,
  profileId: string
): OrchestrationProfileRevision | null {
  return readProfile(getDbInstance(), owner.principalId, profileId);
}

export function listOrchestrationProfiles(
  owner: OrchestrationPrincipal
): OrchestrationProfileRevision[] {
  return getDbInstance()
    .prepare<ProfileData>(
      `SELECT r.profile_json ${profileColumns} WHERE h.owner_id = ? ORDER BY h.profile_id LIMIT 100`
    )
    .all(owner.principalId)
    .map((row) => JSON.parse(row.profile_json) as OrchestrationProfileRevision);
}

export function saveOrchestrationProfileRevision(
  owner: OrchestrationPrincipal,
  expectedRevision: number,
  next: Omit<OrchestrationProfileRevision, "profileId" | "revision">,
  profileId: string = randomUUID()
): OrchestrationProfileRevision {
  const db = getDbInstance();
  const revision = expectedRevision + 1;
  const profile = { ...next, profileId, revision };
  db.immediate(() => {
    const current = readProfile(db, owner.principalId, profileId);
    if (!current && expectedRevision !== 0) {
      throw new OrchestrationProfileError("profile_not_found", "Profile not found.");
    }
    if ((current?.revision ?? 0) !== expectedRevision) {
      throw new OrchestrationProfileError(
        "profile_revision_conflict",
        "The profile changed since the requested revision.",
        current?.revision
      );
    }
    assertCurrentComboRevisions(db, next.comboRevisions);
    requireDurableStorage(db, next.budget);
    if (current) {
      db.prepare(
        "UPDATE orchestration_profiles SET current_revision = ? WHERE owner_id = ? AND profile_id = ?"
      ).run(revision, owner.principalId, profileId);
    } else {
      db.prepare("INSERT INTO orchestration_profiles VALUES (?, ?, ?)").run(
        owner.principalId,
        profileId,
        revision
      );
    }
    db.prepare("INSERT INTO orchestration_profile_revisions VALUES (?, ?, ?, ?)").run(
      owner.principalId,
      profileId,
      revision,
      JSON.stringify(profile)
    );
  });
  return profile;
}

function readSession(db: SqliteAdapter, owner: OrchestrationPrincipal, key: string) {
  return db
    .prepare<SessionRow>(
      "SELECT profile_id, observed_at FROM orchestration_profile_sessions WHERE owner_id = ? AND launch_namespace = ? AND session_key = ?"
    )
    .get(owner.principalId, namespace(owner), key);
}

export function bindOrchestrationSession(
  owner: OrchestrationPrincipal,
  sessionId: string,
  profileId: string
): { profileId: string; status: "pending" | "observed" } {
  const db = getDbInstance();
  const key = sessionKey(owner, sessionId);
  let status: "pending" | "observed" = "pending";
  db.immediate(() => {
    const profile = readProfile(db, owner.principalId, profileId);
    if (!profile) throw new OrchestrationProfileError("profile_not_found", "Profile not found.");
    requireDurableStorage(db, profile.budget);
    const session = readSession(db, owner, key);
    if (session?.observed_at) status = "observed";
    db.prepare(
      `
      INSERT INTO orchestration_profile_sessions (owner_id, launch_namespace, session_key, profile_id)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(owner_id, launch_namespace, session_key) DO UPDATE SET profile_id = excluded.profile_id
    `
    ).run(owner.principalId, namespace(owner), key, profileId);
  });
  return { profileId, status };
}

export function observeOrchestrationSession(
  owner: OrchestrationPrincipal,
  sessionId: string
): { observed: boolean; profileId: string | null } {
  const db = getDbInstance();
  const key = sessionKey(owner, sessionId);
  const session = readSession(db, owner, key);
  if (!session) return { observed: false, profileId: null };
  if (!session.observed_at) {
    db.prepare(
      `
      UPDATE orchestration_profile_sessions SET observed_at = ?
      WHERE owner_id = ? AND launch_namespace = ? AND session_key = ? AND observed_at IS NULL
    `
    ).run(new Date().toISOString(), owner.principalId, namespace(owner), key);
  }
  return { observed: true, profileId: session.profile_id };
}

export function findOrchestrationSessionProfile(
  owner: OrchestrationPrincipal,
  sessionId: string
): OrchestrationProfileRevision | null {
  const db = getDbInstance();
  return profileFrom(
    db
      .prepare<ProfileData>(
        `
      SELECT r.profile_json ${profileColumns}
      JOIN orchestration_profile_sessions s ON s.owner_id = h.owner_id AND s.profile_id = h.profile_id
      WHERE s.owner_id = ? AND s.launch_namespace = ? AND s.session_key = ? AND s.observed_at IS NOT NULL
    `
      )
      .get(owner.principalId, namespace(owner), sessionKey(owner, sessionId))
  );
}

export function hasStrictOrchestrationSession(owner: OrchestrationPrincipal): boolean {
  const row = getDbInstance()
    .prepare<{ found: number }>(
      `
    SELECT 1 AS found ${profileColumns}
    JOIN orchestration_profile_sessions s ON s.owner_id = h.owner_id AND s.profile_id = h.profile_id
    WHERE s.owner_id = ? AND s.launch_namespace = ?
      AND json_extract(r.profile_json, '$.budget.mode') = 'native-prompt-enforcement'
    LIMIT 1
  `
    )
    .get(owner.principalId, namespace(owner));
  return row !== undefined;
}

function readPrompt(
  db: SqliteAdapter,
  owner: OrchestrationPrincipal,
  key: string,
  prompt: string
): OrchestrationPromptBinding | null {
  const row = db
    .prepare<BindingRow>(
      `
    SELECT b.binding_id, b.bound_at, r.profile_json
    FROM orchestration_prompt_bindings b
    JOIN orchestration_profile_revisions r
      ON r.owner_id = b.owner_id AND r.profile_id = b.profile_id AND r.revision = b.revision
    WHERE b.owner_id = ? AND b.launch_namespace = ? AND b.session_key = ? AND b.prompt_key = ?
  `
    )
    .get(owner.principalId, namespace(owner), key, prompt);
  return row
    ? {
        bindingId: row.binding_id,
        profile: JSON.parse(row.profile_json) as OrchestrationProfileRevision,
        boundAt: row.bound_at,
      }
    : null;
}

export function findOrchestrationPromptBinding(
  owner: OrchestrationPrincipal,
  sessionId: string,
  promptId: string
): OrchestrationPromptBinding | null {
  const key = sessionKey(owner, sessionId);
  return readPrompt(getDbInstance(), owner, key, promptKey(key, promptId));
}

export function getOrBindOrchestrationPrompt(
  owner: OrchestrationPrincipal,
  sessionId: string,
  promptId: string
): OrchestrationPromptBinding | null {
  const db = getDbInstance();
  const key = sessionKey(owner, sessionId);
  const prompt = promptKey(key, promptId);
  const existing = readPrompt(db, owner, key, prompt);
  if (existing) return existing;
  let binding: OrchestrationPromptBinding | null = null;
  db.immediate(() => {
    binding = readPrompt(db, owner, key, prompt);
    if (binding) return;
    const profile = findOrchestrationSessionProfile(owner, sessionId);
    if (!profile) return;
    assertCurrentComboRevisions(db, profile.comboRevisions);
    requireDurableStorage(db, profile.budget);
    binding = { bindingId: randomUUID(), profile, boundAt: new Date().toISOString() };
    db.prepare("INSERT INTO orchestration_prompt_bindings VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(
      owner.principalId,
      namespace(owner),
      key,
      prompt,
      binding.bindingId,
      profile.profileId,
      profile.revision,
      binding.boundAt
    );
  });
  return binding;
}

type SessionBindingPosition = {
  bound_at: string;
  binding_id: string;
};

function decodeSessionBindingCursor(cursor: string): SessionBindingPosition | null {
  try {
    const encoded = Buffer.from(cursor, "base64url");
    if (encoded.toString("base64url") !== cursor) return null;
    const pair: unknown = JSON.parse(encoded.toString("utf8"));
    if (!Array.isArray(pair) || pair.length !== 2) return null;
    const [boundAt, bindingId] = pair as unknown[];
    if (typeof boundAt !== "string" || typeof bindingId !== "string") return null;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(bindingId))
      return null;
    if (new Date(boundAt).toISOString() !== boundAt) return null;
    return { bound_at: boundAt, binding_id: bindingId };
  } catch {
    return null;
  }
}

function encodeSessionBindingCursor(row: SessionBindingPosition): string {
  return Buffer.from(JSON.stringify([row.bound_at, row.binding_id]), "utf8").toString("base64url");
}

export function listObservedOrchestrationSessionBindings(
  owner: OrchestrationPrincipal,
  sessionId: string,
  limit: number,
  cursor?: string
): {
  observed: boolean;
  profileId: string | null;
  bindings: Array<{ bindingId: string; boundAt: string }>;
  nextCursor: string | null;
} | null {
  const since = cursor ? decodeSessionBindingCursor(cursor) : null;
  if (cursor && !since) return null;
  const pageSize = Number.isInteger(limit) && limit > 0 ? Math.min(limit, 100) : 20;
  const db = getDbInstance();
  const key = sessionKey(owner, sessionId);
  return db.transaction(() => {
    const session = readSession(db, owner, key);
    const boundAt = since?.bound_at ?? null;
    const rows = db
      .prepare<SessionBindingPosition>(
        `SELECT binding_id, bound_at FROM orchestration_prompt_bindings
        WHERE owner_id = ? AND launch_namespace = ? AND session_key = ?
        AND (? IS NULL OR (bound_at, binding_id) < (?, ?))
        ORDER BY bound_at DESC, binding_id DESC LIMIT ?`
      )
      .all(
        owner.principalId,
        namespace(owner),
        key,
        boundAt,
        boundAt,
        since?.binding_id ?? null,
        pageSize + 1
      );
    const page = rows.slice(0, pageSize);
    return {
      observed: Boolean(session?.observed_at),
      profileId: session?.profile_id ?? null,
      bindings: page.map(({ binding_id, bound_at }) => ({
        bindingId: binding_id,
        boundAt: bound_at,
      })),
      nextCursor:
        rows.length > page.length ? encodeSessionBindingCursor(page[page.length - 1]) : null,
    };
  })();
}
